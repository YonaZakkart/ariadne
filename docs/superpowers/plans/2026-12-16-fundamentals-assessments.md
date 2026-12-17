# Fundamentals assessment adjustment

**Goal:** Make Fundamentals questions approachable for someone learning Python from zero.

**Scope:** The shared unit-1 diagnostic bank and extra checks for lessons 1.1/1.2. Both flows use the same content. Keep stable IDs and the existing confidence/pass rules. Do not edit frontend components or the approved Critic evaluation reference.

- [x] Read both callers and identify premature introspection, conversion, exception handling and implicit-return questions.
- [x] Add failing regression checks for initial-lesson scope and absence of exception handling/introspection in Fundamentals.
- [x] Rewrite unit-1 prompts, examples and explanations in Spanish and English with concrete values and gradual progression. Update supplemental questions using the same topics.
- [x] Verify all 20 output answers with Python and all ten filled correction snippets with its syntax parser. Confirm stable identifiers and unchanged units 2–4.
- [x] Run tests, types, lint and build; review content, commit and open a separate PR to main without coauthorship.

**Coordination:** Frontend lesson prose currently introduces the object model early. Leave component edits to the concurrent frontend workstream and record that remaining content alignment.

**Scope ruling:** In the absence of a narrower answer to the scope question, apply the requested adjustment to both diagnostic and lesson checks because they share the unit-1 bank. Retain the 70% pass threshold and confidence calibration; lower the content's entry difficulty.

Verification: 250 tests passed on this branch based on main (the separate T18
branch adds its own ten evaluation tests). Typecheck and Turbopack build passed;
lint retains only four existing CSS warnings. Independent review found no
blocking issues. Guards cover code constructs; bilingual wording also received
manual review. No browser interaction/layout checks were performed for this
content-only change.
