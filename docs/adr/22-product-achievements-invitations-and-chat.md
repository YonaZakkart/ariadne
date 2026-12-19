# Achievements, invitations and lesson chat continuity

**Date**: 2026-12-18
**Status**: Accepted (explicitly requested by the project owner)

## Context

The owner requested more gradual gamification, nine selectable profile titles,
a useful fourth profile statistic, invitations after completing the home
checklist, and a conversation that survives reopening the same lesson. The
existing learning route and assessment rules remain authoritative.

## Decision

- Define 22 deterministic achievements in the domain layer, from first actions
  to completing every lesson manually, more than thirty tests averaging 90%,
  and scoring above 90% in each unit final.
- Store achievement IDs and their first award timestamps alongside existing
  local learning progress. Achievements remain earned after subsequent lower
  scores or a new route. Resetting learning progress clears them. Previously
  eligible achievements are recognized on the next read and dated then.
- Link the three basic titles to introduction completion/initial diagnosis,
  three perfect tests, and two invitations. Ranked titles I–IV additionally
  require the documented achievement milestones. V requires route completion
  and a 70% passed-test average. VI requires a 90% passed-test average and every
  achievement. Previously saved title awards are retained for compatibility.
- Show the achievement count as the fourth profile card and link to `/logros`.
  The achievement view follows the map's compact rows and shows a date or lock.
- After the home checklist, offer a personalized native share or a fallback
  choice of WhatsApp, Telegram or copying the invitation. Count a completed
  native share or a selected fallback action; do not count canceling the chooser.
  Stop counting and remove the home invitation card at five actions.
- These counts measure share actions, not verified distinct recipients, sent
  messages, signups or referrals. The UI and Yoro knowledge must not claim
  otherwise. No contact list or recipient identity is collected.
- Keep one local conversation slot for the last accessible lesson. Closing the
  panel, reloading or visiting other non-lesson pages preserves it. Entering a
  different lesson replaces it; old conversations are not archived. Late replies
  from a previous lesson cannot overwrite the current slot. Existing data
  deletion clears this storage through the shared `ariadne.` prefix.
- Reuse the new banner's cyan outline for Yoro, preserve the banner composition
  while applying Home's idle animations, and derive static social previews from
  the same source. Motion respects reduced-motion preferences.
- Keep the integrated semantic light theme, replacing pure-white surfaces with
  warm paper tones and adapting status colors, action labels and title themes
  for readable contrast. The former warm light palette remains in Git at
  `0275927`; no runtime dependency on historical files is introduced.

## Alternatives Considered

- Verified referral tracking would require accounts, recipient data or a server
  referral system, beyond the requested lightweight invitations.
- Storing a conversation per lesson would contradict the requested reset when
  switching lessons and would retain more content than necessary.
- Replacing the entire theme would create unnecessary visual changes; semantic
  token adjustments preserve the existing design and the new main branch work.

## Consequences

Gamification is local, deterministic and works without AI or a database. Sharing
is intentionally easy and should not be represented as a secure referral metric.
Chat content now persists in the current browser until another lesson is opened
or local data is cleared. No public API or database schema changes are required.
