# AI layer

**Last updated**: 2026-12-13
**Code**: `src/ai/`
**Status**: provider chain, schemas, prompts, structured generation, streaming
wrapper and budget implemented (T10). The lesson, exercise and attempt endpoints
and the cache are T11.

## 1. Roles and calls

| Role | File | Calls per unit |
| --- | --- | --- |
| Teacher + Examiner | `prompts/teacher.ts` | 1 |
| Critic | `prompts/critic.ts` | 1 |
| Profile (goal + summary + path justification) | `prompts/profile.ts` | 1 per session |
| Mentor | `domain/mentor.ts` | **0** (rules plus template) |

A two-unit demo uses about five calls.

## 2. Provider

```ts
export type ProviderName = "groq" | "gemini";
export const PROVIDER_CHAIN: readonly ProviderName[] = ["groq", "gemini"];

export const MODELS: Record<ProviderName, string> = {
  groq: process.env.GROQ_MODEL ?? "qwen/qwen3.8-27b",
  gemini: process.env.GEMINI_MODEL ?? "gemini-flash-lite-latest",
};

export function classifyError(error: unknown):
  | "retry-same"
  | "next-provider"
  | "fatal";
export function isRetryable(error: unknown): boolean;
export async function withFallback<T>(
  attempt: (provider: ProviderName, context: AttemptContext) => Promise<T>,
): Promise<FallbackResult<T>>;
export async function generateStructured<T>(
  options: GenerateStructuredOptions<T>,
): Promise<FallbackResult<T>>;
export async function streamLesson(
  options: StreamLessonOptions,
): Promise<FallbackResult<LessonStream>>;
```

- Model identifiers are environment variables. A quota problem is a
  configuration change in Vercel, not a deployment.
- `withFallback` walks the chain. A `retry-same` error gets **one** retry on the
  same provider with the previous error in the context; a `next-provider` error
  moves immediately.
- `generateStructured` uses `generateObject` and appends the validation error to
  the corrected retry. `streamLesson` wraps `streamText`; a mid-stream failure
  is handled by the endpoint with the cache.
- If all providers fail, the caller serves the cache.
- Server logs record the provider and the failure reason, never student answers.

### Measured models (2026-12-10)

| Model | Text | Structured | Stream (first token) | Tokens |
| --- | --- | --- | --- | --- |
| `groq/qwen/qwen3.8-27b` | 327 ms | **603 ms** | 615 ms | **24** |
| `groq/openai/gpt-oss-20b` | 585 ms | 631 ms | 392 ms | 121 |
| `groq/openai/gpt-oss-120b` | 982 ms | 766 ms | 535 ms | 131 |
| `google/gemini-flash-lite-latest` | 925 ms | 1019 ms | 617 ms | 10 |
| `google/gemini-3.5-flash-lite` | 919 ms | 774 ms | 1278 ms | 10 |

`qwen3.8-27b` is primary because of token consumption, not latency. With
200,000 tokens/day, 131 tokens per answer is about 250 demo runs and 24 tokens is
about 1,000. See ADR 14.

`pnpm smoke:ai` reproduces the table and is the first thing to run after a model
change.

## 3. Schemas

```ts
export const ExerciseSchema = z.object({
  id: z.string(),
  conceptId: z.number().int(),
  format: z.enum(["predict_output", "mcq", "open_explanation", "code_write"]),
  prompt: z.string().min(10),
  options: z.array(z.string()).length(4).optional(),
  correct: z.string().optional(),
  referenceAnswer: z.string(),
  rubric: z.array(
    z.object({ id: z.string(), criterion: z.string(), weight: z.number().min(0).max(1) }),
  ).min(2).max(4),
  allowedMisconceptions: z.array(z.string()),
});

export const UnitSchema = z.object({
  explanation: z.string().min(80),
  exerciseA: ExerciseSchema, // deterministic format
  exerciseB: ExerciseSchema, // open format
});

export const CriticVerdictSchema = z.object({
  correct: z.boolean(),
  score: z.number().min(0).max(1),
  misconception: z.string().nullable(),
  feedback: z.string(),
  criterionScores: z.array(z.object({ id: z.string(), met: z.boolean() })),
});
```

### Label validation

```ts
const allowed = exercise.allowedMisconceptions;
if (verdict.misconception && !allowed.includes(verdict.misconception)) {
  verdict.misconception = null; // discarded, never invented
}
```

Validation happens on the server **before** writing to the database.

## 4. Prompts

Cross-cutting rules:

1. **Base content comes from `content/`.** The model adapts; it does not invent
   the syllabus.
2. **Language and plain-language mode are applied in the prompt**, not by
   post-processing.
3. **No identifiable information is sent.** There is none.
4. **Structured output only.** No free text for decisions.
5. **Token ceiling**: about 1,500 input tokens per call. A prompt that grows
   without control breaks the demo.

### Teacher + Examiner

Input: concept, estimated level, `goalTag`, language, reading mode and recent
student misconceptions (IDs only).

Output: `UnitSchema`. Exercise A is deterministic (`mcq` or `predict_output`);
exercise B is open (`open_explanation` or `code_write`). The two formats must be
different.

### Critic

Input: exercise, reference answer, rubric, student answer and
`allowedMisconceptions`.

Output: `CriticVerdictSchema`. It scores **criterion by criterion**; `correct` is
derived from the high-weight criteria, not from a global impression.

### Profile

Input: goal text and diagnostic answers.

Output: `{ goalTag, summary }`, one sentence in the active language.

## 5. Streaming

The lesson uses `streamText` with chunked `text/plain`. The first token must
arrive in under 2 s.

Exercises use `generateObject` in parallel. By the time the student finishes
reading, the exercises are ready.

```text
POST /api/unit/10/lesson      → stream (starts in ~300 ms)
POST /api/unit/10/exercises   → JSON (2–4 s, in parallel)
```

## 6. Budget

| Level | Limit | Implementation |
| --- | --- | --- |
| Per session | 40 calls | `sessions.ai_calls` |
| Per day (global) | 400 calls | Settings row or environment variable |
| Per minute | 30 RPM (Groq) | Exponential backoff |

At the limit, the UI shows a clear message and serves the cache. It does not
break.

## 7. Cache

Key: `conceptId:level:locale:goalTag`.

- `content/lessons-cache.json` contains the demo units in both languages,
  reviewed by hand.
- If the provider returns `null`, the cache entry is served.
- If there is no cache entry, a minimal static text embedded in the code is
  served.

## 8. Quality evaluation

`scripts/eval-critic.ts` runs the 20 cases in `content/eval/critic-cases.json`
against the real Critic and compares them with the human verdict:

- Agreement on `correct`.
- Agreement on `misconception` (including `null`).
- Global percentage; acceptance threshold: **85%**.

The report is written to `content/eval/REPORT.md` and committed. It is evidence
for the write-up.

## 9. Goal classification today

`POST /api/goal` uses the deterministic keyword classifier in
`src/domain/goal.ts`, not an LLM. It normalizes accents and case, scores the
`data`, `web` and `automation` keyword sets and falls back to `general`. The
response shape is the final one, so a later LLM classifier can replace it
without changing the frontend contract. The fallback always works, even with
both provider keys invalid.

## 10. Implementation status (T10)

- `src/ai/schemas.ts` defines `ExerciseSchema`, `UnitSchema`,
  `CriticVerdictSchema` and `ProfileSchema`.
- `validateCriticVerdict` discards a misconception outside
  `allowedMisconceptions`, fills missing rubric criteria as not met and derives
  `correct` and `score` from the rubric weights.
- `sanitizeUnit` forces the requested concept ID and filters each exercise's
  allowed labels against the curated taxonomy.
- `src/ai/prompts/teacher.ts`, `critic.ts` and `profile.ts` build the prompts and
  enforce a ~1,500-token input budget. Concept 10 measured 487 tokens.
- `src/ai/provider.ts` exposes `isRetryable`, `generateStructured`,
  `streamLesson` and passes the previous error to the same-provider retry.
- `src/ai/budget.ts` implements the per-session and per-day checks plus a
  process-local daily counter.
- `pnpm smoke:ai --unit 10` generates a real unit, validates it and prints it.
  With an invalid Groq key the call moves to Gemini without throwing.
- The lesson, exercise and attempt endpoints and the lesson cache are T11.

## References

- `docs/adr/05-ai-provider-groq-gemini.md`
- `docs/adr/14-primary-model-qwen.md`
- `docs/arquitectura/08-degradation-limits.md`
- `docs/adr/17-api-contract.md`

## 11. Implementation status (T11)

- `POST /api/unit/[conceptId]/lesson` streams `buildLessonPrompt` (plain text)
  with `streamLesson`. `streamText` reports provider errors inside the stream,
  so the attempt waits for the first text chunk before choosing a provider.
- `POST /api/unit/[conceptId]/exercises` generates with `unitWireSchema`: Groq's
  strict mode needs every property required, so optional fields travel as
  `null` and `unitFromWire` restores them; the refinement runs `unitSchema`, so
  an invalid unit gets the corrected retry.
- The Critic prompt lists each allowed label with its text in the active
  language and treats a false claim as an unmet criterion.
  `validateCriticVerdict` never returns `correct: true` with a kept label.
- SDK retries are disabled (`maxRetries: 0`); `withFallback` decides and logs
  every failed attempt.
- `content/lessons-cache.json` (version 2) holds 12 reviewed units: concepts
  1–6 in ES and EN.
- Contract and storage: `docs/adr/18-unit-attempt-contract.md`.

## Contextual Yoro (2026-12-17)

The lesson assistant and code correction now have dedicated contracts over the current progression IDs. They reuse the provider chain and quotas without mapping lesson IDs onto the legacy advanced concept graph. See [Yoro API](11-yoro-api.md) and [ADR 21](../adr/21-ai-contextual-yoro.md).
