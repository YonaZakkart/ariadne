import { APICallError, simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";
import { afterEach, describe, expect, it, vi } from "vitest";

const usage = {
  inputTokens: {
    total: 1,
    noCache: 1,
    cacheRead: undefined,
    cacheWrite: undefined,
  },
  outputTokens: { total: 2, text: 2, reasoning: undefined },
};

function streaming(words: string[]) {
  return new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({
        chunks: [
          { type: "text-start", id: "t" },
          ...words.map((delta) => ({
            type: "text-delta" as const,
            id: "t",
            delta,
          })),
          { type: "text-end", id: "t" },
          {
            type: "finish",
            finishReason: { unified: "stop", raw: undefined },
            usage,
          },
        ],
      }),
    }),
  });
}

function failing(statusCode: number) {
  return new MockLanguageModelV4({
    doStream: async () => {
      throw new APICallError({
        message: `status ${statusCode}`,
        url: "https://example.test",
        requestBodyValues: {},
        statusCode,
      });
    },
  });
}

const models = vi.hoisted(() => ({
  groq: null as unknown,
  gemini: null as unknown,
  own: null as unknown,
}));

vi.mock("@ai-sdk/groq", () => ({
  groq: () => models.groq,
  createGroq: () => () => models.own,
}));
vi.mock("@ai-sdk/google", () => ({ google: () => models.gemini }));

const { streamLesson } = await import("./provider");

async function collect(stream: AsyncIterable<string>) {
  let text = "";
  for await (const chunk of stream) text += chunk;
  return text;
}

describe("streamLesson", () => {
  afterEach(() => vi.restoreAllMocks());

  it("isolates a personal key from shared clients and does not use shared Gemini", async () => {
    models.own = failing(401);
    models.groq = streaming(["Shared lesson"]);
    models.gemini = streaming(["Must not spend shared quota"]);
    const [personal, shared] = await Promise.all([
      streamLesson({
        system: "s",
        prompt: "p",
        groqApiKey: "personal-key-for-test",
      }),
      streamLesson({ system: "s", prompt: "p" }),
    ]);
    expect(personal.ok).toBe(false);
    expect(personal.attempts).toBe(1);
    expect(shared.ok).toBe(true);
    if (shared.ok)
      expect(await collect(shared.value.textStream)).toBe("Shared lesson");
  });

  it("reports a timeout after the first chunk so the handler can serve saved content", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    models.groq = new MockLanguageModelV4({
      doStream: async ({ abortSignal }) => ({
        stream: new ReadableStream({
          start(controller) {
            controller.enqueue({ type: "text-start", id: "t" });
            controller.enqueue({
              type: "text-delta",
              id: "t",
              delta: "Partial lesson",
            });
            abortSignal?.addEventListener(
              "abort",
              () => {
                controller.error(new DOMException("Timed out", "AbortError"));
              },
              { once: true },
            );
          },
        }),
      }),
    });
    const result = await streamLesson({
      system: "s",
      prompt: "p",
      timeoutMs: 50,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    await expect(collect(result.value.textStream)).rejects.toThrow(
      "Lesson stream interrupted",
    );
  });

  it("reports mid-stream errors to the handler without logging private data", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    models.groq = new MockLanguageModelV4({
      doStream: async () => ({
        stream: simulateReadableStream({
          chunks: [
            { type: "text-start", id: "t" },
            { type: "text-delta", id: "t", delta: "Partial lesson" },
            { type: "error", error: new Error("private-answer secret-key") },
          ],
        }),
      }),
    });
    const result = await streamLesson({ system: "s", prompt: "p" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    await expect(collect(result.value.textStream)).rejects.toThrow(
      "Lesson stream interrupted",
    );
    expect(log.mock.calls.flat().map(String).join(" ")).not.toMatch(
      /private-answer|secret-key/,
    );
  });
  it("streams from the primary provider", async () => {
    models.groq = streaming(["Hola", " mundo"]);
    models.gemini = streaming(["unused"]);

    const result = await streamLesson({ system: "s", prompt: "p" });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.provider).toBe("groq");
    expect(await collect(result.value.textStream)).toBe("Hola mundo");
  });

  it("falls back when the primary key is rejected inside the stream", async () => {
    models.groq = failing(401);
    models.gemini = streaming(["Respaldo"]);

    const result = await streamLesson({ system: "s", prompt: "p" });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.provider).toBe("gemini");
    expect(await collect(result.value.textStream)).toBe("Respaldo");
  });

  it("reports a failure when every provider fails", async () => {
    models.groq = failing(401);
    models.gemini = failing(429);

    const result = await streamLesson({ system: "s", prompt: "p" });

    expect(result.ok).toBe(false);
  });
});
