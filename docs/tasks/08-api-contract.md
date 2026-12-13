# Task 08 — API contract

**Status**: Pending
**Version**: 1.0.0
**Milestone**: R01
**Suggested owner**: Yona
**Branch**: `hito-1/api-contrato`
**Depends on**: T07

## Objective

Freeze the API contract that the UI and the AI layer consume, with Zod validation
and a typed client.

## Scope

- [ ] `POST /api/session` creating an anonymous session and cookie.
- [ ] `DELETE /api/session` deleting the session and its rows.
- [ ] `POST /api/diagnostic` returning the adaptive item sequence.
- [ ] `POST /api/path` returning the derived path.
- [ ] `POST /api/attempt` grading an attempt and returning
  `{ correct, feedback, misconception, mastery, next }`.
- [ ] `GET /api/health` kept compatible.
- [ ] Zod schemas for every request and response.
- [ ] Repositories in `src/db/repos/`; no writes outside them.
- [ ] Session and rate-limit checks in every handler.
- [ ] `src/lib/api.ts` typed client.

## Out of scope

- AI generation (T10).
- UI screens (T12, T13).

## Acceptance criteria

- [ ] Every endpoint validates input with Zod and returns a typed error.
- [ ] No endpoint returns a stack trace.
- [ ] The contract is documented and frozen before the UI consumes it.
- [ ] `/api/attempt` with a deterministic exercise responds in under 300 ms.
- [ ] No database write happens outside `db/repos/`.

## Verification

```bash
pnpm test
curl -X POST http://localhost:3000/api/attempt -d '...'
```

## References

- `docs/arquitectura/00-overview.md`
- `docs/arquitectura/02-data-model.md`
