import { describe, expect, it } from "vitest";

import { applyAttempt, initialMastery, isMastered } from "./mastery";
import type { AttemptInput, MasteryState } from "./types";

const AT = "2026-12-13T00:00:00.000Z";

function attempt(overrides: Partial<AttemptInput> = {}): AttemptInput {
  return {
    correct: true,
    format: "mcq",
    hintsUsed: 0,
    selfConfidence: "high",
    misconception: null,
    at: AT,
    ...overrides,
  };
}

function masteredState(): MasteryState {
  return {
    ...initialMastery(1),
    status: "mastered",
    correctCount: 2,
    formats: ["mcq", "predict_output"],
    lastConfidence: "high",
    lastHintsUsed: 0,
    lastEvidenceAt: AT,
  };
}

describe("applyAttempt", () => {
  it("keeps a single correct answer in practicing", () => {
    const state = applyAttempt(initialMastery(1), attempt());

    expect(state.status).toBe("practicing");
    expect(state.correctCount).toBe(1);
  });

  it("does not master two correct answers in the same format", () => {
    const first = applyAttempt(initialMastery(1), attempt());
    const second = applyAttempt(first, attempt());

    expect(second.status).toBe("practicing");
    expect(second.formats).toEqual(["mcq"]);
  });

  it("masters two correct answers in distinct formats, without hints and with high confidence", () => {
    const first = applyAttempt(initialMastery(1), attempt({ format: "mcq" }));
    const second = applyAttempt(first, attempt({ format: "predict_output" }));

    expect(second.status).toBe("mastered");
    expect(second.correctCount).toBe(2);
    expect(second.formats).toEqual(["mcq", "predict_output"]);
  });

  it("does not master when the last attempt used a hint", () => {
    const first = applyAttempt(initialMastery(1), attempt({ format: "mcq" }));
    const second = applyAttempt(
      first,
      attempt({ format: "predict_output", hintsUsed: 1 }),
    );

    expect(second.status).toBe("practicing");
  });

  it("does not master two correct answers with low confidence", () => {
    const first = applyAttempt(
      initialMastery(1),
      attempt({ format: "mcq", selfConfidence: "low" }),
    );
    const second = applyAttempt(
      first,
      attempt({ format: "predict_output", selfConfidence: "low" }),
    );

    expect(second.status).toBe("practicing");
  });

  it("masters after a low-confidence correct answer followed by a high-confidence one", () => {
    const first = applyAttempt(
      initialMastery(1),
      attempt({ format: "mcq", selfConfidence: "low" }),
    );
    const second = applyAttempt(
      first,
      attempt({ format: "predict_output", selfConfidence: "high" }),
    );

    expect(second.status).toBe("mastered");
  });

  it("does not master while a misconception is unresolved, and resolves it on a later correct answer", () => {
    const blocked: MasteryState = {
      ...initialMastery(1),
      status: "practicing",
      correctCount: 2,
      formats: ["mcq", "predict_output"],
      lastConfidence: "high",
      lastHintsUsed: 0,
      unresolvedMisconceptions: ["m1"],
    };

    expect(isMastered(blocked)).toBe(false);

    const resolved = applyAttempt(
      blocked,
      attempt({ format: "open_explanation" }),
    );

    expect(resolved.status).toBe("mastered");
    expect(resolved.unresolvedMisconceptions).toEqual([]);
  });

  it("turns a mastered concept shaky after a later failure", () => {
    const state = applyAttempt(
      masteredState(),
      attempt({
        correct: false,
        selfConfidence: "high",
        misconception: "m1",
      }),
    );

    expect(state.status).toBe("shaky");
  });

  it("turns shaky after two failed attempts", () => {
    const first = applyAttempt(
      initialMastery(1),
      attempt({
        correct: false,
        selfConfidence: "low",
        misconception: "m1",
      }),
    );
    const second = applyAttempt(
      first,
      attempt({
        correct: false,
        selfConfidence: "low",
        misconception: "m2",
      }),
    );

    expect(second.status).toBe("shaky");
    expect(second.unresolvedMisconceptions).toEqual(["m1", "m2"]);
  });

  it("recovers from shaky to mastered when the rule is met again", () => {
    const shaky: MasteryState = {
      ...initialMastery(1),
      status: "shaky",
      correctCount: 1,
      formats: ["mcq"],
      lastConfidence: "high",
      lastHintsUsed: 0,
    };

    const state = applyAttempt(shaky, attempt({ format: "predict_output" }));

    expect(state.status).toBe("mastered");
  });

  it("does not mutate the previous state", () => {
    const previous = initialMastery(1);
    const snapshot = structuredClone(previous);
    const next = applyAttempt(previous, attempt());

    expect(previous).toEqual(snapshot);
    expect(next).not.toBe(previous);
  });
});
