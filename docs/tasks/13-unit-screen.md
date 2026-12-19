# Task 13 — Unit screen

**Status**: Completed — delivered scope verified; see final verification below
**Version**: 1.0.0
**Milestone**: R02
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-2/pantalla-unidad`
**Depends on**: T11, T12
**Start date**: 2026-12-15

## Objective

The screen where learning happens: streaming lesson, two exercises of distinct
formats, confidence declaration and feedback with the misconception label.

## Scope

- [ ] Streaming lesson with a cursor and no layout shift.
- [ ] `ExerciseCard` for `mcq`, `predict_output`, `open_explanation` and
  `code_write`.
- [ ] Confidence selector **before** submitting; the submit button is disabled
  until a choice exists.
- [ ] Feedback: correct/incorrect, criterion by criterion, misconception label
  and Mentor message.
- [ ] Read-aloud button for the lesson (visual here, functional in T16).
- [ ] "Generating exercise" skeleton for slow responses.
- [ ] At the end of the unit, continue or return to the prerequisite.

## Out of scope

- Map thread (T14).
- Full reading mode (T16).

## Acceptance criteria

- [ ] The lesson appears progressively without jumping.
- [ ] The result is not revealed before the confidence declaration.
- [ ] All four formats render correctly.
- [ ] A wrong answer shows the label and the Mentor message.
- [ ] Keyboard-only navigation works.

## Verification

- Manual flow with each format.
- Keyboard pass.
- 360 px and desktop review.

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/adr/10-declared-confidence.md`

## Final verification — 2026-12-18

The user-approved `/lecciones/[id]` flow supersedes the original streaming-screen brief: curated pages, contextual Yoro, confidence-gated quizzes, feedback, saved reading/test state and next-lesson navigation. The original four-format streaming implementation remains available under `/unidad/[conceptId]`; the primary curriculum does not claim to implement every legacy criterion above. Current mobile/desktop lesson flows pass in T21. This task is closed for the delivered lesson experience; interactive prerequisite tracing remains T14.

See [T21](21-release-verification.md) for release checks and remaining delivery gates.
