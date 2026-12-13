# ADR 15 — Indigo/gold identity and accessibility foundation

**Date**: 2026-12-13
**Status**: Accepted
**Context**: The first UI pass used a near-black surface and an amber accent,
hard-coded a dark colour scheme and left the accessibility modes as stubs. The
internal identity specification already defined a deep indigo base, a warm gold
thread and a cream reading surface. The product also competes in Accessible
Education, so the modes must be real.

## Decision

Adopt a theme-aware token system and a complete accessibility panel:

- **Palette**: deep indigo surfaces (`#0e1020` base) with a single gold accent
  (`#e0b45c`). The five map states keep their own text-safe colour and container
  pair.
- **Themes**: dark (default), light and system. `[data-theme]` remaps the same
  semantic variables; components never use literal colours.
- **Reading mode**: `.reading-mode` remaps the palette to cream paper, switches
  the UI face to Atkinson Hyperlegible, caps prose at 68ch and keeps code in
  JetBrains Mono. It applies to the whole document, not only to lessons.
- **Typography**: Inter for UI, Cormorant Garamond for display headings,
  Atkinson Hyperlegible for reading mode, JetBrains Mono for code. Base body text
  is 16px.
- **Brand**: an "A" crossed by a thread that escapes the maze, with the name
  Ariadne and the PySistemas credit in the top-left.
- **Navigation**: a desktop sidebar (Home, Diagnostic, Map, Progress,
  Accessibility) and a mobile top bar plus bottom tab bar. Language, theme and
  accessibility are available from every screen.
- **Accessibility panel**: theme, reading mode, plain language, read-aloud and
  language, stored in `localStorage` and applied before the first paint.

## Rationale

- The indigo/gold direction matches the product metaphor and the approved
  identity document.
- Semantic tokens make light mode and reading mode possible without duplicating
  component styles.
- A global reading mode is more useful than a lesson-only toggle and is
  testable.
- The panel makes the accessibility track demonstrable in one place.
- The editorial display serif avoids the generic all-Inter SaaS look.

## Alternatives Considered

- **Keep the near-black/amber palette**: easier, but inconsistent with the
  documented identity.
- **Only a dark theme**: cheaper, but fails the accessibility claim.
- **A separate settings page**: discoverable, but a dialog is available from
  every screen without leaving the current lesson.
- **A lesson-only reading mode**: simpler, but inconsistent across the flow.

## Consequences

- `src/app/tokens.test.ts` checks AA contrast in dark, light and reading themes
  and rejects literal colours in components.
- `src/lib/preferences.ts` owns persistence and DOM application;
  `src/lib/ui-copy.ts` owns Spanish, English and plain-language copy.
- Reading mode caps display headings so Atkinson does not turn the hero into a
  poster.
- The content of lessons is still Spanish-only; the interface and the diagnostic
  bank switch language. This is recorded as a known gap.

## References

- `docs/arquitectura/07-accessibility-i18n.md`
- `docs/adr/02-product-name-ariadne.md`
- `docs/adr/03-tracks-ai-accessible.md`
