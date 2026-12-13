# ADR 16 — Keep the advanced nine-lesson demo track

**Date**: 2026-12-13
**Status**: Proposed
**Context**: The internal specification for T06 describes an 18-concept beginner
graph (`print`, variables, types, arithmetic, conditionals, loops, lists,
functions, dictionaries). The implemented content set contains 18 concepts too,
but they are advanced topics (object model, mutability, LEGB, closures,
decorators, descriptors, asyncio, typing) grouped into nine lessons. The Stitch
designs and the current UI were built around those nine lessons. Rewriting the
content now would break the lesson pages, the quizzes and the progress model two
days before delivery.

## Decision

Keep the delivered **nine-lesson advanced track** for the MVP and record the
deviation. The 18-concept beginner graph remains the post-MVP target. The
positioning must not claim "Python from zero" while the demo shows advanced
material.

## Rationale

- The demo is coherent and tested: 18 concepts, 12 diagnostic items, 12
  misconceptions and nine lessons pass the content tests.
- The UI, the progress model and the Stitch designs already depend on the nine
  lessons.
- A rushed rewrite would risk the demo and the content quality.
- The long-term graph is preserved in the architecture document and can be
  implemented after the hackathon.

## Alternatives Considered

- **Rewrite to the beginner graph now**: faithful to T06, but a large, risky
  change two days before delivery.
- **Keep both graphs**: doubles the content and confuses the diagnostic.
- **Hide the deviation**: dishonest in the write-up and in the review.

## Consequences

- T06 is complete for the delivered content set, with this deviation documented.
- The README and the write-up must describe the current track accurately.
- The beginner graph stays as the roadmap target.
- The team must approve this ADR or schedule the rewrite.

## References

- `docs/arquitectura/06-curated-content.md`
- `docs/adr/07-curated-python-content.md`
- `docs/tasks/06-curated-content.md`
