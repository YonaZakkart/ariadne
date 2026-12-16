import { APICallError, NoObjectGeneratedError, TypeValidationError } from "ai";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  classifyError,
  isRetryable,
  MODELS,
  PROVIDER_CHAIN,
  withFallback,
} from "./provider";

function apiError(statusCode: number) {
  return new APICallError({
    message: `status ${statusCode}`,
    url: "https://example.test",
    requestBodyValues: {},
    statusCode,
    isRetryable: statusCode === 429 || statusCode >= 500,
  });
}

describe("classifyError", () => {
  it("treats an invalid request as retry-same", () => {
    expect(classifyError(apiError(400))).toBe("retry-same");
    expect(classifyError(apiError(422))).toBe("retry-same");
  });

  it("treats quota, auth and availability as next-provider", () => {
    expect(classifyError(apiError(429))).toBe("next-provider");
    expect(classifyError(apiError(401))).toBe("next-provider");
    expect(classifyError(apiError(403))).toBe("next-provider");
    expect(classifyError(apiError(404))).toBe("next-provider");
    expect(classifyError(apiError(500))).toBe("next-provider");
    expect(classifyError(apiError(503))).toBe("next-provider");
  });

  it("treats invalid structured output as retry-same", () => {
    const error = new NoObjectGeneratedError({
      message: "no object",
      response: {} as never,
      usage: {} as never,
      finishReason: "stop",
    });
    expect(classifyError(error)).toBe("retry-same");
  });

  it("treats a schema mismatch as retry-same", () => {
    const error = new TypeValidationError({
      value: {},
      cause: new Error("bad"),
    });
    expect(classifyError(error)).toBe("retry-same");
  });

  it("treats unknown failures as next-provider", () => {
    expect(classifyError(new Error("socket hang up"))).toBe("next-provider");
  });
});

describe("isRetryable", () => {
  it("moves to the next provider on quota, availability and transport errors", () => {
    expect(isRetryable(apiError(429))).toBe(true);
    expect(isRetryable(apiError(500))).toBe(true);
    expect(isRetryable(new Error("socket hang up"))).toBe(true);
  });

  it("keeps a schema or invalid-request error on the same provider", () => {
    expect(isRetryable(apiError(400))).toBe(false);
    expect(
      isRetryable(
        new TypeValidationError({ value: {}, cause: new Error("bad") }),
      ),
    ).toBe(false);
  });
});

describe("withFallback", () => {
  afterEach(() => vi.restoreAllMocks());

  it("does not log provider messages, answers, URLs or request bodies", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    await withFallback(async () => {
      throw new APICallError({
        message: "private-answer secret-key session-id",
        url: "https://secret-key.test",
        requestBodyValues: { answer: "private-answer" },
        statusCode: 401,
      });
    });
    expect(warn).toHaveBeenCalled();
    expect(JSON.stringify(warn.mock.calls)).not.toMatch(
      /private-answer|secret-key|session-id/,
    );
  });
  it("returns the first successful provider", async () => {
    const attempt = vi.fn().mockResolvedValue("ok");

    const result = await withFallback(attempt);

    expect(result).toMatchObject({
      ok: true,
      value: "ok",
      provider: "groq",
      attempts: 1,
    });
    expect(attempt).toHaveBeenCalledTimes(1);
  });

  it("retries the same provider once on an invalid request, then falls back", async () => {
    const attempt = vi
      .fn()
      .mockRejectedValueOnce(apiError(400))
      .mockRejectedValueOnce(apiError(400))
      .mockResolvedValueOnce("from gemini");

    const result = await withFallback(attempt);

    expect(result).toMatchObject({ ok: true, provider: "gemini", attempts: 3 });
    expect(attempt.mock.calls.map(([provider]) => provider)).toEqual([
      "groq",
      "groq",
      "gemini",
    ]);
  });

  it("passes the previous error to the retry on the same provider", async () => {
    const firstError = apiError(400);
    const attempt = vi
      .fn()
      .mockRejectedValueOnce(firstError)
      .mockResolvedValueOnce("ok");

    await withFallback(attempt);

    const secondCall = attempt.mock.calls[1];
    expect(secondCall?.[1]).toMatchObject({
      attempt: 2,
      previousError: firstError,
    });
  });

  it("moves to the next provider immediately on a 429", async () => {
    const attempt = vi
      .fn()
      .mockRejectedValueOnce(apiError(429))
      .mockResolvedValueOnce("from gemini");

    const result = await withFallback(attempt);

    expect(result).toMatchObject({ ok: true, provider: "gemini", attempts: 2 });
    expect(attempt).toHaveBeenCalledTimes(2);
  });

  it("fails when every provider fails", async () => {
    const attempt = vi.fn().mockRejectedValue(apiError(429));

    const result = await withFallback(attempt);

    expect(result.ok).toBe(false);
    expect(result.attempts).toBe(PROVIDER_CHAIN.length);
  });
});

describe("model configuration", () => {
  it("defaults to the measured model for each provider", () => {
    expect(MODELS.groq).toBe(process.env.GROQ_MODEL ?? "qwen/qwen3.8-27b");
    expect(MODELS.gemini).toBe(
      process.env.GEMINI_MODEL ?? "gemini-flash-lite-latest",
    );
  });
});
