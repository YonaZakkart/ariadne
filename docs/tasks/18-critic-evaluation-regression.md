# Task 18 — Critic evaluation and regression

**Status**: In progress — evaluation tooling ready; human baseline review pending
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

## Backend evaluation progress

`src/shared/content/eval/critic-cases.json` contains 20 **proposed** synthetic
cases (8 correct, 12 incorrect; 8 labelled errors, 4 incorrect unlabelled).
Expected verdicts are not human ground truth until reviewed. Review the prompts,
rubrics and answers in [`REVIEW.md`](../../src/shared/content/eval/REVIEW.md).
The script refuses to call the model or produce an official report until
`humanReview` records explicit human approval.

After review, `pnpm eval:critic` loads `.env.local`, runs the production prompt,
provider chain and rubric normalization, and writes
`src/shared/content/eval/REPORT.md`. It exits unsuccessfully below 17/20 joint
matches. A case agrees only when **both** correctness and misconception match;
provider failures remain in the denominator. Metadata includes UTC time,
provider/model names and a SHA-256 of baseline, prompts and configured models.
CLI evaluations use synthetic data and bypass anonymous-session quotas.

No official score or live-provider result is claimed yet. The baseline must be
frozen before measurement; adjust prompts/rubrics rather than the cases after a
run. Ten integrated browser runs and the write-up link remain pending.

Content finding: cached exercise B-6 concerns shallow/deep copies, while its
allowed label m08 describes `*args`. Copying errors must not be labelled m08.
The draft uses null for the unlabelled copy error; the existing cache/taxonomy
mismatch is recorded for separate review.

## Tooling verification

- `pnpm test`: 258 tests passed, including 10 evaluator tests.
- `pnpm typecheck`: passed.
- `pnpm lint`: no errors; four existing CSS warnings.
- `pnpm build`: passed with Turbopack, TypeScript and static-page generation.
- `pnpm eval:critic` with pending baseline: expected exit 1 before model calls
  and report writing; no live score claimed.
- Independent review found no blocking issues.
