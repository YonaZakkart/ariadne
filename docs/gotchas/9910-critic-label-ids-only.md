# 9910 — The Critic only saw misconception IDs

**Type**: error
**State**: Resolved
**Date**: 2026-12-14
**Version**: 1.0.0
**Area**: AI
**Detected in**: `src/ai/prompts/critic.ts`, manual attempt on concept 4

## Symptoms

An answer built on misconception `m05` ("a tuple's immutability protects the
objects it contains") was graded correct, with praise for the false claim, and
no label was returned.

## Root cause

The prompt listed allowed labels as bare IDs (`m05`), so the model could not
know what each one meant. `validateCriticVerdict` could also return
`correct: true` together with a kept label, contradicting the mastery rule.

## Fix

The route passes each allowed label's text in the active language and the
prompt says a false claim fails its criterion. A verdict that keeps an allowed
label is never correct.

## Verification

The same answer now returns `m05`, `correct: false` and `next.action: thread`
to concept 3. Covered by `prompts.test.ts` and `schemas.test.ts`. Accuracy over
the 20-case set is still pending (T18).
