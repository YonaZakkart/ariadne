# 993 — Tailwind preflight removes the native dialog margin

**Type**: gotcha
**State**: Resolved
**Date**: 2026-12-13
**Version**: 1.0.0
**Area**: UI
**Detected in**: `src/components/layout/accessibility-menu.tsx`

## Symptoms

A native `<dialog>` opened with `showModal()` appears in the top-left corner
instead of the centre of the viewport.

## Reproduction

1. Render `<dialog className="w-[min(94vw,520px)] ...">`.
2. Call `dialog.showModal()`.
3. The dialog is anchored at `(0, 0)`.

## Impact

Medium: the modal is usable but looks broken and can be partially off-screen on
small viewports.

## Root cause

The browser default for a modal dialog uses `margin: auto` together with
`position: fixed` to centre it. Tailwind CSS preflight resets the margin of every
element to `0`, which also removes the dialog's automatic margin.

## Fix

Add `m-auto` to the dialog class:

```tsx
<dialog className="m-auto w-[min(94vw,520px)] ...">
```

## Verification

Open the accessibility panel on desktop and at 390 px; the dialog is centred and
leaves a margin on every side.

## Prevention

- Any native `<dialog>` styled with Tailwind needs `m-auto`.
- Do not rely on browser defaults for layout after a CSS reset.

## References

- `src/components/layout/accessibility-menu.tsx`
- `src/app/globals.css`
