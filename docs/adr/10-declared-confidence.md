# ADR 10 — Confidence declared before the result

**Date**: 2026-12-10
**Status**: Accepted
**Context**: A correct answer can be a lucky guess. Without a confidence signal,
the system cannot distinguish solid knowledge from intuition.

## Decision

The student declares confidence **before** submitting an answer. The UI does not
reveal whether the answer is correct until the declaration exists. The signal has
two levels in the mastery rule (`high` / `low`) and three labels in the
diagnostic UI ("Guessing", "Somewhat sure", "Very sure").

## Rationale

- It turns a correct answer into evidence with a known quality.
- A correct answer with low confidence does not close the mastery rule; it
  requires another attempt with high confidence.
- It is the calibration mechanism that makes the diagnostic report meaningful.
- It is a product rule, not a UI preference: the order matters.

## Alternatives Considered

- **Ask confidence after the result**: biased by knowing the answer.
- **Infer confidence from response time**: unreliable and unfair to slow
  learners.
- **No confidence signal**: simpler, but a lucky guess would count as mastery.

## Consequences

- The submit button stays disabled until confidence is chosen.
- Attempts store `self_confidence`.
- The diagnostic report separates solid, intuitive and blind-spot answers.
- The rule is tested with low-confidence and high-confidence combinations.

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/adr/11-mastered-rule.md`
