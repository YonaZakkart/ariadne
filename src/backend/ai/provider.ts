import { google } from "@ai-sdk/google";
import { createGroq, groq } from "@ai-sdk/groq";
import {
  APICallError,
  generateObject,
  NoObjectGeneratedError,
  streamText,
  TypeValidationError,
} from "ai";
import type { ZodType } from "zod";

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

export function getModel(provider: ProviderName, groqApiKey?: string) {
  if (provider === "gemini") return google(MODELS.gemini);
  return groqApiKey
    ? createGroq({ apiKey: groqApiKey })(MODELS.groq)
    : groq(MODELS.groq);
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

export interface AttemptContext {
  attempt: number;
  previousError?: unknown;
}

/**
 * True when the provider chain should move to the next provider: quota,
 * availability, auth or transport errors. A schema error is not retryable on
 * another provider; it gets one corrected retry on the same provider.
 */
export function isRetryable(error: unknown): boolean {
  return classifyError(error) === "next-provider";
}

function describeError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message.replace(/\s+/g, " ").slice(0, 200);
}

/**
 * Runs `attempt` against each provider in order.
 *
 * A `retry-same` failure gets exactly one retry on the same provider, with the
 * first error in the context so the caller can correct the prompt; a
 * `next-provider` failure moves on immediately.
 */
export async function withFallback<T>(
  attempt: (provider: ProviderName, context: AttemptContext) => Promise<T>,
  personalKey = false,
): Promise<FallbackResult<T>> {
  let attempts = 0;

  for (const provider of personalKey ? ["groq" as const] : PROVIDER_CHAIN) {
    let previousError: unknown;

    for (let sameProviderTry = 0; sameProviderTry < 2; sameProviderTry += 1) {
      attempts += 1;

      try {
        return {
          ok: true,
          value: await attempt(provider, { attempt: attempts, previousError }),
          provider,
          attempts,
        };
      } catch (error) {
        const kind = classifyError(error);
        console.warn(`[ai] ${provider} attempt ${attempts} failed (${kind})`);

        if (kind === "retry-same" && sameProviderTry === 0) {
          previousError = error;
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

export interface GenerateStructuredOptions<T> {
  groqApiKey?: string;
  schema: ZodType<T>;
  system: string;
  prompt: string;
  maxOutputTokens?: number;
  temperature?: number;
  timeoutMs?: number;
}

/**
 * Generates a validated object with the provider chain. A schema or validation
 * error retries once on the same provider with the validation error appended to
 * the prompt; quota, auth and transport errors move to the next provider.
 */
export async function generateStructured<T>(
  options: GenerateStructuredOptions<T>,
): Promise<FallbackResult<T>> {
  return withFallback(async (provider, context) => {
    const correction = context.previousError
      ? `\n\nPrevious validation error: ${describeError(context.previousError)}. Return only JSON that matches the schema.`
      : "";

    const result = await generateObject({
      model: getModel(provider, options.groqApiKey),
      schema: options.schema,
      system: options.system,
      prompt: `${options.prompt}${correction}`,
      maxOutputTokens: options.maxOutputTokens ?? 900,
      temperature: options.temperature ?? 0.2,
      maxRetries: 0,
      abortSignal: AbortSignal.timeout(options.timeoutMs ?? 20_000),
    });

    // A syntactically valid JSON string can still contain a cut-off answer.
    if (result.finishReason === "length") {
      throw new Error("Structured response exceeded its output budget");
    }
    return result.object;
  }, Boolean(options.groqApiKey));
}

export interface LessonStream {
  textStream: AsyncIterable<string>;
  provider: ProviderName;
}

export interface StreamLessonOptions {
  groqApiKey?: string;
  system: string;
  prompt: string;
  maxOutputTokens?: number;
  temperature?: number;
  timeoutMs?: number;
}

/**
 * Creates a lesson stream with the provider chain.
 *
 * `streamText` never throws: provider errors travel inside the stream and are
 * reported through `onError`. The attempt therefore waits for the first
 * non-empty text chunk, so a dead key or quota error moves to the next
 * provider. A failure after the first chunk ends the stream early; the
 * endpoint decides what to append.
 */
export async function streamLesson(
  options: StreamLessonOptions,
): Promise<FallbackResult<LessonStream>> {
  return withFallback(async (provider) => {
    let streamError: unknown;
    const result = streamText({
      model: getModel(provider, options.groqApiKey),
      system: options.system,
      prompt: options.prompt,
      maxOutputTokens: options.maxOutputTokens ?? 700,
      temperature: options.temperature ?? 0.3,
      // The provider chain handles quota errors; SDK backoff would delay the
      // first word past the 2 s target.
      maxRetries: 0,
      abortSignal: AbortSignal.timeout(options.timeoutMs ?? 30_000),
      onError({ error }) {
        streamError = error;
      },
      onAbort() {
        streamError = new Error("Lesson stream aborted");
      },
    });

    const iterator = result.textStream[Symbol.asyncIterator]();
    let first = await iterator.next();
    while (!first.done && first.value.length === 0) {
      first = await iterator.next();
    }
    if (first.done) {
      throw streamError ?? new Error(`${provider} returned an empty lesson`);
    }

    const head = first.value;
    async function* textStream() {
      yield head;
      for (;;) {
        const next = await iterator.next();
        if (next.done) break;
        yield next.value;
      }
      if (streamError) {
        console.error(`[ai] ${provider} lesson stream ended early`);
        throw new Error("Lesson stream interrupted");
      }
    }

    return { textStream: textStream(), provider };
  }, Boolean(options.groqApiKey));
}
