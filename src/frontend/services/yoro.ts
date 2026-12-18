import type { ZodType } from "zod";
import { diagnosticPool } from "@/shared/content/diagnostic-exercises";
import { learningBank } from "@/shared/content/learning-bank";
import { yoroCopy } from "@/shared/content/yoro-copy";
import {
  type YoroChatRequest,
  type YoroReviewRequest,
  yoroChatResponseSchema,
  yoroReviewResponseSchema,
} from "@/shared/contracts/yoro";
import { createSession, usingMocks } from "./api/client";
import { getOwnKeyHeaders } from "./own-key";

let creating: ReturnType<typeof createSession> | undefined;
async function send<T>(
  path: string,
  input: unknown,
  schema: ZodType<T>,
  signal: AbortSignal,
): Promise<T> {
  const call = () =>
    fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getOwnKeyHeaders() },
      body: JSON.stringify(input),
      signal,
    });
  let response = await call();
  if (response.status === 401) {
    // Lazily create the existing anonymous cookie session, once across concurrent calls.
    creating ??= createSession().finally(() => {
      creating = undefined;
    });
    await creating;
    signal.throwIfAborted();
    response = await call();
  }
  if (!response.ok) throw new Error("Yoro unavailable");
  return schema.parse(await response.json());
}
export function askYoro(input: YoroChatRequest, signal: AbortSignal) {
  if (usingMocks)
    return Promise.resolve(
      yoroChatResponseSchema.parse({
        reply: yoroCopy[input.locale].unavailable,
        source: "static",
        status: "unavailable",
      }),
    );
  return send("/api/yoro/messages", input, yoroChatResponseSchema, signal);
}
export function reviewCode(input: YoroReviewRequest, signal: AbortSignal) {
  if (usingMocks)
    return Promise.resolve(
      yoroReviewResponseSchema.parse({
        correct: null,
        feedback:
          [...learningBank, ...diagnosticPool].find(
            (q) => q.id === input.questionId,
          )?.explanation[input.locale] ?? yoroCopy[input.locale].unavailable,
        source: "static",
        status: "unavailable",
      }),
    );
  return send("/api/yoro/reviews", input, yoroReviewResponseSchema, signal);
}
