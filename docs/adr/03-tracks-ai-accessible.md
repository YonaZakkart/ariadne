# ADR 03 — Compete in AI in Education and Accessible Education

**Date**: 2026-12-10
**Status**: Accepted
**Context**: The hackathon has several tracks. Ariadne can plausibly compete in
more than one, but spreading the work too thin would weaken the demo.

## Decision

Ariadne competes in **AI in Education** and **Accessible Education**, in the
**Undergraduate** division, and opts in to **Best Design**.

## Rationale

- The core product is a learning tool, so AI in Education is the natural track.
- Accessibility is not a decorative toggle: reading mode, plain language,
  read-aloud, keyboard navigation and AA contrast are part of the product and
  are demonstrable in the video.
- The visual identity (editorial indigo and gold, the thread motif) gives a
  credible Best Design submission without extra work.
- The Undergraduate division matches the team.

## Alternatives Considered

- **Only AI in Education**: simpler, but misses the strongest differentiator.
- **Only Accessible Education**: undersells the adaptive diagnostic.
- **A fourth track such as productivity**: the product is not a productivity
  tool.

## Consequences

- Accessibility is a release requirement, not a stretch goal.
- The demo script must show at least one accessibility mode.
- The write-up must explain the accessibility decisions with evidence.

## References

- `docs/arquitectura/07-accessibility-i18n.md`
- `docs/adr/15-visual-identity-accessibility.md`
