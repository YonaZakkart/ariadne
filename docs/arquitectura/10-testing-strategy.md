# Testing strategy

**Last updated**: 2026-12-13

## 1. Principle

Test thoroughly what decides, and test by hand what is seen.

`domain/` is the heart of the product: if the mastery rule or the thread tracing
is wrong, everything else is decoration. That is why `domain/` has high coverage
and mandatory tests. The UI is tested with Testing Library on critical flows and
by hand on the rest.

## 2. Levels

| Level | Tool | Covers | Mandatory |
| --- | --- | --- | --- |
| Domain | Vitest | `diagnostic`, and later `mastery`, `path`, `mentor`, `grade` | **Yes** |
| Schemas | Vitest | Zod validation, rejection of labels outside the taxonomy | **Yes** |
| Content | Vitest | DAG without cycles, existing prerequisites, unique IDs, bilingual | **Yes** |
| Tokens | Vitest | AA contrast in dark, light and reading themes; no literal colours | **Yes** |
| Preferences | Vitest | Theme resolution, locale copy, plain-language copy | **Yes** |
| Components | Testing Library + jsdom | Diagnostic, exercise card, confidence selector, toggles | **Yes** (critical flows) |
| Agents | `pnpm eval:critic` | 20 cases against a human verdict | **Yes** (85% threshold) |
| Manual | Checklist | Keyboard, 360 px, contrast, reduced motion, ES/EN, degradation | **Yes** |

There is no Playwright. With eight days and two people, E2E setup costs more than
it contributes; ten documented manual regression runs give more value.

## 3. Current suite

As of 2026-12-13 the repository has 24 test files and 160 tests:

| File | What it covers |
| --- | --- |
| `src/content/content.test.ts` | 18 concepts, DAG, bilingual content, 12 diagnostic items, 12 misconceptions, lesson cache |
| `src/content/curriculum.test.ts` | Module and lesson state transitions |
| `src/content/diagnostic-summary.test.ts` | The curated demo report and answer validation |
| `src/domain/diagnostic.test.ts` | Summary, validation and adaptive selection with fixtures |
| `src/domain/mastery.test.ts` | The 11 mandatory mastery cases |
| `src/domain/path.test.ts` | Prerequisite closure, topological order and skipping |
| `src/domain/mentor.test.ts` | Next step, thread, review and ES/EN templates |
| `src/domain/thread.test.ts` | Shortest path, endpoints and no-path |
| `src/domain/grade.test.ts` | MCQ, predict-output normalisation and empty answers |
| `src/domain/purity.test.ts` | Production domain modules do not import ai, db, content or app |
| `src/domain/goal.test.ts` | Goal keyword classification and session level |
| `src/lib/api-contract.test.ts` | Request/response schemas and mock fixtures |
| `src/lib/api-mappers.test.ts` | Diagnostic and path response mapping |
| `src/lib/diagnostic-api.test.ts` | Diagnostic profile summary in ES/EN |
| `src/lib/mocks.test.ts` | Mock routing for session, diagnostic and path |
| `src/lib/session.test.ts` | Session cookie parsing |
| `src/app/tokens.test.ts` | AA contrast in three themes and token discipline |
| `src/lib/preferences.test.ts` | Theme resolution and UI copy variants |
| `src/lib/progress-storage.test.ts` | Local progress persistence |
| `src/lib/utils.test.ts` | Class merging |
| `src/ai/provider.test.ts` | Error classification, retryability, retry context and provider fallback |
| `src/ai/schemas.test.ts` | Unit, exercise, critic and profile schemas; misconception and rubric validation |
| `src/ai/prompts.test.ts` | Teacher, Critic and Profile prompts and the token budget |
| `src/ai/budget.test.ts` | Session/daily limits and the daily counter |

## 4. Mandatory domain tests (target)

### `mastery.test.ts` (11 cases)

See `docs/arquitectura/03-mastery-domain.md` §6.

### `path.test.ts`

1. A beginner path includes every prerequisite of the goal.
2. An experienced path skips at least three concepts that a beginner path
   includes.
3. The path is topologically ordered.
4. A `goalTag` with no goal concepts returns an empty path, not an error.
5. Skipping a concept does not break the order of the others.

### `mentor.test.ts`

1. Correct + `mastered` → next concept in the path.
2. Incorrect with label and an unmastered prerequisite → that prerequisite.
3. Incorrect with label and all prerequisites mastered → same concept, another
   format.
4. Incorrect without label → same concept, another format.
5. Two failures → `shaky` + deepest prerequisite.
6. The generated sentence uses the right template in `es` and `en`.

### `thread.test.ts`

1. The path includes the origin and the destination.
2. The path is the shortest.
3. With no possible path, return only the destination.

### `grade.test.ts`

1. `mcq` compares the chosen index.
2. `predict_output` normalises spaces and quotes.
3. An empty answer is incorrect, not an error.

## 5. Content tests

`content.test.ts` validates the four JSON files:

- The graph is a DAG.
- Every `prerequisite` exists.
- IDs are contiguous from 1 to 18.
- Every concept has `goalTags`, `baseExplanation.es` and `baseExplanation.en`.
- The 12 misconception labels have existing `prerequisiteConcepts`.
- The lesson cache is empty but typed and versioned.

## 6. Critic evaluation

`scripts/eval-critic.ts`:

```text
1. Read content/eval/critic-cases.json (20 cases).
2. Run the real Critic on each case.
3. Compare `correct` and `misconception` with `humanVerdict`.
4. Write content/eval/REPORT.md with the table and the percentage.
```

Expected output:

```text
Agreement on `correct`:       19/20 (95%)
Agreement on `misconception`: 17/20 (85%)
Global:                       85%  ✓
```

If it falls below 85%, adjust the rubric or the prompt before recording. **Never
adjust the case set to make it pass.**

## 7. Manual regression (10 runs)

Before recording the video:

| # | Profile | Goal | Expected result |
| --- | --- | --- | --- |
| 1 | Total beginner | "I want to learn Python" | Path from the first concept |
| 2 | Knows variables | "I want to analyse data" | Skips 1–3, starts at 4 |
| 3 | Knows loops | "I want to automate things" | Starts at 12 |
| 4–10 | Variations of the above | | No errors, coherent paths |

The result of each run is recorded in the task or the branch history.

## 8. Degradation tests

The four tests in `docs/arquitectura/08-degradation-limits.md` §8 are mandatory
before delivery.

## 9. Manual checklist

- [ ] Full flow with keyboard, no mouse.
- [ ] 360 px and 1440 px.
- [ ] Reading mode enabled: layout intact.
- [ ] ES→EN switch without reload and without losing state.
- [ ] `prefers-reduced-motion`: no thread animation.
- [ ] AA contrast in the five map state colours.
- [ ] Delete my data: the session disappears and the app returns to the start.
- [ ] Reload in the middle of a unit: state is preserved.

## 10. What is not tested

- Execution of student code (it is not executed, by design).
- Concurrent load (not a demo requirement).
- Old browser compatibility (current Chromium and recent Safari only).

## References

- `docs/AGENTS.md`
- `docs/arquitectura/03-mastery-domain.md`
