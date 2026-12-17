# Task 17 — Degradation and usage limits

**Status**: In progress — approved backend scope implemented; frontend integration pending
**Version**: 1.0.0
**Milestone**: R04
**Suggested owner**: Yona / Evelin
**Branch**: `hito-4/degradacion`
**Depends on**: T11

## Objective

Make the demo survive any external service failure without showing an error.

## Scope

- [ ] Full Groq → Gemini → cache → static chain verified end to end.
- [ ] Local mode when Neon does not respond: retry queue and header chip.
- [x] Per-session (40) and per-day (400) limits with correct messages.
- [ ] "Use my own key" in settings, stored in `sessionStorage`.
- [ ] The four degradation tests documented and executed.
- [x] Log review: no student answer or personal identifier.

## Out of scope

- External monitoring.
- Automatic alerts.

## Acceptance criteria

- [ ] With an invalid `GROQ_API_KEY`, Gemini serves.
- [ ] With both keys invalid, the cache serves and the UI does not break.
- [ ] With an invalid `DATABASE_URL`, local mode keeps the flow working.
- [ ] Forced 429 (limit set to 1) shows the correct message, no exception.
- [ ] No endpoint returns a 500 with a stack trace.

## Verification

Backend verification on 2026-12-16 uses controlled provider and database failures;
it does not claim a live-key or full browser outage rehearsal.

| Scenario | Result | Evidence |
| --- | --- | --- |
| Primary rejects key (401), secondary succeeds | Passed at SDK boundary | `src/backend/ai/stream-lesson.test.ts` |
| Both providers fail | Passed: saved lessons and cached exercises | `src/backend/server/unit-degradation.test.ts` |
| Database unavailable | Passed: saved lessons; persistence endpoints return safe 503 | Same handler suite |
| Quota exhausted | Passed: saved lessons, localized 429 for open attempts, no model invocation | Same handler suite |
| Mid-stream failure or timeout | Passed: interruption reaches handler; saved lesson appended | Provider and handler suites |
| Concurrent session/daily reservations | Passed: 20 requests allow exactly 2 session calls; 20 requests across two sessions allow exactly 3 daily calls | `scripts/check-ai-budget.ts`, PostgreSQL 16 |
| UTC day change / unknown session | Passed: fresh daily allowance / no budget spent | Same PostgreSQL check |

```bash
pnpm test
pnpm typecheck
pnpm lint
# Disposable local database ONLY; the script recreates its public schema.
docker run --detach --rm --name ariadne-t17-postgres \
  --env POSTGRES_PASSWORD=t17-local --env POSTGRES_DB=ariadne_t17 \
  --publish 127.0.0.1:55417:5432 postgres:16-alpine
pnpm exec tsx scripts/check-ai-budget.ts
docker stop ariadne-t17-postgres
```

The PostgreSQL test executes repository SQL with the real transaction lock using
local `psql`; it substitutes Neon's HTTP transport and does not validate live
Neon batch response decoding. Removing the lock makes the regression check fail.

The initial `pnpm build` was blocked by a Turbopack worker port permission.
A subsequent build on the T18 branch succeeded, including TypeScript and static
page generation. Lint retains four existing reduced-motion CSS warnings.

## Deployment and coordination

- Apply migration `0003_tidy_stature.sql` with `pnpm db:migrate` before deploying
  this backend. It adds `ai_daily_usage`; no existing user data is changed.
- Reservations are atomic across instances. One logical generation request spends
  one slot before contacting the provider chain, even if all providers fail.
  Provider retries/fallback share that reservation. Deterministic grading spends none.
- No frontend files or API response shapes changed. Existing `X-AI-Limit`,
  `X-Content-Source`, `AI_LIMIT_REACHED` and `DATABASE_UNAVAILABLE` remain the integration points.
- Frontend retry queue, header chip and bring-your-own-key flow remain pending.
  Backend custom-key handling is also outside this approved slice.
- Full browser outage rehearsals with invalid environment credentials remain
  pending. T17 as a whole is not marked completed.

## References

- `docs/arquitectura/08-degradation-limits.md`
- `docs/adr/09-degradation-chain.md`

## User-reported verification after merge

After PR #38 was merged, the user reported that the Neon verification produced
no error. Local `/api/health?probe=0` returned `db: ok` (463 ms), with both
providers `skipped` as expected. This confirms local database connectivity;
it does not verify provider availability, actual Neon quota transactions, or a
successful production build/deployment. The agent subsequently verified the
build independently on the T18 branch, as recorded above.

Remaining T17 work: client local retry queue/indicator, custom-key UI and backend
handling, integrated rehearsals of all four degradation scenarios, real Neon
quota transport verification, and production deployment verification. T18's Critic
evaluation can proceed independently; its ten integrated regression runs remain
dependent on that frontend integration.
