# Yoro API and execution boundary

**Updated**: 2026-12-17. Schemas: `src/shared/contracts/yoro.ts`.

## Shared behavior

Both endpoints require JSON, an existing anonymous `sid` cookie, a matching Origin when supplied, and an actual body no larger than 24 KiB. The current UI creates an anonymous session lazily after a 401, then retries once. Unknown fields, invalid lesson/question/page IDs and oversized fields are rejected before model calls. Only ready lessons with curated reading content are supported for chat, and ready coding exercises for reviews.

Optional `X-Groq-API-Key` follows ADR 20: request-scoped personal Groq, no shared Gemini fallback or shared budget. Otherwise use the existing shared 40/session and 400/day atomic quotas. Generation uses the existing Groq → Gemini chain, validated structured output and bounded per-attempt timeouts. Explicit instruction overrides, credential theft and sandbox-escape requests get the fixed refusal without invoking the model or reserving AI quota. Model-reported output-budget truncation falls back to the next provider; educational replies also check sentence endings and closed code fences. These are conservative completeness checks, not a proof of correctness. Replies are `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.

Errors follow the existing `{ error: { code, message } }` contract: 400 invalid body/context/key, 401 missing/expired session, 403 cross-origin, 413 oversized body. Providers, DB failures and exhausted quotas produce usable 200 static responses with explicit status, not fabricated AI output. A user opening a session while Neon is unavailable still gets the client-side outage text or conservative code fallback.

## POST /api/yoro/messages

```json
{
  "lessonId": "1.1",
  "page": 0,
  "locale": "es",
  "plainLanguage": false,
  "message": "¿Qué diferencia hay entre nombre y valor?",
  "history": [{ "role": "user", "content": "Hola" }]
}
```

`page`: 0–2; `locale`: es/en; `message`: 1–2000 characters; history at most six user/assistant messages, each at most 2000 characters. The UI sends at most 800 characters per history entry, retains at most 20 bubbles in memory, and sends no profile. `plainLanguage` defaults to false; `history` defaults to empty. Context comes from server content, never a client-provided prompt.

```json
{ "reply": "Una variable…", "source": "groq", "status": "answered" }
```

`source`: groq/gemini/static. `status`: answered/off_topic/unavailable/limit. Greetings and product/team/navigation replies use curated text. Off-topic replies always use the fixed localized refusal, even if the model emits unrelated text. Python questions may be more advanced than the lesson; questions about other languages receive comparisons with Python. Unknown site/team details must not be invented.

## POST /api/yoro/reviews

```json
{
  "lessonId": "1.2",
  "questionId": "1.2-C",
  "locale": "es",
  "plainLanguage": false,
  "code": "total = 3 + 2\nprint(total)"
}
```

Code: 1–10000 characters. The question must be a coding exercise belonging to that ready lesson. Its task, reference and feedback are loaded server-side; this endpoint never executes code.

```json
{ "correct": true, "feedback": "Usaste la suma y mostraste su resultado.", "source": "groq", "status": "reviewed" }
```

`correct: null`, `source: static`, `status: unavailable|limit` explicitly means **no AI grade**; feedback is curated. The client requires successful execution, no stderr and matching output, then applies the AI verdict. For unavailable AI it additionally requires `meetsTask` from the worker AST check: assignment to the requested variable and printing it, the required arithmetic operation/operands in the printed expression (directly or through a variable), or — for references built on `if`/`while`/`for`/functions/`append` — presence of those same distinctive constructs in the student code. This conservative fallback can reject unusual valid alternatives; it never accepts matching output alone.

Multiple choice, output prediction and diagnostic fill-in-the-blank questions keep their existing deterministic behavior and consume no Yoro review quota. Legacy `/api/attempt` is unchanged, as are scoring, confidence weights and local progress persistence.

From Unit 2 onward, `C` items are fill-the-blank fragments (their references use imports, classes, files, `try` or `with` — outside the sandbox AST policy). The quiz grades those symbolically in the client (normalized fragment equals the answer) and never executes them or sends them to `/api/yoro/reviews`. Executable correction with AI review stays Unit 1 only.

## Python runtime

`python-runner.ts` fetches only the static worker asset, then boots a hidden `sandbox="allow-scripts"` iframe (no `allow-same-origin`). A private MessageChannel carries source/result data. The frame owns a classic blob worker dynamically importing pinned Pyodide 314.0.8 (module workers cannot load the opaque blob URL in Chromium). Its CSP denies app-origin requests, images, forms and other resources; the CDN is allowed for the runtime. User text is never interpolated into HTML or JavaScript. The iframe/ports/worker are destroyed on completion, cancellation and timeout.

Before execution, the worker parses both sources with Python AST and accepts a closed beginner syntax for Unit 1: simple assignment and augmented assignment, primitive constants, names, basic arithmetic, comparisons and boolean ops, `if`/`while`/`for`, lists, subscripts, student-defined functions with `return`, direct calls to a small builtin allowlist (`print`, `len`, `range`, `abs`, `round`, `int`, `float`, `str`, `bool`, plus a deterministic `input()` stub that returns `"Ana"`), and `list.append()` as the only attribute. It rejects imports, every other attribute, indirect calls, dunder/private names, decorators, comprehensions, lambdas, classes, exponentiation and percent string formatting. A line-trace budget (20,000 events) bounds loops and recursion; guarded arithmetic bounds string/list allocations and numeric values. Output <=8192 characters; source <=10000 characters; <=500 AST nodes; <=60s load and <=5s execution. Safety rejection is an editable, unevaluated state with a localized explanation.

These restrictions cover lessons 1.1–1.10 (Python Essentials Unit 1). Lessons beyond Unit 1 cannot enable arbitrary Python merely by setting `ready`; expand the syntax and task checks with adversarial tests and review first (`scripts/check-python-policy.py` exercises the shipped policy, including the new constructs and blocked payloads). Model refusal is separate from execution safety. No hard OS memory quota is claimed.

## Verification

`pnpm test`, `pnpm lint`, `pnpm typecheck`, `pnpm build`, and `python3 scripts/check-python-policy.py`. Browser checks must additionally exercise the real opaque-origin worker/CDN, semantic AI grading, canned refusal, outage fallback, cancellation, mobile layout and keyboard controls.
