import { afterEach, beforeEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ create: vi.fn() }));
vi.mock("./api/client", () => ({
  createSession: mocks.create,
  usingMocks: false,
}));
vi.mock("./own-key", () => ({
  getOwnKeyHeaders: () => ({ "X-Groq-API-Key": "personal-key-for-test" }),
}));

import { askYoro, reviewCode } from "./yoro";

const input = {
  lessonId: "1.1",
  page: 0,
  locale: "es" as const,
  message: "¿Qué es una variable?",
  history: [],
  plainLanguage: false,
};
beforeEach(() => {
  mocks.create.mockReset().mockResolvedValue({ sessionId: "synthetic" });
});
afterEach(() => vi.unstubAllGlobals());
it("creates an anonymous session on 401 and retries once with the same bounded payload", async () => {
  const fetcher = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 401 }))
    .mockResolvedValueOnce(
      Response.json({
        reply: "Un nombre para un valor",
        source: "groq",
        status: "answered",
      }),
    );
  vi.stubGlobal("fetch", fetcher);
  expect(await askYoro(input, new AbortController().signal)).toMatchObject({
    source: "groq",
  });
  expect(mocks.create).toHaveBeenCalledOnce();
  expect(fetcher).toHaveBeenCalledTimes(2);
  expect(fetcher.mock.calls[1]?.[1]).toMatchObject({
    body: JSON.stringify(input),
    headers: { "X-Groq-API-Key": "personal-key-for-test" },
  });
});
it("rejects invalid third-party response fields and persistent authentication failure", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValue(
        Response.json({ reply: "bad", source: "invented", status: "answered" }),
      ),
  );
  await expect(askYoro(input, new AbortController().signal)).rejects.toThrow();
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response(null, { status: 401 })),
  );
  await expect(askYoro(input, new AbortController().signal)).rejects.toThrow(
    "unavailable",
  );
  expect(mocks.create).toHaveBeenCalledOnce();
});
it("shares concurrent session creation and never retries an aborted request", async () => {
  let complete: ((value: { sessionId: string }) => void) | undefined;
  mocks.create.mockImplementation(
    () =>
      new Promise((resolve) => {
        complete = resolve;
      }),
  );
  const fetcher = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 401 }))
    .mockResolvedValueOnce(new Response(null, { status: 401 }));
  vi.stubGlobal("fetch", fetcher);
  const abort = new AbortController();
  const one = askYoro(input, abort.signal);
  const two = reviewCode(
    {
      lessonId: "1.1",
      questionId: "1.1-C",
      code: "print(10)",
      locale: "es",
      plainLanguage: false,
    },
    abort.signal,
  );
  const assertions = [
    expect(one).rejects.toThrow(),
    expect(two).rejects.toThrow(),
  ];
  await vi.waitFor(() => expect(mocks.create).toHaveBeenCalledOnce());
  abort.abort();
  complete?.({ sessionId: "synthetic" });
  await Promise.all(assertions);
  expect(fetcher).toHaveBeenCalledTimes(2);
});
