# 011 — Cached copy exercise allows an unrelated misconception label

**Status:** Open

## Symptom and reproduction

In `src/shared/content/lessons-cache.json`, inspect exercise B-6 in either
locale: it asks about shallow versus deep copying and allows only m08.
In `src/shared/content/misconceptions.json`, m08 means that `*args` arrives
as a list rather than a tuple. It does not describe copying errors.

## Cause and impact

The cached exercise's allowed labels do not match its topic. The production
Critic must use null for copying misconceptions absent from the taxonomy;
assigning m08 would trace the wrong prerequisite thread.

## Workaround and resolution

T18 proposals preserve the exercise and expect null for unlabelled copying
errors. Correct the cache's exercise/allowed-label alignment in a separate
content change, review both locales and affected cached-unit tests, then
reapprove any evaluation baseline whose exercise changed before measuring it.
Do not repurpose m08 or adjust expected labels to improve an evaluation score.

## Verification

Confirmed by reading both cached locales and taxonomy. No content fix applied.
See `docs/tasks/18-critic-evaluation-regression.md` and
`src/shared/content/eval/REVIEW.md`.
