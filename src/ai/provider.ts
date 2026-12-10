import { google } from "@ai-sdk/google";
import { groq } from "@ai-sdk/groq";
import { APICallError, NoObjectGeneratedError, TypeValidationError } from "ai";

/**
 * Provider chain: Groq first, Google AI Studio as the fallback.
 *
 * Model IDs are environment-overridable so a quota or availability change is a
 * config change, not a code change. Defaults come from the measurements in
 * `scripts/smoke-ai.ts` (2026-12-10): `qwen3.8-27b` answered structured output
 * in 487 ms using 24 tokens, against 1294 ms and 131 tokens for `gpt-oss-120b`.
 */

export type ProviderName = "groq" | "gemini";

export const PROVIDER_CHAIN: readonly ProviderName[] = [
  "groq",
  "gemini",
] as const;

export const MODELS: Record<ProviderName, string> = {
  groq: process.env.GROQ_MODEL ?? "qwen/qwen3.8-27b",
  gemini: process.env.GEMINI_MODEL ?? "gemini-flash-lite-latest",
};

export function getModel(provider: ProviderName) {
  return provider === "groq" ? groq(MODELS.groq) : google(MODELS.gemini);
}

/**
 * How a failed call should be handled.
 *
 * - `retry-same`: the request was rejected or the model produced invalid JSON.
 *   Retrying the same provider with a corrected prompt can help; switching
 *   providers would not.
 * - `next-provider`: quota, availability, auth or transport problem. The other
 *   provider has a different key and a different model, so it may well succeed.
 * - `fatal`: nothing else to try.
 */
export type FailureKind = "retry-same" | "next-provider" | "fatal";

export function classifyError(error: unknown): FailureKind {
  if (
    NoObjectGeneratedError.isInstance(error) ||
    TypeValidationError.isInstance(error)
  ) {
    return "retry-same";
  }

  if (APICallError.isInstance(error)) {
    const status = error.statusCode;

    if (status === 400 || status === 422) {
      return "retry-same";
    }

    // 401/403 mean this provider's key is unusable, not that the request is
    // wrong: the other provider still deserves a turn.
    if (status === 401 || status === 403 || status === 404 || status === 429) {
      return "next-provider";
    }

    if (typeof status === "number" && status >= 500) {
      return "next-provider";
    }

    return "next-provider";
  }

  // Network errors, timeouts, aborts.
  return "next-provider";
}

export type FallbackResult<T> =
  | { ok: true; value: T; provider: ProviderName; attempts: number }
  | { ok: false; error: unknown; attempts: number };

/**
 * Runs `attempt` against each provider in order.
 *
 * A `retry-same` failure gets exactly one retry on the same provider (the
 * caller can use the first error to correct the prompt); a `next-provider`
 * failure moves on immediately.
 */
export async function withFallback<T>(
  attempt: (provider: ProviderName) => Promise<T>,
): Promise<FallbackResult<T>> {
  let attempts = 0;

  for (const provider of PROVIDER_CHAIN) {
    for (let sameProviderTry = 0; sameProviderTry < 2; sameProviderTry += 1) {
      attempts += 1;

      try {
        return { ok: true, value: await attempt(provider), provider, attempts };
      } catch (error) {
        const kind = classifyError(error);

        if (kind === "retry-same" && sameProviderTry === 0) {
          continue;
        }

        break;
      }
    }
  }

  return {
    ok: false,
    error: new Error(`All providers failed after ${attempts} attempt(s)`),
    attempts,
  };
}
