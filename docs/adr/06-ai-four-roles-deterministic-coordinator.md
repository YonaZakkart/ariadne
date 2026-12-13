# ADR 06 — Four AI roles with a deterministic coordinator

**Date**: 2026-12-10
**Status**: Accepted
**Context**: A multi-agent pitch is easy to overbuild. The product needs
teaching, exercise generation, grading and a next-step decision, but not an
autonomous agent loop.

## Decision

Use four roles:

| Role | Responsibility | LLM calls |
| --- | --- | --- |
| **Teacher** | Adapts the curated explanation | Shared with Examiner: 1 per unit |
| **Examiner** | Produces exercise A (deterministic) and B (open) | Shared with Teacher |
| **Critic** | Grades B and emits a misconception label | 1 per unit |
| **Mentor** | Decides the next step and the thread | **0**: deterministic rules and i18n templates |

The **coordinator** that orders these calls is deterministic code, not an agent.

## Rationale

- Fewer calls means lower latency and quota use: a two-unit demo uses about five
  calls.
- The Mentor must be explainable and testable, so it cannot be an LLM.
- The Critic's output is validated against a closed taxonomy.
- The Teacher adapts curated content; it does not invent the syllabus.

## Alternatives Considered

- **Five autonomous agents**: more impressive on a slide, harder to test and
  slower.
- **One prompt that does everything**: cheaper, but impossible to validate and
  to debug.
- **LLM Mentor**: fluent but non-deterministic; breaks the product promise.

## Consequences

- The Mentor's sentences come from templates and can be tested in Spanish and
  English.
- The Critic needs an evaluation set and an 85% agreement threshold.
- The coordinator owns retries, fallbacks and budgets.

## References

- `docs/arquitectura/05-ai-layer.md`
- `docs/adr/11-mastered-rule.md`
- `docs/adr/12-misconception-taxonomy.md`
