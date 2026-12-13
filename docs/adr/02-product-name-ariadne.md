# ADR 02 — Product name: Ariadne

**Date**: 2026-12-10
**Status**: Accepted
**Context**: The working name was "Synapse". It is saturated by existing
products, which hurts search, identity and perceived originality.

## Decision

The product is called **Ariadne** (Ariadna in Spanish).

## Rationale

- **Exact functional metaphor**: in the myth, Ariadne gives the thread that
  allows Theseus to leave the labyrinth. In the product, the system follows the
  thread from the error to the missing prerequisite.
- **Nearly free visual identity**: a continuous line connects the concepts on
  the map and changes colour with mastery. No complex logo is required.
- **Works in Spanish and English**, which matters for a bilingual product.
- **Tagline**: *Follow the thread back to what you don't understand yet.*

## Alternatives Considered

- **Synapse**: saturated; hurts search and identity.
- **Synapse with a descriptive subtitle**: fixes search but not identity.
- **Another Greek name (Daedalus, Labyrinth)**: Daedalus builds the labyrinth;
  the symbol points to the problem, not the solution.

## Consequences

- The Mentor agent uses the thread metaphor in its deterministic messages.
- The logo is an "A" crossed by a thread that escapes the maze.
- The tagline is used in the README, the landing page and the write-up.

## References

- `docs/arquitectura/07-accessibility-i18n.md`
- `docs/adr/15-visual-identity-accessibility.md`
