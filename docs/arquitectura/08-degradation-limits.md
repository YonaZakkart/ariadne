# Degradation and usage limits

**Last updated**: 2026-12-16
**Code**: `src/backend/ai/provider.ts`, `src/backend/ai/budget.ts`,
`src/backend/db/repos/ai-budget.repo.ts`
**Status**: backend budget, local-mode notices, bound deletion retries and
request-scoped personal Groq keys implemented. Integrated visual/accessibility
checks remain release verification.

## 1. Principle

**The demo never shows a 500.** Every content path has a fallback and every
persistence path has a local mode. A quota or network failure degrades the
experience; it does not break it.

## 2. Content chain

```text
1. Groq   → qwen/qwen3.8-27b
2. Gemini → gemini-flash-lite-latest
3. Cache  → shared/content/lessons-cache.json
4. Static → minimal text embedded in the code
```

Provider failures log only the provider, attempt number and error classification.
Raw errors, request bodies, answers, keys and session IDs are never logged. The client receives a
`source: "groq" | "gemini" | "cache" | "static"` field that the UI can use for a
discreet notice.

## 3. Persistence and recovery

The current curriculum stores profile, diagnostic history and lesson progress
in localStorage. It does not synchronize that snapshot to Neon, so a database
outage does not block learning. Names and photos remain in the browser.

The server operation initiated by settings is anonymous-session deletion.
When it fails, its original UUID capability is retained in a sessionStorage
queue. Retry uses that same capability, not whatever cookie a later tab/session
may have created. The queue contains no answers, names, photos or API keys.
Unknown offline capabilities are not guessed: the settings panel explains that
server deletion could not be queued and offers retry through the existing
reset control. Pending deletion is visible and requires keeping the tab open.

A discreet local-mode notice uses existing tokens and components. Availability
is checked with `/api/health?probe=0` on entry, online/focus, and every 30 seconds
while degraded. Recovery flushes queued deletions; no model probes are needed.


## 4. Error classification

| Error | Treatment |
| --- | --- |
| `429` (quota) | Next provider; if all fail, cache |
| `5xx` | Next provider |
| Timeout (> 15 s) | Next provider |
| `400` invalid schema | Retry **on the same provider**, including the validation error in the prompt. Once. |
| `401` / `403` invalid key | **Next provider**: a dead Groq key says nothing about Gemini. If all fail, cache. |
| `404` missing model | Next provider; if both fail, check `GROQ_MODEL` / `GEMINI_MODEL` |
| Neon connection failure | Local mode |

## 5. Limits

| Level | Limit | Storage | User message |
| --- | --- | --- | --- |
| Per session | 40 calls | `sessions.ai_calls` | "You reached this session's limit. You can continue with saved content." |
| Per day (UTC) | 400 calls | `ai_daily_usage` | "The tutor reached its daily limit. Saved content is still available." |
| Provider quota | Provider-dependent | Provider chain | Next provider, then saved content |

A database transaction takes a shared advisory lock, then reserves session and
UTC daily allowance together. Checks use the current database counters rather
than the session snapshot read by the handler. Denied reservations spend nothing;
database failure prevents unmetered model calls. The lock is held only for the
reservation, never for model generation.

A logical generation request spends one reservation even if generation fails.
The provider chain and its validation retry share that reservation; this limit
counts logical requests, not individual provider HTTP attempts. Deterministic
grading does not reserve AI budget. Health probes and CLI smoke/evaluation calls
are operational tools and do not use this session budget.

Apply migration `0003_tidy_stature.sql` before deploying. Missing quota storage
fails closed: lessons serve saved content; write-dependent endpoints return a
recoverable `DATABASE_UNAVAILABLE` response.

## 6. Bring your own key

Settings provide a personal Groq key for existing tutor AI requests:

- Settings → "Use my own key".
- The key is stored in `sessionStorage`, never in the database or logs.
- The server uses it only for that request and does not persist it.
- It bypasses shared quota and does not fall back to shared Gemini.
- It does not change local curriculum grading or call providers in mock mode.
- It disappears when the browser closes.

It is the last resort and is not mentioned in the video unless necessary.

## 7. UI notices

| Situation | Notice | Level |
| --- | --- | --- |
| Serving cache | "Saved content" next to the unit title | Discreet |
| Local mode | "local mode" chip in the header | Visible |
| Session limit | Banner with the option to continue in saved mode | Visible |
| Provider down and no cache | "The tutor is unavailable. You can review previous content." | Visible |

None is a blocking modal. None shows a stack trace.

## 8. Degradation tests

Before recording the video:

1. Invalid `GROQ_API_KEY` → Gemini serves.
2. Both keys invalid → cache serves; the UI does not break.
3. Invalid `DATABASE_URL` → local mode; the flow continues.
4. Forced 429 (limit set to 1) → correct message, no exception.

These four tests are part of T17 and are documented in the task.

## 9. API error behaviour

The initial-flow API returns `{ error: { code, message } }` and never a stack
trace:

| Situation | Status | Code |
| --- | --- | --- |
| Missing or unknown session | `401` | `SESSION_REQUIRED` |
| Invalid request body | `400` | `INVALID_BODY` |
| Path requested before a goal | `409` | `GOAL_REQUIRED` |
| Unknown diagnostic item or option | `404` | `ITEM_NOT_FOUND` |
| Unknown path item | `404` | `PATH_ITEM_NOT_FOUND` |
| Database unavailable | `503` | `DATABASE_UNAVAILABLE` |
| Unexpected failure | `500` | `INTERNAL` |

The UI can show a recoverable message for every code. The current lesson screens
are still local-first, so a database outage does not block them.

## References

- `docs/arquitectura/05-ai-layer.md`
- `docs/arquitectura/09-deployment.md`
- `docs/adr/09-degradation-chain.md`
- `docs/adr/17-api-contract.md`

## 10. Unit endpoints (T11)

| Situation | Lesson | Exercises | Attempt |
| --- | --- | --- | --- |
| Providers OK | `200` stream, `X-Content-Source: groq/gemini` | `200`, `source: groq/gemini` | `200` |
| All providers fail | `200` from cache, else curated text (`static`) | `200` from cache, else `503 AI_UNAVAILABLE` | deterministic: `200`; open: `503 AI_UNAVAILABLE`, nothing written |
| Session or daily limit | `200` saved content + `X-AI-Limit` | cache, else `429 AI_LIMIT_REACHED` | open: `429 AI_LIMIT_REACHED` |
| No session cookie | `200` saved content | `401 SESSION_REQUIRED` | `401 SESSION_REQUIRED` |
| Neon down | `200` saved content | `503 DATABASE_UNAVAILABLE` | `503 DATABASE_UNAVAILABLE` |

## 11. Backend verification after reorganization

The implementation now lives under `src/backend/`, content/contracts under
`src/shared/`, and the client under `src/frontend/`. See
[`Task 17`](../tasks/17-degradation-limits.md) for controlled degradation tests,
the local PostgreSQL concurrency command and pending browser checks. A provider
stream failure or abort after the first chunk appends the saved lesson; its
`X-Content-Source` header continues to identify the initial provider because
headers have already been sent.
