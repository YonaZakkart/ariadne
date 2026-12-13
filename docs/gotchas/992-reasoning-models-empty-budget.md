# 992 — Reasoning models return empty text with a low output budget

**Type**: trap
**State**: Resolved
**Date**: 2026-12-10
**Version**: 1.0.0
**Area**: AI
**Detected in**: `scripts/smoke-ai.ts`, with `openai/gpt-oss-120b` and
`openai/gpt-oss-20b`

## Symptoms

The call succeeds (`finishReason: "stop"`), consumes about 99 tokens and
`result.text` is an empty string. Streaming emits no text chunk either:
`firstTokenMs` is never assigned.

```text
✓ groq/openai/gpt-oss-120b   925 ms  99 tok  ""
✓ groq/openai/gpt-oss-20b    429 ms  99 tok  ""
✓ groq/qwen/qwen3.8-27b      289 ms  24 tok  "hola"
```

## Reproduction

```ts
await generateText({
  model: groq("openai/gpt-oss-120b"),
  prompt: "Reply only with the word: hello",
  maxOutputTokens: 20,
});
// result.text === ""
```

## Impact

High if undetected: the lesson renders empty, the student sees a blank panel and
no error explains why. In a demo this is worse than a 500: there is nothing to
show and nothing useful in the logs.

## Root cause

`gpt-oss-120b` and `gpt-oss-20b` are reasoning models. They emit hidden reasoning
tokens before the final text. If `maxOutputTokens` is lower than the reasoning
they need, they exhaust the budget thinking and never write anything. The call
"succeeds" because the model finished correctly; it simply said nothing.

## Fix

1. Generous output budgets: 300 tokens for short answers, 600 for structured
   output.
2. **Check that `result.text` is not empty** and treat it as a failure, not a
   valid answer.
3. Choose a primary model without hidden reasoning: `qwen/qwen3.8-27b` (24 tokens
   for the same answer). See ADR 14.

```ts
const text = result.text.trim();
if (text.length === 0) {
  return { ok: false, error: "empty response (budget spent reasoning?)" };
}
```

## Verification

`pnpm smoke:ai` with a 300-token budget: all five models return text, and the
script marks any empty response as a failure instead of a success.

## Prevention

- **Never** accept `text === ""` as a valid model answer.
- When changing models, run `pnpm smoke:ai` before deploying.
- If a reasoning model is adopted, multiply budgets by about 3 and measure real
  token use.

## References

- `scripts/smoke-ai.ts`
- `docs/adr/14-primary-model-qwen.md`
- `docs/arquitectura/05-ai-layer.md`
