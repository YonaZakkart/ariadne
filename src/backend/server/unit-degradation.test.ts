import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  session: vi.fn(),
  mastery: vi.fn(),
  reserve: vi.fn(),
  stream: vi.fn(),
  generate: vi.fn(),
  save: vi.fn(),
  listMastery: vi.fn(),
  path: vi.fn(),
  commit: vi.fn(),
}));
vi.mock("@/backend/db/repos/sessions.repo", () => ({
  findSession: mocks.session,
}));
vi.mock("@/backend/db/repos/mastery.repo", () => ({
  getMastery: mocks.mastery,
  listMastery: mocks.listMastery,
  toDomainMastery: vi.fn(),
}));
vi.mock("@/backend/db/repos/path.repo", () => ({ listPathItems: mocks.path }));
vi.mock("@/backend/db/repos/attempts.repo", () => ({
  commitAttempt: mocks.commit,
}));
vi.mock("@/backend/db/repos/units.repo", () => ({ saveUnit: mocks.save }));
vi.mock("@/backend/db/repos/ai-budget.repo", () => ({
  reserveAiCall: mocks.reserve,
}));
vi.mock("@/backend/ai/provider", () => ({
  streamLesson: mocks.stream,
  generateStructured: mocks.generate,
}));

import { POST as attempt } from "@/app/api/attempt/route";
import { POST as exercises } from "@/app/api/unit/[conceptId]/exercises/route";
import { POST as lesson } from "@/app/api/unit/[conceptId]/lesson/route";
import { getApiCopy } from "@/i18n/api";
import { findCachedUnit } from "@/shared/content/lessons-cache";

const sid = "00000000-0000-4000-8000-000000000017";
const cached = findCachedUnit(4, "es");
if (!cached) throw new Error("Expected cached concept 4");
const stored = {
  ...cached,
  source: "cache",
  createdAt: "2026-12-16T00:00:00Z",
};
const session = {
  id: sid,
  locale: "es",
  aiCalls: 0,
  profile: null,
  units: { "4": stored },
};
const ctx = { params: Promise.resolve({ conceptId: "4" }) };
function request(body: unknown = {}, cookie = true) {
  return new Request("http://localhost/api/unit/4/lesson", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(cookie ? { cookie: `sid=${sid}` } : {}),
    },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  mocks.session.mockResolvedValue(session);
  mocks.mastery.mockResolvedValue(null);
  mocks.reserve.mockResolvedValue({
    allowed: true,
    remainingSession: 39,
    remainingDaily: 399,
  });
  mocks.stream.mockResolvedValue({ ok: false, attempts: 2 });
  mocks.generate.mockResolvedValue({ ok: false, attempts: 2 });
  mocks.listMastery.mockResolvedValue([]);
  mocks.path.mockResolvedValue([]);
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe("lesson degradation", () => {
  it("uses a valid personal key without reserving shared quota", async () => {
    const req = request();
    req.headers.set("X-Groq-API-Key", "personal-key-for-test");
    const res = await lesson(req, ctx);
    expect(res.status).toBe(200);
    expect(mocks.reserve).not.toHaveBeenCalled();
    expect(mocks.stream).toHaveBeenCalledWith(
      expect.objectContaining({ groqApiKey: "personal-key-for-test" }),
    );
  });

  it("rejects malformed personal keys before invoking providers", async () => {
    const req = request();
    req.headers.set("X-Groq-API-Key", "short");
    const res = await lesson(req, ctx);
    expect(res.status).toBe(400);
    expect(mocks.stream).not.toHaveBeenCalled();
  });
  it("serves cache when both providers fail", async () => {
    const res = await lesson(request(), ctx);
    expect(res.status).toBe(200);
    expect(res.headers.get("X-Content-Source")).toBe("cache");
    expect(await res.text()).toBe(cached.explanation);
  });

  it("serves static content without a session when cache is missing", async () => {
    const res = await lesson(request({}, false), {
      params: Promise.resolve({ conceptId: "7" }),
    });
    expect(res.status).toBe(200);
    expect(res.headers.get("X-Content-Source")).toBe("static");
    expect((await res.text()).length).toBeGreaterThan(0);
    expect(mocks.reserve).not.toHaveBeenCalled();
    expect(mocks.stream).not.toHaveBeenCalled();
  });

  it("serves saved content when Neon is unavailable without logging the cause", async () => {
    mocks.session.mockRejectedValue(new Error("private-answer secret-db-url"));
    const res = await lesson(request(), ctx);
    expect(res.status).toBe(200);
    expect(await res.text()).toBe(cached.explanation);
    expect(mocks.stream).not.toHaveBeenCalled();
    expect(
      vi.mocked(console.error).mock.calls.flat().map(String).join(" "),
    ).not.toMatch(/private-answer|secret-db-url/);
  });

  it("serves saved content when the reservation fails", async () => {
    mocks.reserve.mockRejectedValue(new Error("database unavailable"));
    const res = await lesson(request(), ctx);
    expect(res.status).toBe(200);
    expect(await res.text()).toBe(cached.explanation);
    expect(mocks.stream).not.toHaveBeenCalled();
  });

  it.each([
    "session",
    "daily",
  ])("serves saved content on the %s limit", async (reason) => {
    mocks.reserve.mockResolvedValue({ allowed: false, reason });
    const res = await lesson(request(), ctx);
    expect(res.headers.get("X-AI-Limit")).toBe(reason);
    expect(await res.text()).toBe(cached.explanation);
    expect(mocks.stream).not.toHaveBeenCalled();
  });

  it("appends saved content if the provider stream fails after starting", async () => {
    async function* interrupted() {
      yield "First chunk";
      throw new Error("private-answer secret-key");
    }
    mocks.stream.mockResolvedValue({
      ok: true,
      value: { provider: "groq", textStream: interrupted() },
    });
    const res = await lesson(request(), ctx);
    expect(await res.text()).toBe(`First chunk\n\n${cached.explanation}`);
    expect(
      vi.mocked(console.error).mock.calls.flat().map(String).join(" "),
    ).not.toMatch(/private-answer|secret-key/);
  });
});

describe("exercises and attempts", () => {
  it("keeps personal-key exercises outside shared quota", async () => {
    const req = request();
    req.headers.set("X-Groq-API-Key", "personal-key-for-test");
    const res = await exercises(req, ctx);
    expect(res.status).toBe(200);
    expect(mocks.reserve).not.toHaveBeenCalled();
    expect(mocks.generate).toHaveBeenCalledWith(
      expect.objectContaining({ groqApiKey: "personal-key-for-test" }),
    );
  });

  it("keeps personal-key Critic requests outside shared quota", async () => {
    const req = request({
      conceptId: 4,
      exerciseId: cached.exerciseB.id,
      answer: "Synthetic answer",
      selfConfidence: "high",
      hintsUsed: 0,
    });
    req.headers.set("X-Groq-API-Key", "personal-key-for-test");
    await attempt(req);
    expect(mocks.reserve).not.toHaveBeenCalled();
    expect(mocks.generate).toHaveBeenCalledWith(
      expect.objectContaining({ groqApiKey: "personal-key-for-test" }),
    );
  });
  it("serves and persists cached exercises when providers fail", async () => {
    const res = await exercises(request(), ctx);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ source: "cache" });
    expect(mocks.save).toHaveBeenCalled();
  });

  it("serves cached exercises without generating when quota is exhausted", async () => {
    mocks.reserve.mockResolvedValue({ allowed: false, reason: "session" });
    const res = await exercises(request(), ctx);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ source: "cache" });
    expect(mocks.generate).not.toHaveBeenCalled();
  });

  it.each([
    "es",
    "en",
  ] as const)("returns a localized 429 for an open attempt (%s)", async (locale) => {
    mocks.session.mockResolvedValue({ ...session, locale });
    mocks.reserve.mockResolvedValue({ allowed: false, reason: "session" });
    const res = await attempt(
      request({
        conceptId: 4,
        exerciseId: cached.exerciseB.id,
        answer: "private-answer",
        selfConfidence: "high",
        hintsUsed: 0,
      }),
    );
    expect(res.status).toBe(429);
    expect(await res.json()).toEqual({
      error: {
        code: "AI_LIMIT_REACHED",
        message: getApiCopy(locale).unit.limitSession,
      },
    });
    expect(mocks.generate).not.toHaveBeenCalled();
    expect(mocks.commit).not.toHaveBeenCalled();
  });

  it("grades deterministic attempts without reserving AI budget", async () => {
    const res = await attempt(
      request({
        conceptId: 4,
        exerciseId: cached.exerciseA.id,
        answer: "[1, 2]",
        selfConfidence: "high",
        hintsUsed: 0,
      }),
    );
    expect(res.status).toBe(200);
    expect(mocks.reserve).not.toHaveBeenCalled();
    expect(mocks.generate).not.toHaveBeenCalled();
    expect(mocks.commit).toHaveBeenCalled();
  });

  it("does not save a guessed grade when the Critic is unavailable", async () => {
    const res = await attempt(
      request({
        conceptId: 4,
        exerciseId: cached.exerciseB.id,
        answer: "private-answer",
        selfConfidence: "high",
        hintsUsed: 0,
      }),
    );
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({
      error: { code: "AI_UNAVAILABLE" },
    });
    expect(mocks.commit).not.toHaveBeenCalled();
  });

  it("returns safe recoverable errors when persistence is down", async () => {
    mocks.session.mockRejectedValue(new Error("private-answer secret-db-url"));
    const res = await exercises(request(), ctx);
    expect(res.status).toBe(503);
    const text = await res.text();
    expect(text).toContain("DATABASE_UNAVAILABLE");
    expect(text).not.toMatch(/private-answer|secret-db-url|stack/);
  });
});
