# Task 12 — Goal, diagnostic and path screens

**Status**: Pending (the landing, diagnostic and report screens exist; the path
screen and the API integration remain)
**Version**: 1.0.0
**Milestone**: R02
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-2/pantallas-flujo`
**Depends on**: T08, T09

## Objective

The first third of the journey, navigable and with loading, error and empty
states. Build it against mocks and test it against the real backend at the end.

## Scope

- [ ] `/` — goal entry with suggested examples, language selector and CTA.
- [ ] `/diagnostico` — one item at a time, progress bar, no answer revealed until
  the end.
- [ ] `/diagnostico/informe` — metrics, Mentor message and recommended lessons.
- [ ] `/ruta` — module list, accept, skip and Mentor justification.
- [ ] `src/lib/api.ts` with `NEXT_PUBLIC_USE_MOCKS=1` during development.
- [ ] Loading, recoverable error and empty states.
- [ ] Progress persisted in `localStorage` as a fallback.
- [ ] All text through the copy layer, in Spanish and English.

## Out of scope

- Unit screen (T13).
- Map (T14).
- Reordering modules (P2).

## Acceptance criteria

- [ ] The goal → diagnostic → path journey works with mocks and the real backend.
- [ ] Reloading on `/diagnostico` preserves progress.
- [ ] Offline shows a recoverable error state and does not break.
- [ ] Keyboard-only navigation works.
- [ ] The three states look correct at 360 px.

## Verification

- Manual flow with mocks.
- Manual flow with the real backend.
- Keyboard pass.

## References

- `docs/arquitectura/00-overview.md`
- `docs/arquitectura/07-accessibility-i18n.md`
