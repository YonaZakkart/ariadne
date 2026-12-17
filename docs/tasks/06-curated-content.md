# Task 06 — Curated content

**Status**: Completed for the delivered content set (see ADR 16)
**Version**: 1.0.0
**Milestone**: R01
**Suggested owner**: Anyone
**Branch**: `hito-1/contenido-curado`
**Depends on**: T01

## Objective

The most important asset in the repository: an 18-concept graph, a 12-item
diagnostic bank and a 12-label misconception taxonomy, reviewed and bilingual.

## Scope

- [x] `src/content/concepts.json` with 18 concepts.
- [x] `baseExplanation` in Spanish and English for each concept.
- [x] `references` with hand-verified links to `docs.python.org`.
- [x] `src/content/diagnostic.json` with 12 items (four per difficulty), each with
  a `misconceptionOnFail`.
- [x] `src/content/misconceptions.json` with 12 labels and
  `prerequisiteConcepts`.
- [x] `src/content/lessons-cache.json` empty but typed.
- [x] `content.test.ts`: DAG without cycles, existing prerequisites, contiguous
  IDs, bilingual text, non-empty `goalTags`.
- [ ] Cross-review: each concept reviewed by someone who did not write it.

## Out of scope

- Generating the 12 cached lessons (T11).
- The Critic evaluation set (T18).

## Acceptance criteria

- [x] `pnpm test` validates the four files without errors.
- [x] The 18 concepts are complete in both languages.
- [x] Each diagnostic item has one unambiguous correct answer.
- [x] Each misconception points to concepts that exist in the graph.
- [x] No `references` link returns 404 (47/47 URLs returned 200 on 2026-12-13).

## Verification

```bash
pnpm test -- content
```

Manual checks performed on 2026-12-13:

- The 12 diagnostic items have one correct option each.
- All 47 reference URLs return HTTP 200.
- The difficulty distribution is 4 easy, 4 medium, 4 hard.

## Deviation

The delivered graph is an **advanced** Python track aligned with the Stitch
designs, not the beginner graph in the original specification. The decision is
recorded as proposed in ADR 16. The beginner graph remains the post-MVP target.

## Notes

- **Discard rule**: if an exercise admits two correct answers, discard it. An
  ambiguous bank ruins mastery measurement.
- If time runs short, the demo can use six concepts and document the debt.

## References

- `docs/arquitectura/06-curated-content.md`
- `docs/adr/07-curated-python-content.md`
- `docs/adr/12-misconception-taxonomy.md`
- `docs/adr/16-demo-curriculum-advanced-track.md`

## Fundamentals assessment follow-up

The current student flow uses `src/shared/content/learning-bank.json` for the
unit diagnostic and `lessonQuestions()` for lesson checks. Unit 1 now starts
with concrete values, assignment, `print()` and basic arithmetic, then introduces
strings, conditions, loops, lists and functions gradually. Prompts give context
for an unfamiliar operation instead of requiring object introspection, implicit
`None` returns, slicing tricks or exception handling from a new learner.

- All 40 unit-1 questions have direct bilingual prompts and specific explanations.
- Supplemental checks for available lessons 1.1/1.2 use the same beginner scope.
- Question IDs, lesson links, formats, counts, confidence scoring and pass rules
  are retained; stored history is not recalculated when question wording changes.
- Units 2–4 and the separate approved Critic evaluation baseline are unchanged.
- No frontend component edits. The existing lesson theory still contains early
  object-model detail and should be simplified by the frontend/content workstream
  to match this gentler assessment entry point.

Verification includes curriculum/sampling/mix tests, a regression guard against
advanced constructs in the initial assessments, and a Python check of all 20
unit-1 output answers and syntax of all ten correction solutions.

Follow-up checks: 250 tests, typecheck and production build passed. Lint retains four existing CSS warnings; independent content review found no blocking issue.
