import { describe, expect, it } from "vitest";

import { checkBudget, DailyCallCounter, DEFAULT_BUDGET } from "./budget";

const config = { sessionLimit: 2, dailyLimit: 3 };

describe("checkBudget", () => {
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

describe("DailyCallCounter", () => {
  it("counts calls and resets on the next UTC day", () => {
    let now = new Date("2026-12-13T10:00:00.000Z");
    const counter = new DailyCallCounter(() => now);

    expect(counter.record()).toBe(1);
    expect(counter.record()).toBe(2);
    expect(counter.count).toBe(2);

    now = new Date("2026-12-14T00:01:00.000Z");
    expect(counter.count).toBe(0);
    expect(counter.record()).toBe(1);
  });

  it("can be reset manually", () => {
    const counter = new DailyCallCounter(
      () => new Date("2026-12-13T10:00:00Z"),
    );
    counter.record();
    counter.reset();
    expect(counter.count).toBe(0);
  });
});
