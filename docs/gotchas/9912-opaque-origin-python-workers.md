# 9912 — Module workers fail to load opaque blob URLs in Chromium

**Type**: trap · **State**: Resolved · **Date**: 2026-12-17

## Symptom and reproduction

Create a sandboxed iframe with only `allow-scripts`, create a blob URL there, and start `new Worker(url, { type: "module" })`. Chromium reports a generic worker error before the first statement executes. Removing `allow-same-origin` is essential for isolating learner Python from application credentials; adding it to make the module worker work would remove that boundary.

## Fix

The sandbox creates a classic blob worker. The static worker bootstraps an async function and dynamically imports the pinned Pyodide module. No learner text is interpolated into the bootstrap. CSP, the private channel and the closed AST policy remain in effect.

## Verification

Real Chromium loaded Pyodide 314.0.8, executed assignment/arithmetic and returned `10` with `meetsTask: true`. A separate synthetic JavaScript worker confirmed origin `null`, denied app-origin fetch and denied IndexedDB. The full lesson/browser flow confirmed teardown, blocked Python imports, AI review and mobile rendering.

See [ADR 21](../adr/21-ai-contextual-yoro.md) and [the runtime contract](../arquitectura/11-yoro-api.md).
