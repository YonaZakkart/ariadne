# Task 05 — Visual identity and design tokens

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R00
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-0/identidad-visual`
**Depends on**: T01

## Objective

Give the project a face before it has a product: palette, typography, tokens and
a minimal shell, applied consistently.

## Scope

- [x] Tokens in `globals.css`: colours, radii, spacing, shadows and typography.
- [x] Palette from the identity document: deep indigo surfaces, gold thread and
  the five map states with text-safe colours and container pairs.
- [x] Fonts with `next/font`: Inter (UI), Cormorant Garamond (display),
  Atkinson Hyperlegible (reading) and JetBrains Mono (code).
- [x] `.reading-mode` with its variables, applied to the whole document.
- [x] Light theme (`[data-theme="light"]`) and system theme support.
- [x] `layout.tsx` with the shell, an inline preferences script and dynamic
  `lang`.
- [x] Provisional landing page with the Ariadne name, the tagline and the ES/EN
  selector.
- [x] Ariadne mark ("A" crossed by a thread) in the top-left and in the favicon.
- [x] Responsive navigation: desktop sidebar and mobile top bar plus bottom tabs.
- [x] Favicon, basic manifest and metadata.
- [x] AA contrast of text tokens on every theme.

## Out of scope

- The full component system (T09).
- Product logic.

## Acceptance criteria

- [x] The landing page looks correct at 360 px and 1440 px.
- [x] The name and tagline exist in Spanish and English.
- [x] The map state tokens have enough contrast on `--color-surface-card`.
- [x] No colour is written literally outside the tokens.
- [x] `pnpm test` checks dark, light and reading contrast.

## Verification

- Visual review on mobile and desktop.
- `src/app/tokens.test.ts` checks AA contrast and token discipline.
- Screenshots in the branch review.

## Notes

- Atkinson Hyperlegible is loaded with the Latin subset.
- The map state icons are defined here even though the full map is T14.
- The original implementation used a near-black/amber palette; the audit
  corrected it to the documented indigo/gold direction.

## References

- `docs/arquitectura/07-accessibility-i18n.md`
- `docs/adr/15-visual-identity-accessibility.md`
