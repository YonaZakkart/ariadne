# 994 — Reading mode makes display headings too large

**Type**: trap
**State**: Resolved
**Date**: 2026-12-13
**Version**: 1.0.0
**Area**: UI
**Detected in**: `src/app/globals.css`, reading-mode screenshot at 1440 px

## Symptoms

With reading mode enabled, the landing hero uses Atkinson Hyperlegible at the
display size (up to 5.5rem). The headline wraps into five lines, dominates the
viewport and looks like a poster instead of readable prose.

## Reproduction

1. Enable reading mode.
2. Open `/` at 1440 px.
3. The hero headline is much larger and wider than in the dark or light theme.

## Impact

Medium: the layout still works, but the reading mode defeats its own purpose and
looks unpolished.

## Root cause

Reading mode remaps `--font-display` to Atkinson Hyperlegible. Atkinson is wider
than Cormorant Garamond, so the same font size produces much longer lines. The
hero also uses an arbitrary `clamp(2.75rem, 8vw, 5.5rem)` size that ignores the
theme.

## Fix

Cap display headings inside `.reading-mode`:

```css
.reading-mode :where(h1) {
  font-size: clamp(2rem, 4.5vw, 2.75rem);
}
.reading-mode :where(h2) {
  font-size: clamp(1.375rem, 3vw, 1.75rem);
}
.reading-mode :where(h3) {
  font-size: clamp(1.125rem, 2.4vw, 1.375rem);
}
```

The unlayered rule overrides the utility class and keeps the hierarchy readable.

## Verification

Enable reading mode at 1440 px and 390 px: the hero is two or three lines, the
layout does not overflow and the body measure stays at 68ch.

## Prevention

- When changing the font family per theme, re-check display sizes.
- Prefer `clamp()` with a theme-aware maximum for hero text.

## References

- `src/app/globals.css`
- `docs/arquitectura/07-accessibility-i18n.md`
