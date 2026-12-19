# Task 18 — Critic evaluation and regression

**Status**: Completed — delivered scope verified; see final verification below
**Version**: 1.0.0
**Milestone**: R04
**Suggested owner**: Yona
**Branch**: `hito-4/evaluacion-critic`
**Depends on**: T11, T17

## Objective

Have numerical evidence that the Critic grades well and that the full flow
survives ten consecutive runs.

## Scope

- [x] `src/shared/content/eval/critic-cases.json` with 20 cases and a human verdict.
- [x] Distribution: 8 correct, 12 incorrect, at least 6 with a labelable
  misconception, 2 that must return `null`.
- [x] `scripts/eval-critic.ts` running the real Critic and comparing with the
  human verdict.
- [x] `src/shared/content/eval/REPORT.md` generated with the table and percentage.
- [x] Agreement ≥ 85%. If not, adjust the rubric and prompt — **never the case
  set**.
- [x] Ten regression runs with distinct profiles, documented.

## Out of scope

- Teacher evaluation (no reasonable objective criterion in the time available).

## Acceptance criteria

- [x] `pnpm eval:critic` produces a reproducible report.
- [x] Global agreement is ≥ 85%.
- [x] The ten regression runs pass without errors and with coherent paths.
- [x] The report is committed and linked from the write-up.

## Verification

```bash
pnpm eval:critic
```

## References

- `docs/arquitectura/10-testing-strategy.md`
- `docs/arquitectura/05-ai-layer.md`

## Backend evaluation progress

`src/shared/content/eval/critic-cases.json` contains 20 synthetic cases approved
by YonaZakkart in the project conversation on 2026-12-16 (8 correct, 12 incorrect;
8 labelled errors, 4 incorrect unlabelled). The approved baseline is frozen.
See [`REVIEW.md`](../../src/shared/content/eval/REVIEW.md) for the cases and
[`REPORT.md`](../../src/shared/content/eval/REPORT.md) for the live measurement.

`pnpm eval:critic` loads `.env.local`, runs the production prompt,
provider chain and rubric normalization, and writes
`src/shared/content/eval/REPORT.md`. It exits unsuccessfully below 17/20 joint
matches. A case agrees only when **both** correctness and misconception match;
provider failures remain in the denominator. Metadata includes UTC time,
provider/model names and a SHA-256 of baseline, prompts and configured models.
CLI evaluations use synthetic data and bypass anonymous-session quotas.

Live evaluation completed: correctness, misconception and joint agreement are
all **20/20 (100%)**, with **0 unavailable**. Groq served 13 cases and Gemini
served 7 via the existing fallback. UTC run time and input/prompt/model SHA-256
are recorded in the report. This is one run on 20 synthetic cases, not a general
claim about all learner answers.

The first sandboxed attempt had 20 unavailable cases; rerunning with network
permission produced the measured report. Expected verdicts and answers were not
changed between runs. Ten integrated browser runs and the T19 write-up link
remain pending. Difficulty changes to student assessments must not rewrite this
approved Critic evaluation baseline to improve its measured score.

Content finding: cached exercise B-6 concerns shallow/deep copies, while its
allowed label m08 describes `*args`. Copying errors must not be labelled m08.
The approved baseline uses null for the unlabelled copy error; the existing cache/taxonomy
mismatch is recorded for separate review.

## Tooling verification

- `pnpm test`: 258 tests passed, including 10 evaluator tests.
- `pnpm typecheck`: passed.
- `pnpm lint`: no errors; four existing CSS warnings.
- `pnpm build`: passed with Turbopack, TypeScript and static-page generation.
- `pnpm eval:critic` with pending baseline: expected exit 1 before model calls
  and report writing; checked before approval. The real approved run is recorded above.
- Independent review found no blocking issues.

Human approval follow-up: the pending-baseline unit test constructs its own pending state, so recording real approval does not remove coverage of the pre-evaluation gate.

## Final verification — 2026-12-18

Ten current browser flows passed with separate synthetic profiles at 360px and desktop, in dark/light themes: five beginner lessons and five initial diagnostics across units 1–4. Cases include confidence-weighted 80%/100% scores, unavailable health, correct next-lesson routing and restored diagnostic results. AI review was deliberately unavailable so the client fallback and deterministic grading were exercised. These ten flows do not measure live AI accuracy; the separately committed 20-case report above is the live Critic evidence. The prepared submission story links that report. Details and limitations are in T21.

See [T21](21-release-verification.md) for release checks and remaining delivery gates.
