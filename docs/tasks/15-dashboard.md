# Task 15 — Dashboard and next step

**Status**: Pending (the `/progreso` overview exists; the Mentor next-step card
and the API integration remain)
**Version**: 1.0.0
**Milestone**: R03
**Suggested owner**: Carlos, Aristides or Evelin
**Branch**: `hito-3/dashboard`
**Depends on**: T14

## Objective

A view that answers at a glance: what I have mastered, what I am practising and
what the next step is, with the reason.

## Scope

- [ ] Summary: mastered, practising and pending concepts.
- [ ] Next-step card with the Mentor message and a link to the unit.
- [ ] Compact path list with a state per concept.
- [ ] Empty state for a session without a diagnostic, with a CTA to start.
- [ ] Access to the full map.
- [ ] All text through the copy layer, in Spanish and English.

## Out of scope

- Charts and analytics.
- Historical metrics.

## Acceptance criteria

- [ ] The next step matches what `/api/attempt` returned in the last attempt.
- [ ] The empty state does not look like an error.
- [ ] It looks correct at 360 px and on desktop.
- [ ] Keyboard navigable.

## Verification

- New session → empty state.
- Session with two completed units → correct summary.

## References

- `docs/arquitectura/03-mastery-domain.md`
- `docs/arquitectura/04-prerequisite-thread.md`
