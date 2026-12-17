# ADR 17 — API contract for the initial flow

**Date**: 2026-12-13
**Status**: Accepted
**Context**: The frontend needs a stable contract before building the goal,
diagnostic and path screens. The API must keep the session anonymous, run the
adaptive diagnostic on the server, derive the path from the curated graph and
return actionable errors without exposing a 500.

## Decision

Freeze the initial-flow contract:

| Method | Route | Input | Output |
| --- | --- | --- | --- |
| `POST` | `/api/session` | — | `201 { sessionId }` + `sid` cookie |
| `DELETE` | `/api/session` | — | `204` |
| `POST` | `/api/goal` | `{ goalText, locale }` | `{ goalTag, summary }` |
| `POST` | `/api/diagnostic` | `{ answer?: { itemId, value, confidence } }` | `{ item }` or `{ done, profile }` |
| `POST` | `/api/path` | — | `{ items, rationale }` |
| `PATCH` | `/api/path` | `{ itemId, status, position? }` | `{ items }` |

- Errors use `{ error: { code, message } }` with stable codes:
  `SESSION_REQUIRED`, `INVALID_BODY`, `GOAL_REQUIRED`, `ITEM_NOT_FOUND`,
  `PATH_ITEM_NOT_FOUND`, `DATABASE_UNAVAILABLE`, `INTERNAL`.
- The session cookie is `sid`, `httpOnly`, `Secure` in production,
  `SameSite=Lax`, `Path=/`, 30 days.
- The adaptive diagnostic stores its answers in `sessions.diagnostic` and stops
  after five items.
- The mastery table stores `last_hints_used` so the mastery rule can be
  reconstructed from the database.
- `PATCH` with `status: "active"` demotes every other path item to `pending`.
- `src/lib/mocks/` publishes one fixture per response and `src/lib/api.ts`
  switches with `NEXT_PUBLIC_USE_MOCKS`.

## Rationale

- A frozen contract unblocks the frontend and prevents silent drift.
- Server-side diagnostic state keeps the adaptive rule authoritative and avoids
  trusting a client-provided history.
- The error shape lets the UI show a recoverable message instead of a stack
  trace.
- The mocks let the frontend build the screens before every endpoint is wired.
- Goal classification is deterministic today; the LLM classifier can replace it
  behind the same response shape in T10.

## Alternatives Considered

- **Stateless diagnostic with the full history in the request**: simpler server,
  but the contract would change and the client could tamper with the sequence.
- **A separate diagnostic table**: cleaner normalization, but a new table and
  migration for a five-item, per-session state.
- **No mocks**: the frontend would wait for the backend, losing a day.
- **Returning 500 for unknown sessions**: indistinguishable from a real failure;
  `401 SESSION_REQUIRED` is actionable.

## Consequences

- Changing the contract requires notifying the frontend and updating the
  fixtures the same day.
- The additive migration `0001_mixed_maria_hill.sql` adds
  `sessions.diagnostic` and `mastery.last_hints_used`.
- The goal tags in `src/content/concepts.json` now include `data`, `web`,
  `automation` and `general` so the four profiles produce meaningful paths.
- The unit and attempt endpoints remain for T11; they are not part of this
  frozen contract.

## References

- `docs/tasks/08-api-contract.md`
- `docs/arquitectura/02-data-model.md`
- `docs/arquitectura/04-prerequisite-thread.md`

Compatible T17 request-header extensions are documented in [ADR 20](20-client-degradation-recovery.md); existing request and response bodies remain unchanged.
