import type { ExerciseFormat } from "./types";

export function normalizePredictOutput(value: string): string {
  const trimmed = value.trim().replace(/\r\n?/g, "\n");
  const withoutQuotes =
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
      ? trimmed.slice(1, -1)
      : trimmed;
  return withoutQuotes.replace(/\s+/g, " ").trim();
}

export function gradeMcq(answer: string, correct: string): boolean {
  const normalized = answer.trim();
  return normalized.length > 0 && normalized === correct.trim();
}

export function gradePredictOutput(answer: string, correct: string): boolean {
  const normalized = normalizePredictOutput(answer);
  return (
    normalized.length > 0 && normalized === normalizePredictOutput(correct)
  );
}

export function gradeDeterministic(
  format: Extract<ExerciseFormat, "mcq" | "predict_output">,
  answer: string,
  correct: string,
): boolean {
  return format === "mcq"
    ? gradeMcq(answer, correct)
    : gradePredictOutput(answer, correct);
}
