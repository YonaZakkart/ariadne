# 996 — API store failures were swallowed without a server log

**Type**: trap
**State**: Resolved
**Date**: 2026-12-13
**Version**: 1.0.0
**Area**: API
**Detected in**: `src/app/api/*/route.ts`

## Symptoms

When Neon failed, the routes answered `DATABASE_UNAVAILABLE` (503) but nothing
reached the server log, so the cause was invisible in Vercel.

## Root cause

Every route used `catch { return databaseUnavailable(); }`, discarding the
error.

## Fix

`databaseUnavailable(cause)` logs the error with `console.error` before
returning the 503, and the routes pass the caught error.

## Correction

The first version of this entry claimed that a non-UUID `sid` cookie produced a
503. That was wrong: `findSession()` already rejected non-UUID values and the
routes answered `401 SESSION_REQUIRED`. The extra UUID check in
`parseSessionId()` is defensive only.

## Verification

`pnpm test` and a manual 503 path with an invalid `DATABASE_URL`.
