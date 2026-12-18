import type { Question } from "@/shared/domain/learning";
import raw from "./diagnostic-exercises.json";
import { learningBank } from "./learning-bank";

export const diagnosticExercises = raw as Question[];

/**
 * Diagnostic pool: theory questions are reused from the lesson tests, but
 * every exercise (R/C) is a fresh variant, never the lesson's own item.
 */
export const diagnosticPool: Question[] = [
  ...learningBank.filter((q) => q.kind === "T"),
  ...diagnosticExercises,
];
