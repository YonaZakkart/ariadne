# ADR 19 — Attempt criterion feedback

**Date**: 2026-12-15
**Status**: Accepted
**Context**: T13 must show feedback criterion by criterion. The unit endpoint
keeps the answer key and rubric on the server, while the attempt response
previously returned only an overall result and feedback string.

## Decision

Extend `POST /api/attempt` with `criterionScores`, an array of `{ id,
criterion, met }` items. The server fills it from the validated rubric after it
grades the answer. Deterministic exercises use the overall result for each
rubric criterion; open answers use the Critic's validated criterion scores.

The endpoint continues to omit the rubric and answer key from the exercises
response. Criterion labels and scores become available only in the response to
the submitted attempt.

## Rationale

- T13 can explain which parts of an answer met the rubric.
- Grading remains server-side and the client cannot inspect the key before
  answering.
- The response extension is additive; existing fields and error codes remain
  unchanged.

## Alternatives Considered

- **Only render the Critic's feedback string**: it does not guarantee a
  criterion-by-criterion result.
- **Send rubric fields with each exercise**: exposes the grading criteria
  before the student answers and changes the accepted unit contract.

## Consequences

- `AttemptResponse` and its Zod schema include `criterionScores`.
- The unit screen can show each criterion after submission without a second
  request or client-side grading.

## References

- `docs/adr/18-unit-attempt-contract.md`
- `docs/tasks/13-unit-screen.md`
