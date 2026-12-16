import { describe, expect, it, vi } from "vitest";

import type { CriticVerdict, Exercise } from "@/backend/ai/schemas";
import { findCachedUnit } from "@/shared/content/lessons-cache";

import { type AttemptContext, evaluateAttempt } from "./attempt";

const unit = findCachedUnit(4, "es");
if (!unit) throw new Error("Expected the cached unit for concept 4");
const exerciseA = unit.exerciseA as Exercise;
const exerciseB = unit.exerciseB as Exercise;

const path = [
  { id: "p4", conceptId: 4, position: 0, status: "active" as const },
  { id: "p5", conceptId: 5, position: 1, status: "pending" as const },
];

function context(overrides: Partial<AttemptContext>): AttemptContext {
  return {
    request: {
      conceptId: 4,
      exerciseId: exerciseA.id,
      answer: "[1, 2]",
      selfConfidence: "high",
      hintsUsed: 0,
    },
    exercise: exerciseA,
    locale: "es",
    mastery: null,
    masteryByConcept: {},
    path,
    now: "2026-12-14T10:00:00.000Z",
    ...overrides,
  };
}

function verdict(met: boolean, misconception: string | null): CriticVerdict {
  return {
    correct: met,
    score: met ? 1 : 0,
    misconception,
    feedback: met ? "Bien explicado." : "Falta explicar la evaluación única.",
    criterionScores: exerciseB.rubric.map((criterion) => ({
      id: criterion.id,
      met,
    })),
  };
}

const noCritic = { critic: vi.fn() };

describe("evaluateAttempt", () => {
  it("grades a deterministic exercise without calling the Critic", async () => {
    const outcome = await evaluateAttempt(context({}), noCritic);

    expect(noCritic.critic).not.toHaveBeenCalled();
    expect(outcome.ok && outcome.response.correct).toBe(true);
    expect(outcome.ok && outcome.response.mastery.status).toBe("practicing");
    expect(outcome.ok && outcome.response.next.action).toBe("repeat");
    expect(outcome.ok && outcome.response.criterionScores).toEqual(
      exerciseA.rubric.map((criterion) => ({
        id: criterion.id,
        criterion: criterion.criterion,
        met: true,
      })),
    );
  });

  it("masters the concept after two formats with high confidence", async () => {
    const first = await evaluateAttempt(context({}), noCritic);
    if (!first.ok) throw new Error("first attempt failed");

    const second = await evaluateAttempt(
      context({
        request: {
          conceptId: 4,
          exerciseId: exerciseB.id,
          answer: "El valor por defecto se evalúa una vez y se comparte.",
          selfConfidence: "high",
          hintsUsed: 0,
        },
        exercise: exerciseB,
        mastery: first.writes.mastery,
      }),
      { critic: async () => verdict(true, null) },
    );

    expect(second.ok).toBe(true);
    if (!second.ok) return;
    expect(second.response.mastery.status).toBe("mastered");
    expect(second.response.criterionScores).toEqual(
      exerciseB.rubric.map((criterion) => ({
        id: criterion.id,
        criterion: criterion.criterion,
        met: true,
      })),
    );
    expect(second.response.next.action).toBe("advance");
    expect(second.response.next.conceptId).toBe(5);
    expect(second.writes.path.updates).toEqual([
      { id: "p4", position: 0, status: "done" },
      { id: "p5", position: 1, status: "active" },
    ]);
  });

  it("keeps a correct low-confidence answer short of mastery", async () => {
    const first = await evaluateAttempt(context({}), noCritic);
    if (!first.ok) throw new Error("first attempt failed");
    const second = await evaluateAttempt(
      context({
        request: {
          conceptId: 4,
          exerciseId: exerciseB.id,
          answer: "Se comparte la lista.",
          selfConfidence: "low",
          hintsUsed: 0,
        },
        exercise: exerciseB,
        mastery: first.writes.mastery,
      }),
      { critic: async () => verdict(true, null) },
    );

    expect(second.ok && second.response.mastery.status).toBe("practicing");
  });

  it("follows the thread to the prerequisite on a labelled failure", async () => {
    const outcome = await evaluateAttempt(
      context({
        request: {
          conceptId: 4,
          exerciseId: exerciseB.id,
          answer: "Porque la lista se crea de nuevo en cada llamada.",
          selfConfidence: "high",
          hintsUsed: 0,
        },
        exercise: exerciseB,
      }),
      { critic: async () => verdict(false, "m01") },
    );

    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;
    expect(outcome.response.misconception?.id).toBe("m01");
    expect(outcome.response.next.action).toBe("thread");
    expect(outcome.response.next.conceptId).toBe(3);
    expect(outcome.response.next.thread).toEqual([4, 3]);
    expect(outcome.writes.path.inserts).toEqual([
      { conceptId: 3, position: 0, status: "active" },
    ]);
    expect(outcome.writes.attempt.misconception).toBe("m01");
  });

  it("discards a label outside the exercise's allowed list", async () => {
    const outcome = await evaluateAttempt(
      context({
        request: {
          conceptId: 4,
          exerciseId: exerciseB.id,
          answer: "No lo sé.",
          selfConfidence: "low",
          hintsUsed: 0,
        },
        exercise: exerciseB,
      }),
      { critic: async () => verdict(false, "m12") },
    );

    expect(outcome.ok && outcome.response.misconception).toBeNull();
    expect(outcome.ok && outcome.response.next.action).toBe("repeat");
  });

  it("reports the Critic as unavailable instead of guessing", async () => {
    const outcome = await evaluateAttempt(
      context({
        request: {
          conceptId: 4,
          exerciseId: exerciseB.id,
          answer: "Respuesta abierta.",
          selfConfidence: "high",
          hintsUsed: 0,
        },
        exercise: exerciseB,
      }),
      { critic: async () => null },
    );

    expect(outcome).toEqual({ ok: false, reason: "critic-unavailable" });
  });
});
