# Task 17 — Degradation and usage limits

**Status**: Completed — delivered scope verified; see final verification below
**Version**: 1.0.0
**Milestone**: R04
**Suggested owner**: Yona / Evelin
**Branch**: `hito-4/degradacion`
**Depends on**: T11

## Objective

Make the demo survive any external service failure without showing an error.

## Scope

- [x] Full Groq → Gemini → cache → static chain verified end to end.
- [x] Local mode when Neon does not respond: retry queue and header chip.
- [x] Per-session (40) and per-day (400) limits with correct messages.
- [x] "Use my own key" in settings, stored in `sessionStorage`.
- [x] The four degradation tests documented and executed.
- [x] Log review: no student answer or personal identifier.

## Out of scope

- External monitoring.
- Automatic alerts.

## Acceptance criteria

- [x] With an invalid `GROQ_API_KEY`, Gemini serves.
- [x] With both keys invalid, the cache serves and the UI does not break.
- [x] With an invalid `DATABASE_URL`, local mode keeps the flow working.
- [x] Forced 429 (limit set to 1) shows the correct message, no exception.
- [x] No endpoint returns a 500 with a stack trace.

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
- The initial backend slice left retry/notice/key integration pending; the
  frontend follow-up below implements it without changing the current layout.
- HTTP rehearsals with invalid environment credentials are now recorded below.
  Visual/keyboard browser release checks remain pending, so T17 stays open.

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

The follow-up below completes the local-mode/key integration and real HTTP
rehearsals. Remaining release work is visual/keyboard inspection at 360px and
desktop, and production deployment verification. T18 still needs its separate
ten full-flow regression runs.

## Frontend follow-up and real HTTP verification

Current curriculum progress/profile/history already persist locally; no Neon
progress synchronization was added. A discreet mode notice and deletion-intent
queue cover the current server interaction. Only the original anonymous-session
capability is queued in sessionStorage. Successful API activity, reconnect,
focus or 30-second recovery probes retry it. Closing the tab loses a pending
queue, which the notice explicitly explains; unknown offline capabilities are
not guessed, and settings shows a recoverable message instead.

The existing settings dialog now accepts/removes a personal Groq key stored only
in sessionStorage. It is sent only to the three same-origin tutor AI routes.
The server validates it, creates a request-scoped Groq client and bypasses shared
quota without falling back to shared Gemini. No key is logged or stored in Neon.
The key does not affect local curriculum grading or provider-free mock mode.
Reset clears the key/local profile while preserving outstanding deletion intents.

Existing lesson 1.1/1.2 text and examples now start with assignment, print, text
and basic arithmetic. Existing components, styles, content IDs and grading rules
are retained. Saved-content and quota messages use the existing unit layout.

Real production-handler checks ran against local `next start` servers using
synthetic sessions in the configured Neon database; all created sessions were
deleted after the checks. API secrets and session capabilities were not printed.

UTC: 2026-12-17T02:21:30.641Z

- Invalid Groq key -> live Gemini stream: PASS (200, nonempty lesson).
- Both provider keys invalid -> cached exercises: PASS (200, source cache).
- Session limit 1 -> saved lesson with limit header and localized open-attempt 429: PASS.
- Invalid database -> health 503, cached lesson 200, bound deletion recovery preserves later session: PASS.

These checks exercise real Neon HTTP writes, quota reservations and live Gemini
fallback. Client queue/recovery/key-entry behavior is covered by component and
service tests. No installed browser/DevTools service was available for rendered
mobile/desktop, keyboard or screen-reader inspection. This is the remaining
visual release gate; it is not represented as completed.

Validation: 280 tests, types and production build passed; lint retains four
existing CSS warnings. Independent review identified a cross-tab initial
deletion binding issue; its regression failed before the fix and passes after
sending the original capability on the first request as well as retries.

Compatible header extensions are documented in ADR 20, linked from ADR 17/18,
and in the mock API README.

To reproduce the HTTP scenarios, build once and run isolated `next start`
processes on separate localhost ports. Override only `GROQ_API_KEY` for the
Gemini case; override both provider keys and set `AI_SESSION_CALL_LIMIT=1` for
the cache/quota case; override only `DATABASE_URL` with an invalid URL for the
local-mode case. Use fresh synthetic sessions from POST `/api/session`. Call
POST `/api/unit/4/exercises`, then the lesson and open-attempt endpoints. Assert
`source: cache`, `X-AI-Limit: session` and localized `429 AI_LIMIT_REACHED` in
the exhausted scenario. For recovery, obtain the failed DELETE's token and
retry it against the healthy server with a different session cookie; POST
`/api/path` for that later session must still give `409 GOAL_REQUIRED`, not
`401 SESSION_REQUIRED`. Finally delete all synthetic sessions by their tokens.
Never alter production environment variables or print returned capabilities.

## Final verification — 2026-12-18

The previously recorded provider/database/quota HTTP rehearsals remain the backend evidence. T21 adds current responsive browser flows, including an unavailable-health scenario with successful local learning, plus the complete passing regression suite. These checks use controlled failures; they do not constitute a live production outage or an assistive-technology audit. No additional degradation implementation remains in this task.

See [T21](21-release-verification.md) for release checks and remaining delivery gates.
