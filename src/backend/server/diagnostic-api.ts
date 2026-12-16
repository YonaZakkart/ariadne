import type { DiagnosticAnswerRecord } from "@/backend/db/schema";
import type { Locale } from "@/frontend/shared/lib/locale";
import { fillTemplate, getApiCopy } from "@/i18n/api";
import type { DiagnosticProfile } from "@/shared/contracts/api-contract";
import { sessionLevelFor } from "@/shared/domain/goal";

export function buildDiagnosticProfile(
  answers: readonly DiagnosticAnswerRecord[],
  locale: Locale,
): DiagnosticProfile {
  const correct = answers.filter((answer) => answer.correct).length;
  const solid = answers.filter(
    (answer) => answer.correct && answer.confidence === "sure",
  ).length;
  const intuitive = answers.filter(
    (answer) =>
      answer.correct &&
      (answer.confidence === "guessing" || answer.confidence === "somewhat"),
  ).length;
  const blindSpots = answers.filter(
    (answer) => !answer.correct && answer.confidence === "sure",
  ).length;
  const level = sessionLevelFor(correct, answers.length);
  const copy = getApiCopy(locale);

  return {
    level,
    correct,
    total: answers.length,
    solid,
    intuitive,
    blindSpots,
    summary: fillTemplate(copy.diagnostic.summary, {
      level: copy.diagnostic.level[level],
      correct,
      total: answers.length,
    }),
  };
}
