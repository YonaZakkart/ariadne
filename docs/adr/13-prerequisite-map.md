# ADR 13 — Prerequisite map in the MVP

**Date**: 2026-12-10
**Status**: Accepted
**Context**: The original definition left the dynamic knowledge map out of the
MVP. Without visible prerequisites, "adaptation" is just a sentence saying "go
back and practise": the jury cannot see it and the student does not understand
it.

## Decision

Include a minimal prerequisite graph in the MVP: a **curated JSON graph** with
dependencies, visualised with React Flow, coloured by mastery state, with the
**error thread** highlighted when the Mentor sends the student back to a
prerequisite.

## Rationale

- It is the most visible part of the demo: the map changes colour on camera.
- It turns adaptation into something visible: the thread from the failed concept
  to the prerequisite is the product metaphor, literally drawn.
- The cost is low: the graph is static JSON; React Flow does the layout.
- Without the map, the pitch is harder to explain.

## Alternatives Considered

- **A coloured list instead of a graph**: cheaper, but loses the metaphor and
  the visual impact.
- **An AI-generated map**: not verifiable; relationships must be curated.
- **A full Python graph (100+ concepts)**: visual noise and disproportionate
  curation work.

## Consequences

- `@xyflow/react` and Dagre are dependencies.
- The main view shows only the active path and its direct prerequisites; the
  full graph is a secondary read-only view.
- The layout respects `prefers-reduced-motion` and is keyboard navigable.
- The thread is computed on the server and passed as a list of IDs.

## References

- `docs/arquitectura/04-prerequisite-thread.md`
- `docs/arquitectura/06-curated-content.md`
- `docs/adr/01-evidence-based-mastery.md`
