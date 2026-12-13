# Task 13 — Unit screen

**Status**: Pending (lesson theory and quiz screens exist for the nine-lesson
track; streaming and the four exercise formats remain)
**Version**: 1.0.0
**Milestone**: R02
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-2/pantalla-unidad`
**Depends on**: T11, T12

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
