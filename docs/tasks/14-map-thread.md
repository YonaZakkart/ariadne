# Task 14 — Prerequisite map and thread

**Status**: Pending (the current `/mapa` is a module and lesson list; React Flow
and the thread remain)
**Version**: 1.0.0
**Milestone**: R03
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-3/mapa-hilo`
**Depends on**: T11, T13

## Objective

The piece that gets recorded: the graph that changes colour and the thread that
traces the error to the prerequisite.

## Scope

- [ ] `MasteryMap` with `@xyflow/react` and a hierarchical Dagre layout.
- [ ] Main view: active path plus direct prerequisites.
- [ ] Secondary `/mapa` view: full graph, read-only.
- [ ] Colour by state using the T05 tokens.
- [ ] Icon or pattern per state, so colour is not the only signal.
- [ ] `ThreadEdge` with a highlighted stroke; animation only when
  `prefers-reduced-motion` is not active.
- [ ] Nodes as `button` with an `aria-label` including name and state.
- [ ] Arrow-key navigation between nodes.
- [ ] `aria-live` region announcing the traced thread.
- [ ] Dynamic import so React Flow does not load outside `/mapa`.

## Out of scope

- Graph editing.
- Complex entrance animations.

## Acceptance criteria

- [ ] On failure with a label, the thread appears and is announced.
- [ ] On mastery, the node changes colour without a reload.
- [ ] The map is keyboard navigable.
- [ ] Without reduced motion there is animation; with it, there is none.
- [ ] The five states are distinguishable without seeing colour.

## Verification

- Manual failure flow.
- Keyboard pass.
- Reduced-motion pass.

## References

- `docs/arquitectura/04-prerequisite-thread.md`
- `docs/adr/13-prerequisite-map.md`
