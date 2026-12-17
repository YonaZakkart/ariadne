# Lesson view preview

**Base:** `chore/design-rework` at `98f98aa`.
**Branch:** `hito-4/leccion-preview`.
**Delivery:** Initially a Vercel-only preview; the user approved opening and
merging the pull request after reviewing the lesson design.

## Design contract

The supplied screen references establish dark indigo surfaces, serif display
headings, sans-serif body copy, gold accents, rounded cards and generous spacing.
Retain the existing background and tokens. UI/UX Pro Max's system search returned
a generic marketing pattern, so its palette/layout was not adopted; the specific
keyboard/focus guidance and the supplied application references govern this view.

The lesson view and the current-lesson card in the legacy progress view change. Reuse the branch's shared frame/sidebar and keep
landing, map, diagnostic and home screens untouched. The lesson has a local mobile
layout with a compact back/settings row; desktop uses the existing sidebar.
No shared navigation redesign or global CSS edits are included.

## Reading flow

- Definition, simple example with output, then an explained example.
- Reveal one page at a time; allow revisiting reached pages and keep future
  steps disabled until reached. Focus the new page heading after navigation.
- The final button saves reading progress before opening the existing test;
  if browser storage fails, stay on the page and show a recoverable error.
- Existing ready lessons 1.1 and 1.2 have bilingual reading pages. Future lesson
  content remains gated/in preparation rather than receiving a false fallback.
- Per the user's revised rule, handled lessons and their tests may be repeated.
  Keep completion and diagnostic history; upcoming lessons stay gated.
- Links return to the map rather than the old progress entry point.

## Scope and verification

This iteration is local design and reading navigation. The Ariadne SVG button opens a wider preview chat beside the theory (stacked on
mobile); closing it restores full-width reading. The context follows the reading
page. A draft field is available, with sending disabled and an explicit notice
that AI is not connected. No model calls are added. Existing tutor integration can be
considered after the lesson design is accepted.

The progress card keeps its unit/title/description and actions, and replaces the
intro sentence and question counts with the lesson goal/outcomes. The reader
no longer has the goal sidebar or the pace reminder. Home, diagnostic, map
rendering and shared navigation remain untouched.

Tests cover chat disclosure/focus, reading steps, focus, save failure, English text, route gating,
reset on slug changes, result-to-repeat flow and retained completion. Curated
examples were executed with Python and all four outputs match the display.
Primary/body/muted text, accent CTA and code colors were checked against the
branch's dark surfaces for 4.5:1 minimum contrast. Browser-rendered responsive
inspection remains part of the Vercel preview review; no browser/DevTools tool
is available in this environment.

Independent review found no blocking issue. Its route/reset/repeat coverage gaps
were covered with integration tests. Mobile settings remain available even
though the lesson hides the desktop sidebar at small widths.

## Integration approval

The approved lesson branch integrates main at `c3cb14f` (PR #42) without
conflicts. All eight files changed by the teammate since the original base
remain byte-identical to that main revision, including Home, Sidebar and
Settings. Existing lesson-only styles remain scoped to the lesson shell.
The assistant remains a visual preview; AI integration and remaining design
decisions are separate follow-up work.
