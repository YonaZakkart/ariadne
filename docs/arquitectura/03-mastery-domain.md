# Mastery domain

**Last updated**: 2026-12-13
**Code**: `src/domain/mastery.ts`, `src/domain/grade.ts`, `src/domain/path.ts`,
`src/domain/mentor.ts`, `src/domain/thread.ts`, `src/domain/diagnostic.ts`
**UI state**: `src/lib/progress-storage.ts` (lesson completion)

## 1. States

| State | Meaning | How it is reached |
| --- | --- | --- |
| `unknown` | No evidence | Initial state |
| `seen` | The diagnostic exposed the concept, no unit completed | Diagnostic touched the concept |
| `practicing` | At least one attempt, rule not met | First attempt in a unit |
| `mastered` | The evidence rule is met | See §2 |
| `shaky` | Was `practicing` or `mastered` and failed later, or accumulated two misconceptions | Later failure |

`shaky` is treated as **not mastered** for the thread and for skipping concepts
in the path.

## 2. The rule

```text
mastered(concept) ⟺
    correct_count ≥ 2
  ∧ |formats| ≥ 2
  ∧ last_attempt.hints_used == 0
  ∧ last_attempt.self_confidence == "high"
  ∧ |unresolved_misconceptions| == 0
```

| Condition | Why |
| --- | --- |
| `correct_count ≥ 2` | One correct answer may be luck. |
| `|formats| ≥ 2` | Predicting output and explaining in your own words require different operations. |
| `hints_used == 0` | With hints, the answer measures the hint. |
| `self_confidence == "high"` | A correct answer with low confidence is likely luck; it requires another attempt. |
| `unresolved_misconceptions == 0` | An active misconception invalidates mastery even with correct answers. |

A misconception is removed when a later attempt on the same concept is correct
and does not emit the label again.

## 3. Implementation status

The pure rule is implemented in `src/domain/mastery.ts`:

- `initialMastery(conceptId)` creates the `unknown` state.
- `applyAttempt(state, attempt)` returns a new state without mutating the input.
- `isMastered(state)` evaluates the five conditions.
- A correct answer resolves the pending misconception labels; an incorrect
  answer with a label adds it.
- A mastered concept stays mastered after a correct answer; a later failure turns
  it `shaky`. Two unresolved misconceptions also turn it `shaky`.

The **UI** still models lesson completion, not per-concept mastery:

- `src/lib/progress-storage.ts` stores completed lesson codes in
  `localStorage` under `ariadne.progress.v1`.
- `lessonState` in `src/content/curriculum.ts` derives `completed`, `review`,
  `available` or `locked`.
- `src/domain/diagnostic.ts` computes solid, intuitive and blind-spot answers,
  the level and the recommended lessons, now receiving the question bank and the
  lessons as parameters.

Wiring the mastery rule into the API, the map and the unit flow is T08, T11 and
T14. Until then, the map shows lesson completion rather than per-concept
mastery. This gap is intentional for the demo and must be stated in the
write-up.

## 4. Transitions (target)

```text
unknown ──(diagnostic touches the concept)──► seen
seen ──(first attempt)──► practicing
practicing ──(rule met)──► mastered
practicing ──(2 failures)──► shaky
mastered ──(later failure)──► shaky
shaky ──(rule met again)──► mastered
```

`shaky` does not return to `practicing`; it recovers directly to `mastered` or
stays there.

## 5. Deterministic grading

Formats graded by code, without an LLM:

| Format | How |
| --- | --- |
| `mcq` | Compare the chosen index with `correct` |
| `predict_output` | Normalised comparison (trim, collapse spaces, strip outer quotes) |

Formats graded by the Critic:

| Format | How |
| --- | --- |
| `open_explanation` | Rubric of 2–4 weighted criteria; the Critic returns `criterionScores` |
| `code_write` | Rubric plus comparison with `referenceAnswer`; the Critic does not execute code |

`code_write` never executes student code. Running arbitrary code on the server is
a risk the MVP does not assume.

## 6. Mandatory tests (target)

1. One correct answer with high confidence → `practicing`, not `mastered`.
2. Two correct answers in the same format → `practicing`.
3. Two correct answers in distinct formats, no hints, high confidence →
   `mastered`.
4. Two correct answers with one hint → `practicing`.
5. Two correct answers with low confidence → `practicing`.
6. A low-confidence correct answer followed by a high-confidence one →
   `mastered`.
7. An unresolved misconception blocks mastery even with two correct answers.
8. A later correct answer resolves the misconception → `mastered`.
9. A failure after mastery → `shaky`.
10. Two failures → `shaky`.
11. `shaky` plus the rule met → `mastered`.

## 7. What the rule does not do

- It does not measure deep understanding; it measures accumulated evidence under
  explicit conditions.
- It does not include spaced repetition (P1: re-check).
- It does not penalise time. A slow student is not worse.

## 8. Persistence

`src/db/repos/mastery.repo.ts` maps a database row to `MasteryState` and back:

- `toDomainMastery(row)` converts `last_evidence_at` to an ISO string.
- `saveMastery(sessionId, state)` upserts on `(session_id, concept_id)`.
- The `mastery` table stores `last_hints_used` so the five-condition rule can be
  reconstructed from the database.
- `POST /api/path` reads the mastery rows and skips concepts with status
  `mastered` or `seen` when deriving the path.

The unit and attempt endpoints that call `applyAttempt` are T11. Until they
exist, the API persists mastery rows only through the path query and the
diagnostic profile.

## References

- `docs/adr/10-declared-confidence.md`
- `docs/adr/11-mastered-rule.md`
- `docs/arquitectura/04-prerequisite-thread.md`
- `docs/adr/17-api-contract.md`
