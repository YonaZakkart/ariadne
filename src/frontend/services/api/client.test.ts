import { afterEach, beforeEach, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_USE_MOCKS", "0");
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  sessionStorage.clear();
});

it("flushes a bound deletion after the next successful API operation", async () => {
  const recovery = await import("../degradation");
  const id = "00000000-0000-4000-8000-000000000001";
  sessionStorage.setItem(recovery.DELETE_QUEUE_KEY, JSON.stringify([id]));
  const fetcher = vi
    .fn()
    .mockResolvedValueOnce(
      Response.json({ goalTag: "general", summary: "Learn Python" }),
    )
    .mockResolvedValueOnce(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetcher);
  const api = await import("./client");
  await api.setGoal("Learn Python");
  await recovery.retryPendingDeletions();
  expect(fetcher.mock.calls[1]?.[1]).toMatchObject({
    method: "DELETE",
    headers: { "X-Session-Delete-Token": id },
  });
  expect(recovery.getPendingDeletions()).toEqual([]);
});

it("sends the personal key only to the three same-origin AI requests", async () => {
  const { saveOwnKey } = await import("../own-key");
  saveOwnKey("personal-key-for-test");
  const fetcher = vi
    .fn()
    .mockImplementation(() => Promise.resolve(Response.json({})));
  vi.stubGlobal("fetch", fetcher);
  const api = await import("./client");
  const prefs = {
    locale: "es" as const,
    readingMode: false,
    plainLanguage: false,
  };
  await api.setGoal("Learn Python");
  await api.getUnitExercises(4, prefs);
  await api.streamUnitLesson(4, prefs);
  await api.submitAttempt({
    conceptId: 4,
    exerciseId: "B-4",
    answer: "Synthetic answer",
    selfConfidence: "high",
    hintsUsed: 0,
  });
  expect(fetcher.mock.calls[0]?.[1].headers).not.toHaveProperty(
    "X-Groq-API-Key",
  );
  for (const call of fetcher.mock.calls.slice(1)) {
    expect(call[0]).toMatch(/^\/api\//);
    expect(call[1].headers["X-Groq-API-Key"]).toBe("personal-key-for-test");
    expect(call[1].body).not.toContain("personal-key-for-test");
  }
});
