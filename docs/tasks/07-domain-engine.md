# Task 07 — Domain engine

**Status**: Pending
**Version**: 1.0.0
**Milestone**: R01
**Suggested owner**: Yona
**Branch**: `hito-1/motor-dominio`
**Depends on**: T06

## Objective

Pure, deterministic rules for mastery, path derivation, thread tracing, grading
and the Mentor. No network, no database, no model.

## Scope

- [ ] `src/domain/mastery.ts` implementing the five-condition rule.
- [ ] `src/domain/grade.ts` for `mcq` and `predict_output`.
- [ ] `src/domain/path.ts` deriving the path from the graph and the profile.
- [ ] `src/domain/mentor.ts` choosing the next step and the thread.
- [ ] `src/domain/thread.ts` computing the shortest path between two concepts.
- [ ] `src/domain/types.ts` with shared types.
- [ ] Tests for every condition and boundary combination.
- [ ] Mentor sentences from i18n templates in Spanish and English.

## Out of scope

- API endpoints (T08).
- UI (T12, T13, T14).

## Acceptance criteria

- [ ] `mastery.test.ts` covers the 11 mandatory cases.
- [ ] `path.test.ts` covers beginner and experienced paths.
- [ ] `mentor.test.ts` covers the five next-step situations.
- [ ] `thread.test.ts` covers shortest path and no-path.
- [ ] `grade.test.ts` covers normalisation and empty answers.
- [ ] `domain/` imports no `ai/`, `db/`, `content/` or `app/` module.
- [ ] No `any`.

## Verification

```bash
pnpm test -- domain
pnpm typecheck
```

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/arquitectura/04-prerequisite-thread.md`
- `docs/adr/11-mastered-rule.md`
