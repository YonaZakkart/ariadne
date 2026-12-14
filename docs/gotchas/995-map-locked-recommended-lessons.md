# 995 — The map locked the lessons the diagnostic recommended

**Type**: error
**State**: Resolved
**Date**: 2026-12-13
**Version**: 1.0.0
**Area**: UI
**Detected in**: `src/content/curriculum.ts`, `/diagnostico/informe` and `/mapa` at 360 px

## Symptoms

The report told the student to study lessons such as `01.2` and `01.3`, but the
map showed the same lessons as **Locked**. The map's "Suggested review" badge
came from a static flag and ignored the diagnostic.

## Reproduction

1. Finish the diagnostic.
2. The report recommends three lessons.
3. Open `/mapa`: every lesson except `01.1` is locked.

## Root cause

`lessonState()` only knew the completed lessons and the static `review` flag in
the curriculum. The diagnostic answers live in `sessionStorage` and were never
read by the map or `/progreso`.

## Fix

`lessonState(code, completed, flagged?)` accepts the lessons a real diagnostic
recommended. When present, they replace the static flags and open as `review`
ahead of the sequential order. `useDiagnosticFlags()` in
`src/lib/diagnostic-storage.ts` feeds the map and the progress page.

## Verification

- `src/content/curriculum.test.ts` covers flagged, locked and completed states.
- Browser run at 360 px: after a full diagnostic, the three recommended lessons
  show "Suggested review" and the rest stay locked.
