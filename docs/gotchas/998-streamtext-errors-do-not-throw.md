# 998 — `streamText` errors do not throw, so the stream never fell back

**Type**: trap
**State**: Resolved
**Date**: 2026-12-14
**Version**: 1.0.0
**Area**: AI
**Detected in**: `src/ai/provider.ts` (`streamLesson`)

## Symptoms

With an invalid Groq key, `streamLesson` reported success on Groq and returned
an empty stream; Gemini was never tried.

## Root cause

AI SDK 7 `streamText` starts streaming immediately and delivers provider errors
inside the stream (and to `onError`) instead of throwing. `withFallback` only
saw the synchronous call, which never fails.

## Fix

The attempt captures `onError`, waits for the first non-empty text chunk and
throws the captured error if the stream ends first. SDK retries are disabled
(`maxRetries: 0`) so a 429 moves to the next provider instead of waiting ~6 s of
backoff.

## Verification

`src/ai/stream-lesson.test.ts` mocks a rejected primary key with
`MockLanguageModelV4` and expects Gemini; with both keys invalid the endpoint
serves the cache with `200`.
