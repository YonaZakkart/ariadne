# Task 09 — Base components and shell

**Status**: Pending (the shell from T05 exists; the full component set remains)
**Version**: 1.0.0
**Milestone**: R01
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-1/componentes-base`
**Depends on**: T05

## Objective

A small, accessible component set and a shell that every screen can reuse.

## Scope

- [ ] `Button`, `Badge`, `Card`, `Input`, `Select`, `Tabs`, `Dialog`, `Toast`.
- [ ] Loading, empty, error and interactive states for every data component.
- [ ] `AppShell` with sidebar, mobile navigation, skip link and focus bar.
- [ ] Accessibility panel (theme, reading mode, plain language, voice, language).
- [ ] `CodeBlock`, `RichText` and the five map state icons.
- [ ] Component tests for the critical states.
- [ ] Story or visual examples for each component.

## Out of scope

- Product screens (T12, T13).
- Domain logic.

## Acceptance criteria

- [ ] Every interactive component is keyboard operable.
- [ ] Every component has hover, focus-visible, active and disabled states.
- [ ] No component uses a literal colour.
- [ ] The shell works at 360 px and 1440 px.
- [ ] The skip link and focus bar are present on every screen.

## Verification

- Component tests.
- Manual keyboard pass.
- Visual review at 360 px and 1440 px.

## References

- `docs/adr/15-visual-identity-accessibility.md`
- `docs/arquitectura/07-accessibility-i18n.md`
