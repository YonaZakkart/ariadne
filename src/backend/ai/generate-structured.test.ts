import { beforeEach, expect, it, vi } from "vitest";
import { z } from "zod";

const mocks = vi.hoisted(() => ({ generate: vi.fn() }));
vi.mock("ai", async (original) => ({
  ...(await original<typeof import("ai")>()),
  generateObject: mocks.generate,
}));

import { generateStructured } from "./provider";

beforeEach(() => mocks.generate.mockReset());
it("falls back when valid JSON contains a response truncated by the token budget", async () => {
  mocks.generate
    .mockResolvedValueOnce({
      object: { reply: "Half a sent" },
      finishReason: "length",
    })
    .mockResolvedValueOnce({
      object: { reply: "A complete sentence." },
      finishReason: "stop",
    });
  const result = await generateStructured({
    schema: z.object({ reply: z.string() }),
    system: "Test",
    prompt: "Synthetic",
  });
  expect(result).toMatchObject({
    ok: true,
    provider: "gemini",
    value: { reply: "A complete sentence." },
  });
  expect(mocks.generate).toHaveBeenCalledTimes(2);
});
