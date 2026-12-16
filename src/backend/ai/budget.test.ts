import { afterEach, describe, expect, it, vi } from "vitest";

import { checkBudget, DEFAULT_BUDGET } from "./budget";

const config = { sessionLimit: 2, dailyLimit: 3 };

describe("checkBudget", () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    "1.5",
    "0",
    "-1",
    "NaN",
    "Infinity",
    "9007199254740992",
  ])("uses 40/400 defaults for invalid limits (%s)", async (value) => {
    vi.stubEnv("AI_SESSION_CALL_LIMIT", value);
    vi.stubEnv("AI_DAILY_CALL_LIMIT", value);
    vi.resetModules();
    const { DEFAULT_BUDGET: defaults } = await import("./budget");
    expect(defaults).toEqual({ sessionLimit: 40, dailyLimit: 400 });
  });
  it("allows a call inside both limits", () => {
    expect(checkBudget(0, 0, config)).toEqual({
      allowed: true,
      remainingSession: 2,
      remainingDaily: 3,
    });
  });

  it("blocks when the session limit is reached", () => {
    expect(checkBudget(2, 0, config)).toMatchObject({
      allowed: false,
      reason: "session",
    });
  });

  it("blocks when the daily limit is reached", () => {
    expect(checkBudget(0, 3, config)).toMatchObject({
      allowed: false,
      reason: "daily",
    });
  });

  it("uses positive default limits", () => {
    expect(DEFAULT_BUDGET.sessionLimit).toBeGreaterThan(0);
    expect(DEFAULT_BUDGET.dailyLimit).toBeGreaterThan(0);
  });
});
