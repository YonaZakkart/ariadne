# Task 09 — Base components and shell

**Status**: Completed (Select, Tabs and component tests deferred)
**Version**: 1.0.0
**Milestone**: R01
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-1/componentes-base`
**Depends on**: T05

## Objective

A small, accessible component set and a shell that every screen can reuse.

## Scope

- [x] `Button`, `Badge`, `Card`, `Input`, `RadioGroup`, `Progress`, `Dialog`, `Toast`, `Skeleton`.
- [ ] `Select` and `Tabs`: deferred; the current flow does not use them yet.
- [x] Loading, empty, error and interactive states for every data component.
- [x] `AppShell` with sidebar, mobile navigation, skip link and focus bar.
- [x] Accessibility panel (theme, reading mode, plain language, voice, language).
- [x] `CodeBlock`, `RichText` and the five map state icons.
- [ ] Component tests for the critical states: deferred; manual keyboard and visual review used instead.
- [x] Visual examples for each component in `/dev/components`.

## Out of scope

- Product screens (T12, T13).
- Domain logic.

## Acceptance criteria

- [x] Every interactive component is keyboard operable.
- [x] Every component has hover, focus-visible, active and disabled states.
- [x] No component uses a literal colour.
- [x] The shell works at 360 px and 1440 px.
- [x] The skip link and focus bar are present on every screen.

## Verification

- Manual keyboard pass.
- Visual review at 360 px and 1440 px.
- ES→EN switch on `/dev/components` without reload.

Merged in PR #29 (`1b2737d`). Review fixes: token scales, scrim token, Lucide icons, Sonner theme and localized session errors.

## References

- `docs/adr/15-visual-identity-accessibility.md`
- `docs/arquitectura/07-accessibility-i18n.md`
