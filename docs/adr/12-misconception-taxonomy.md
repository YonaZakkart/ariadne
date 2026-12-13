# ADR 12 — Closed taxonomy of 12 misconceptions

**Date**: 2026-12-10
**Status**: Accepted
**Context**: The Critic must explain not only that an answer is wrong but **what**
was confused, so the Mentor can trace the thread to the right prerequisite. Free
text is not actionable or measurable.

## Decision

Use a **closed taxonomy of 12 labels**. The Critic may only choose from that
list. A label outside the list is discarded and stored as `null`. Each label
declares the prerequisite concepts it implies.

```text
assign_vs_compare          = vs ==
print_vs_return            printing does not return
str_int_concat             "a" + 1
off_by_one_range           range(n) ends at n-1
zero_based_index           list[1] is not the first item
mutate_vs_reassign         append does not reassign
indent_scope               indentation defines the block
while_infinite             the condition never becomes false
accumulator_uninitialized  adding before initialising
integer_division           5/2 is not 2
case_sensitive_names       Total != total
shadowing_builtin          list = [...] breaks list()
```

## Rationale

- **Actionable**: every label carries `prerequisiteConcepts`, exactly what the
  Mentor needs.
- **Measurable**: Critic agreement can be computed against human labels on 20
  cases. Free text cannot.
- **Deterministic at the boundary**: the server validates the label against the
  exercise's allowed labels; an invented label never reaches the database.
- **Less hallucination**: "choose one of these twelve" is more reliable than
  "describe the error".

## Alternatives Considered

- **Free-text Critic output**: expressive, not actionable or measurable.
- **A taxonomy generated per concept**: changes between calls and breaks the
  thread.
- **A very fine taxonomy (50+ labels)**: better coverage, lower model accuracy
  and impossible to curate in eight days.

## Consequences

- `content/misconceptions.json` is a first-class curated artifact.
- Each generated exercise declares `allowedMisconceptions`.
- If the model fails twice, the attempt stores `misconception: null` and the
  Mentor falls back to another format.
- Extending the taxonomy is cheap; shrinking it breaks historical data.

## References

- `docs/arquitectura/06-curated-content.md`
- `docs/arquitectura/05-ai-layer.md`
- `docs/adr/11-mastered-rule.md`
