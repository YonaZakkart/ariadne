# Task 16 — Accessibility and internationalisation

**Status**: Completed
**Version**: 1.0.0
**Milestone**: R03
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-0/identidad-visual` (shared with T05)
**Depends on**: T12, T13, T14, T15

## Objective

Make the second track real and demonstrable: reading mode, plain language,
read-aloud, hot language switching and keyboard navigation across the flow.

## Scope

- [x] Full reading mode: typography, letter spacing, line height, measure,
  alignment and cream background.
- [x] Plain language: changes the prompt instruction and simplifies the UI copy.
- [x] Read aloud with `speechSynthesis`: play, pause and stop; stops on page
  change.
- [x] Accessibility panel: theme, language, reading mode, plain language, voice
  and "delete my data".
- [x] Hot ES/EN switching across the interface and the diagnostic bank, without
  losing state.
- [x] Skip link, visible focus and `aria-live` feedback.
- [x] AA contrast verification for every token in dark, light and reading themes.
- [x] `prefers-reduced-motion` respected across the app.

## Out of scope

- A custom synthesised voice.
- Automatic translation of free content.

## Acceptance criteria

- [x] Reading mode does not break any layout at 360 px or on desktop.
- [x] Language switching preserves the current unit state.
- [x] The full flow is keyboard operable.
- [x] Read aloud uses `es-ES` and `en-US` voices when available.
- [x] "Delete my data" returns to the start and clears the session.
- [x] The checklist in `docs/arquitectura/07-accessibility-i18n.md` is complete
  except for the English lesson bodies, which are a known content gap.

## Verification

- Full keyboard walkthrough.
- Each accessibility mode enabled in turn.
- Contrast check in the three themes.
- 390 px and 1440 px screenshots.

## Notes

- On Linux there may be no voices installed (P-11). The control remains, but it
  may be silent in the recording environment.
- Reading mode does not alter code blocks.
- The lesson bodies are still Spanish-only; the interface and diagnostic bank
  switch language.

## References

- `docs/arquitectura/07-accessibility-i18n.md`
- `docs/adr/15-visual-identity-accessibility.md`
