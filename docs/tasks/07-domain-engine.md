# Task 07 — Domain engine

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R01
**Suggested owner**: Yona
**Branch**: `hito-1/dominio`
**Depends on**: T06

## Objective

Pure, deterministic rules for mastery, path derivation, thread tracing, grading
and the Mentor. No network, no database, no model.

## Scope

- [x] `src/domain/types.ts` with the shared types (`MasteryStatus`,
  `ExerciseFormat`, `PathItem`, `AttemptResult`, `MapData`, `MentorDecision`, …).
- [x] `src/domain/mastery.ts` — `applyAttempt` with the five-condition rule.
- [x] `src/domain/path.ts` — derivation, prerequisite closure, topological order
  and skipping demonstrated concepts.
- [x] `src/domain/mentor.ts` — next-step decision and `threadTo`.
- [x] `src/domain/thread.ts` — BFS over inverted edges with deterministic
  tie-breaking.
- [x] `src/domain/grade.ts` — `mcq` and `predict_output` with normalisation.
- [x] `src/domain/diagnostic.ts` — adaptive rule, level estimate, summary and
  answer validation, now receiving data as parameters.
- [x] Mentor templates in `src/i18n/es.json` and `src/i18n/en.json`
  (namespace `mentor`) plus the `src/i18n/mentor.ts` adapter.
- [x] Tests: 11 mastery cases, 5 path cases, 7 mentor cases, 4 thread cases,
  4 grade cases and the adaptive diagnostic cases.

## Out of scope

- Model calls (T10).
- Persistence (T08).

## Acceptance criteria

- [x] `pnpm test -- domain` passes with the described cases.
- [x] Production code in `domain/` imports no `ai/`, `db/`, `content/` or
  `app/` module.
- [x] Functions do not mutate their arguments.
- [x] Mentor sentences exist in Spanish and English.

## Verification

```bash
pnpm test -- domain
pnpm typecheck
pnpm build
```

Results on 2026-12-13: 15 test files and 109 tests pass; `pnpm typecheck` and
`pnpm build` pass.

## Notes

- `threadTo` is the most visible piece in the demo. It returns the shortest path
  from the prerequisite to the failed concept; on a tie, the path with the lowest
  concept IDs wins.
- `applyAttempt` preserves an already mastered concept after a correct answer;
  only a later failure turns it `shaky`.
- The Mentor's review branch uses the transitive prerequisite closure and picks
  the deepest unmastered concept. The misconception branch uses the taxonomy's
  `prerequisiteConcepts`, which is more targeted.
- The UI still models lesson completion; wiring `mastery` into the API and the
  map is T08/T11/T14.

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/arquitectura/04-prerequisite-thread.md`
- `docs/arquitectura/10-testing-strategy.md`
- `docs/adr/11-mastered-rule.md`
