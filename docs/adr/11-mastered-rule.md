# ADR 11 — Explicit five-condition mastery rule

**Date**: 2026-12-10
**Status**: Accepted
**Context**: Mastery is the central metric. A vague "mastery score" cannot be
explained, tested or defended, and could mark as mastered something the student
does not understand.

## Decision

A concept becomes `mastered` if and only if:

```text
correctAttempts ≥ 2
∧ distinctFormats ≥ 2
∧ lastAttempt.hintsUsed == 0
∧ lastAttempt.selfConfidence == "high"
∧ noUnresolvedMisconception(concept)
```

States: `unknown`, `seen`, `practicing`, `mastered`, `shaky`.

## Rationale

- **Explainable in one sentence**: "you need two correct exercises of different
  kinds, without hints, and you must be sure".
- **Testable**: it is a pure function of four fields; every condition and
  boundary combination has a test.
- **Blocks the most common false positive**: watching the lesson or completing
  the unit does not count, and a lucky multiple-choice answer does not either.
- **Two formats** attacks template memorisation: predicting output and
  explaining in your own words require different mental operations.
- **High confidence on the last attempt** makes calibration a formal
  requirement.

## Alternatives Considered

- **Continuous 0–1 score with a threshold**: more nuanced, impossible to explain
  without real calibration data.
- **One correct exercise**: marks lucky guesses as mastery.
- **Three formats**: more rigorous, but too many exercises and calls per unit.
- **Mandatory spaced repetition in the MVP**: pedagogically right, impossible to
  show in two minutes.

## Consequences

- A unit must contain two exercises of distinct formats.
- `mastery.formats` is an accumulated array; `correct_count` counts all correct
  answers.
- A correct answer with low confidence counts but does not close the rule.
- `shaky` is treated as not mastered for the thread and path.
- The demo shows the `practicing → mastered` transition live.

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/adr/10-declared-confidence.md`
- `docs/adr/12-misconception-taxonomy.md`
