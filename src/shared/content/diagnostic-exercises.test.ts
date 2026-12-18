import { expect, it } from "vitest";
import { diagnosticExercises, diagnosticPool } from "./diagnostic-exercises";
import { learningBank } from "./learning-bank";

it("gives the diagnostic fresh exercises for every lesson, none copied verbatim", () => {
  expect(diagnosticExercises).toHaveLength(41);
  const lessonCodes = new Set(
    learningBank.map((q) => `${q.lessonId}|${q.code ?? ""}|${q.answer}`),
  );
  for (const q of diagnosticExercises) {
    expect(lessonCodes.has(`${q.lessonId}|${q.code ?? ""}|${q.answer}`)).toBe(
      false,
    );
  }
  expect(new Set(diagnosticPool.map((q) => q.id)).size).toBe(
    diagnosticPool.length,
  );
});

it("keeps at least 20 questions per unit (the largest diagnostic size)", () => {
  for (const unit of [1, 2, 3, 4]) {
    expect(
      diagnosticPool.filter((q) => q.unit === unit).length,
    ).toBeGreaterThanOrEqual(20);
  }
  expect(diagnosticPool.filter((q) => q.kind !== "T")).toHaveLength(
    diagnosticExercises.length,
  );
});
