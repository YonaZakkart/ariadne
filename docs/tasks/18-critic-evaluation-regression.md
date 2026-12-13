# Task 18 — Critic evaluation and regression

**Status**: Pending
**Version**: 1.0.0
**Milestone**: R04
**Suggested owner**: Yona
**Branch**: `hito-4/evaluacion-critic`
**Depends on**: T11, T17

## Objective

Have numerical evidence that the Critic grades well and that the full flow
survives ten consecutive runs.

## Scope

- [ ] `content/eval/critic-cases.json` with 20 cases and a human verdict.
- [ ] Distribution: 8 correct, 12 incorrect, at least 6 with a labelable
  misconception, 2 that must return `null`.
- [ ] `scripts/eval-critic.ts` running the real Critic and comparing with the
  human verdict.
- [ ] `content/eval/REPORT.md` generated with the table and percentage.
- [ ] Agreement ≥ 85%. If not, adjust the rubric and prompt — **never the case
  set**.
- [ ] Ten regression runs with distinct profiles, documented.

## Out of scope

- Teacher evaluation (no reasonable objective criterion in the time available).

## Acceptance criteria

- [ ] `pnpm eval:critic` produces a reproducible report.
- [ ] Global agreement is ≥ 85%.
- [ ] The ten regression runs pass without errors and with coherent paths.
- [ ] The report is committed and linked from the write-up.

## Verification

```bash
pnpm eval:critic
```

## References

- `docs/arquitectura/10-testing-strategy.md`
- `docs/arquitectura/05-ai-layer.md`
