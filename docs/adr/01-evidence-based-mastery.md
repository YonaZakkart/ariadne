# ADR 01 — The product is defined by evidence-based mastery

**Date**: 2026-12-10
**Status**: Accepted
**Context**: Ariadne started as "an educational platform with five AI agents
that build personalised paths". A review of the hackathon criteria concluded
that this is the most repeated pitch in the education track: several apps already
promise goal-based paths, gap detection and error review. With that framing,
innovation would land in the "common idea with small twists" band.

## Decision

The product is defined by **measuring mastery with evidence and reacting to that
measurement**, not by the number of agents or by path generation. The path is a
consequence of the mastery model, not the value proposition.

## Rationale

- The distinction between *content seen*, *correct answer* and *demonstrated
  mastery* is the differentiator.
- It is explainable in one sentence: "Ariadne knows what you do not understand,
  not only what you asked".
- It is demonstrable in two minutes: the map changes colour on camera.
- It forces a real domain model, which also improves technical execution.

## Alternatives Considered

- **Pitch centred on the number of agents**: the student does not care and the
  jury has seen it.
- **Pitch centred on "any topic"**: the quality of a generated syllabus cannot
  be verified in eight days.
- **Pitch centred on the knowledge map alone**: visually attractive, but without
  mastery measurement the map is decoration.

## Consequences

- The design revolves around `domain/` (pure rules) and the map.
- Free chat moves to the background and is eventually dropped (D-15).
- The prerequisite graph and the misconception taxonomy must be curated by hand.
- The demo depends on the Critic grading well, so its quality must be measured.

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/adr/11-mastered-rule.md`
- `docs/adr/13-prerequisite-map.md`
