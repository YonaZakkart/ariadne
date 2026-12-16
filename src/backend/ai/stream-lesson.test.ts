import { APICallError, simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";
import { describe, expect, it, vi } from "vitest";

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
}));

vi.mock("@ai-sdk/groq", () => ({ groq: () => models.groq }));
vi.mock("@ai-sdk/google", () => ({ google: () => models.gemini }));

const { streamLesson } = await import("./provider");

async function collect(stream: AsyncIterable<string>) {
  let text = "";
  for await (const chunk of stream) text += chunk;
  return text;
}

describe("streamLesson", () => {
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
