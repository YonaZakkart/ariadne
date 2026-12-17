# ADR 21 — Contextual Yoro and code-intent review

**Date**: 2026-12-17
**Status**: Accepted
**Context**: The user approved connecting the existing Yoro panel, constraining its topic, and prioritizing AI review of code-correction exercises. Output equivalence alone lets a literal pass a task about assignment or addition. The earlier MVP rule excluding side chat is superseded only for this contextual assistant.

## Decision

- Add a lesson-scoped Yoro assistant, not an unrestricted chatbot. It can explain Python at any level, relate advanced questions to the current lesson, compare languages with Python, greet users and describe Ariadne and its team.
- Keep identity, team, navigation, refusal and outage copy curated in `src/shared/content/yoro-copy.ts`. Models cannot author product facts. Explicit abuse requests are rejected before model invocation. Classification and educational answers use structured output; off-topic text is replaced by the fixed refusal on the server.
- Load context from `progression` and `lesson-pages` on the server using lesson/page IDs. Never map new lesson IDs to the unrelated legacy advanced concept graph by numeric coincidence. No legacy mastery/path changes are made by chatting or reviewing code.
- Review code correction against its educational task, not reference string equality or stdout alone. Successful browser execution is necessary, and an AI verdict checks intent. On AI failure use curated feedback and a conservative AST task check. Multiple choice, output prediction and diagnostic symbolic blanks retain deterministic grading.
- Reuse anonymous cookie sessions, shared atomic session/day budgets and request-scoped personal Groq keys. One logical chat/review spends one existing quota reservation; provider fallback does not reserve again. No new providers, tables or migrations.
- Never execute submitted Python on the server. Run the two enabled lessons' restricted Python syntax in an opaque-origin sandboxed iframe's worker, behind CSP and a closed AST policy; bound source, AST nodes, values, output, loading and execution time. No imports, attributes, indirect calls, functions, loops, file/system/network APIs or introspection are supported in this beginner editor. Expanding executable syntax requires a security review.

## Alternatives considered

- Keep a local-only panel: does not meet the approved tutoring goal.
- Judge code by stdout: accepts shortcuts that omit the skill being assessed.
- Use AI as a code-safety filter: probabilistic and cannot enforce execution capabilities.
- Execute arbitrary Python on the application server: exposes server credentials and resources.
- Restrict only the same-origin worker: Pyodide's JavaScript bridge can access app-origin APIs.

## Consequences

Transcript stays in component memory (latest 20 messages); only six bounded excerpts accompany a request. Code and questions are sent to the configured model providers but are not saved in Neon or logged. Local profiles/photos are not included. Model output renders as escaped plain text. The assistant may still misclassify adversarial natural language: prompts and topic classification are not authorization or execution boundaries. Browser isolation and syntax capabilities are enforced separately from AI.

The editor supports the enabled beginner lessons, not arbitrary Python programs. Resource limits reduce abuse; this is not an OS-level sandbox with a hard memory quota. Progress continues to use the existing local grading/storage contract; it is not a tamper-proof certification system.

## References

- [Yoro API contract](../arquitectura/11-yoro-api.md)
- [Pyodide JavaScript bridge](https://pyodide.org/en/stable/usage/quickstart.html#accessing-javascript-scope-from-python)
- [Pyodide workers](https://pyodide.org/en/stable/usage/webworker.html)
- ADR 17–20: existing contracts and recovery.
