# Degradation and usage limits

**Last updated**: 2026-12-13
**Target code**: `src/ai/provider.ts`, `src/ai/budget.ts`, `src/lib/rate-limit.ts`
**Status**: provider fallback implemented; budget and local mode are T17.

## 1. Principle

**The demo never shows a 500.** Every content path has a fallback and every
persistence path has a local mode. A quota or network failure degrades the
experience; it does not break it.

## 2. Content chain

```text
1. Groq   → qwen/qwen3.8-27b
2. Gemini → gemini-flash-lite-latest
3. Cache  → content/lessons-cache.json
4. Static → minimal text embedded in the code
```

Each step logs on the server why it moved to the next one. The client receives a
`source: "groq" | "gemini" | "cache" | "static"` field that the UI can use for a
discreet notice.

## 3. Persistence chain

```text
1. Neon available   → normal write
2. Neon unavailable → localStorage session + retry queue
```

- The queue lives in `sessionStorage` and is flushed on the next successful
  change.
- In local mode, the UI shows a "local mode" chip in the header.
- The map and the mastery state keep working from memory.

The current UI is already local-first: progress and diagnostic answers survive
without a database.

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
| Per day | 400 calls | Settings row or env | "The tutor reached its daily limit. Saved content is still available." |
| Per minute | 30 RPM | Exponential backoff | Silent retry |

The limits are generous: a demo run uses about five calls.

## 6. Bring your own key

If the shared quota runs out during evaluation:

- Settings → "Use my own key".
- The key is stored in `sessionStorage`, never in the database or logs.
- The server uses it for that session and does not persist it.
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
