# Task 17 — Degradation and usage limits

**Status**: Pending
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
- [ ] Per-session (40) and per-day (400) limits with correct messages.
- [ ] "Use my own key" in settings, stored in `sessionStorage`.
- [ ] The four degradation tests documented and executed.
- [ ] Log review: no student answer or personal identifier.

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

```bash
# Set invalid keys and run the flow
pnpm dev
```

## References

- `docs/arquitectura/08-degradation-limits.md`
- `docs/adr/09-degradation-chain.md`
