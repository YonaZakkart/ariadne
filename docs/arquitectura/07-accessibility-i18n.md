# Accessibility and internationalisation

**Last updated**: 2026-12-13
**ADR**: `15-visual-identity-accessibility.md`
**Status**: implemented in the current UI.

## 1. Why it is part of the product

Ariadne competes in **Accessible Education**. The design criteria ask the product
to work "for different kinds of learners". This is not a decorative toggle: it is
what supports the impact argument in the write-up.

## 2. Languages

- **Spanish and English** for the interface, diagnostic bank and feedback.
- Implementation: a copy layer in `src/lib/ui-copy.ts`, a locale cookie
  (`ariadne.locale`) and `localStorage`. There is no `[locale]` URL segment, so
  the language can change without reloading.
- The server reads the cookie and renders the correct `<html lang>`.
- Fallback: `es` if there is no preference.

### Current scope

| Surface | Spanish | English |
| --- | --- | --- |
| Navigation, settings, home | Yes | Yes |
| Diagnostic questions and options | Yes | Yes |
| Diagnostic report | Yes | Yes |
| Map and progress labels | Yes | Yes |
| Lesson shell and quiz feedback | Yes | Yes |
| Lesson bodies (`lessons.ts`) | Yes | **No** (known gap) |
| Curriculum titles | Yes | **No** (known gap) |

The content JSON for concepts, diagnostic items and misconceptions is bilingual;
the nine lesson bodies are Spanish-only. This is recorded as a gap, not hidden.

## 3. Themes

Three preferences: `dark` (default), `light` and `system`. The choice is stored
in `ariadne.theme` and applied by an inline script before the first paint.

| Token | Dark | Light | Reading |
| --- | --- | --- | --- |
| `--color-surface` | `#0e1020` | `#f7f5ef` | `#faf7f0` |
| `--color-surface-card` | `#171a2e` | `#ffffff` | `#fffdf8` |
| `--color-on-surface` | `#f2f0e9` | `#1b1a18` | `#1f2933` |
| `--color-on-surface-variant` | `#b9b7c6` | `#4a4741` | `#3f4a56` |
| `--color-primary` | `#e0b45c` | `#a16207` | `#8a5a12` |
| `--color-on-primary` | `#191405` | `#fff9ec` | `#fff9ec` |
| `--color-outline` | `#2a2e47` | `#ddd7ca` | `#d9d1c2` |

The five map states have a text-safe colour and a container pair in every theme.
`src/app/tokens.test.ts` checks AA contrast for text, semantic pairs, map states
and code tokens in all three themes.

## 4. Reading mode

A global toggle that applies `.reading-mode` to `<html>`:

- Cream paper background (`#faf7f0`).
- Atkinson Hyperlegible for the interface and prose.
- `line-height: 1.85`, `letter-spacing: 0.01em`, `word-spacing: 0.06em`.
- Prose capped at `68ch`, left-aligned, never justified.
- Code stays in JetBrains Mono.
- Display headings are capped so Atkinson does not turn the hero into a poster.
- Uppercase labels are normalised.

The mode does not change container widths, so it does not break the layout at
360 px or on desktop.

## 5. Plain language

A toggle that stores `ariadne.plain-language` and exposes `data-plain` on
`<html>`. `src/lib/ui-copy.ts` returns a plain variant of the interface copy:

- Shorter sentences and simpler words.
- Simpler diagnostic instructions and report explanations.
- Simpler map and progress descriptions.

The lesson bodies are not rewritten automatically; the mode simplifies the
interface, as specified for T16.

## 6. Read aloud

- Browser `speechSynthesis`, no key and no cost.
- `src/hooks/use-speech.ts` exposes `speak`, `pause`, `resume` and `stop`.
- Language: `es-ES` or `en-US`.
- The button appears when `ariadne.voice` is true.
- Available on lesson theory, quiz feedback and diagnostic questions.
- It stops when the component unmounts (route change).
- **Risk (P-11)**: a Linux machine may have no voices installed. The control is
  kept, but it may be silent in the recording environment.

## 7. Keyboard and focus

- The full flow is navigable with `Tab`, `Enter` and arrow keys.
- Focus is visible with a 2 px ring and offset; never `outline: none` without a
  replacement.
- A skip link is the first focusable element on the landing, the app shell and
  the focus bar.
- The mobile bottom navigation uses 56 px targets; icon buttons have accessible
  names.
- The accessibility panel is a native `<dialog>` with focus trapping and Escape
  to close.
- Feedback regions use `aria-live="polite"`.

## 8. Contrast and motion

- Minimum **AA** contrast (4.5:1 for normal text, 3:1 for large text and UI).
- Mastery state never depends on colour alone: each state has an icon and an
  `sr-only` label.
- `prefers-reduced-motion`: transitions and animations are reduced to 0.01 ms,
  smooth scrolling is disabled and the map animation is suppressed.

## 9. Preferences

```ts
type Preferences = {
  theme: "dark" | "light" | "system";
  readingMode: boolean;
  plainLanguage: boolean;
  voice: boolean;
  locale: "es" | "en";
};
```

Storage keys:

| Preference | Key |
| --- | --- |
| Theme | `ariadne.theme` |
| Reading mode | `ariadne.reading-mode` |
| Plain language | `ariadne.plain-language` |
| Voice | `ariadne.voice` |
| Locale | `ariadne.locale` |

`src/lib/preferences.ts` reads, writes and applies them. `PreferencesBoot` in the
root layout applies them after hydration and reacts to `prefers-color-scheme`
changes when the theme is `system`.

## 10. Accessibility checklist

- [x] Every control has an accessible name.
- [x] Focus is visible on every interactive element.
- [x] AA contrast verified in dark, light and reading themes.
- [x] The full flow is keyboard operable.
- [x] Reading mode does not break the layout at 360 px or on desktop.
- [x] `prefers-reduced-motion` is respected.
- [x] Mastery state does not depend on colour alone.
- [x] Language changes without a reload.
- [ ] Lesson bodies exist in English (known gap).
- [x] New interface text exists in Spanish and English.

## 11. Visual identity

| Token | Value | Use |
| --- | --- | --- |
| `--color-surface` | `#0e1020` | Main background |
| `--color-surface-card` | `#171a2e` | Cards and panels |
| `--color-on-surface` | `#f2f0e9` | Primary text |
| `--color-on-surface-variant` | `#b9b7c6` | Secondary text |
| `--color-primary` | `#e0b45c` | The thread and accents |
| `--color-map-locked` | `#8c8a9e` | No evidence |
| `--color-map-available` | `#7fb4e8` | Available |
| `--color-map-in-progress` | `#e0b45c` | In progress |
| `--color-map-review` | `#e0a0a0` | Suggested review |
| `--color-map-mastered` | `#7ed9a4` | Mastered |

- **Typography**: Inter for UI, Cormorant Garamond for display headings, Atkinson
  Hyperlegible for reading mode, JetBrains Mono for code.
- **Map nodes**: circles with a 2 px border; the thread is a continuous line, not
  an arrow.
- **Logo**: an "A" crossed by a line that escapes down and to the right, like a
  thread leaving the maze. It lives in `src/components/layout/brand.tsx` and
  `src/app/icon.svg`.

## References

- `docs/adr/03-tracks-ai-accessible.md`
- `docs/adr/15-visual-identity-accessibility.md`
- `docs/tasks/16-accessibility-i18n.md`
