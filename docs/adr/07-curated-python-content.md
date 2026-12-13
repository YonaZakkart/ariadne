# ADR 07 — One curated Python topic, no free topics

**Date**: 2026-12-10
**Status**: Accepted
**Context**: "Any topic" is attractive but unverifiable in eight days. Generated
syllabi are hard to review, and a wrong prerequisite graph ruins the product.

## Decision

The MVP teaches **one curated topic: Python**, with a hand-reviewed graph,
diagnostic bank, misconception taxonomy and lesson cache. Free topics are out of
scope.

## Rationale

- The graph and the taxonomy are the product's quality floor.
- Curated content can be reviewed in a diff and works as a cache.
- A narrow topic makes the demo focused and the evaluation credible.
- The LLM adapts the curated explanation; it does not invent the curriculum.

## Alternatives Considered

- **Any topic generated on demand**: impressive, unverifiable.
- **Two topics**: doubles the curation work without doubling the demo value.
- **Only multiple-choice questions**: easier, but weaker evidence of mastery.

## Consequences

- The content lives in `src/content/*.json`.
- The 18-concept graph must be a DAG with verified references.
- The demo track is narrower than the long-term graph; see ADR 16.
- The write-up must be honest about the single-topic scope.

## References

- `docs/arquitectura/06-curated-content.md`
- `docs/adr/16-demo-curriculum-advanced-track.md`
