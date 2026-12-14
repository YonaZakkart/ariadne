# 996 — A malformed `sid` cookie returned 503 instead of 401

**Type**: error
**State**: Resolved
**Date**: 2026-12-13
**Version**: 1.0.0
**Area**: API
**Detected in**: `src/lib/session.ts`

## Symptoms

Any non-UUID `sid` cookie (tampered, truncated or left over from another app)
made `/api/goal`, `/api/diagnostic` and `/api/path` answer
`DATABASE_UNAVAILABLE` (503).

## Root cause

`parseSessionId()` returned any non-empty value. Postgres rejected it with
`invalid input syntax for type uuid`, and the generic `catch` mapped that to a
store outage. The error was also swallowed without a server log.

## Fix

`parseSessionId()` only accepts UUIDs, so the routes answer
`SESSION_REQUIRED` (401). Store failures are now logged with
`console.error` before the 503 is returned.

## Verification

`src/lib/session.test.ts` rejects non-UUID and badly encoded values.
