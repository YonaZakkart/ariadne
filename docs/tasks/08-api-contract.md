# Task 08 — API and frozen contract

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R01
**Suggested owner**: Yona
**Branch**: `hito-1/api`
**Depends on**: T02, T07

## Objective

The five initial-flow endpoints working, with the contract written and the
fixtures published. This is what unblocks the frontend in Milestone 2.

## Scope

- [x] Repositories: `sessions.repo.ts`, `path.repo.ts`, `mastery.repo.ts`,
  `attempts.repo.ts`.
- [x] `POST /api/session` — creates the session and the `httpOnly`, `Secure`,
  `SameSite=Lax` cookie.
- [x] `DELETE /api/session` — cascades the delete and clears the cookie.
- [x] `POST /api/goal` — classifies the goal into `goalTag` and returns a
  `summary`.
- [x] `POST /api/diagnostic` — item by item, with the adaptive rule from
  `domain/diagnostic.ts`.
- [x] `POST /api/path` — derives the path and returns `items` + `rationale`.
- [x] `PATCH /api/path` — accepts, skips and reorders.
- [x] `src/lib/mocks/*.json` — one response per endpoint, copied from the
  contract.
- [x] `src/lib/api.ts` with the `NEXT_PUBLIC_USE_MOCKS` switch.
- [x] The contract in the roadmap is updated with `confidence` and `position`.

## Out of scope

- Unit, lesson and evaluation (T11).
- Authentication (there is none).

## Acceptance criteria

- [x] The five endpoints respond correctly from `curl`.
- [x] An unknown `sessionId` returns `401` with a stable code, not a 500.
- [x] The contract and the fixtures match the real responses.
- [ ] Carlos confirms in writing (in the PR) that he can work with the mocks.

## Verification

```bash
curl -c /tmp/cookies -X POST localhost:3000/api/session
curl -b /tmp/cookies -X POST localhost:3000/api/goal \
  -H 'content-type: application/json' \
  -d '{"goalText":"Quiero analizar datos","locale":"es"}'
curl -b /tmp/cookies -X POST localhost:3000/api/diagnostic
curl -b /tmp/cookies -X POST localhost:3000/api/path
curl -b /tmp/cookies -X PATCH localhost:3000/api/path \
  -H 'content-type: application/json' \
  -d '{"itemId":"<uuid>","status":"skipped"}'
curl -b /tmp/cookies -X DELETE localhost:3000/api/session
```

Results on 2026-12-13:

- `POST /api/session` → `201 { sessionId }` and a `sid` cookie.
- `POST /api/goal` → `200 { goalTag: "data", summary }`.
- `POST /api/diagnostic` → `200 { item: q01, difficulty: "medium" }`.
- Answer `q01/B` → next item `q09` (hard), confirming the adaptive rule.
- Five correct answers → `{ done: true, profile: { level: "experienced", correct: 5, total: 5 } }`.
- `POST /api/path` → 17 items and a rationale.
- `PATCH /api/path` → status change and reorder with exactly one active item.
- `DELETE /api/session` → `204`.
- Old or unknown session → `401 { error: { code: "SESSION_REQUIRED" } }`.
- `pnpm db:migrate` applied the additive migration to Neon.
- `pnpm test`: 21 files, 130 tests.

## Contract

| Method | Route | Input | Output |
| --- | --- | --- | --- |
| `POST` | `/api/session` | — | `201 { sessionId }` + `sid` cookie |
| `DELETE` | `/api/session` | — | `204` |
| `POST` | `/api/goal` | `{ goalText, locale }` | `{ goalTag, summary }` |
| `POST` | `/api/diagnostic` | `{ answer?: { itemId, value, confidence } }` | `{ item }` or `{ done, profile }` |
| `POST` | `/api/path` | — | `{ items, rationale }` |
| `PATCH` | `/api/path` | `{ itemId, status, position? }` | `{ items }` |

Errors always use `{ error: { code, message } }` with stable codes:
`SESSION_REQUIRED`, `INVALID_BODY`, `GOAL_REQUIRED`, `ITEM_NOT_FOUND`,
`PATH_ITEM_NOT_FOUND`, `DATABASE_UNAVAILABLE`, `INTERNAL`.

The session cookie is `sid`, `httpOnly`, `Secure` in production, `SameSite=Lax`,
`Path=/` and 30 days.

## Notes

- **The contract is frozen when this task closes.** Changing it later requires
  notifying the frontend and updating the fixtures the same day.
- Goal classification uses a deterministic keyword fallback today. T10 can add
  the LLM classifier behind the same response shape.
- The diagnostic state is stored in `sessions.diagnostic`; the mastery table now
  stores `last_hints_used` so the mastery rule can be reconstructed.
- `PATCH` with `status: "active"` demotes every other item to `pending`, so the
  path always has exactly one active concept.

## References

- `docs/arquitectura/02-data-model.md`
- `docs/arquitectura/04-prerequisite-thread.md`
- `docs/adr/17-api-contract.md`
