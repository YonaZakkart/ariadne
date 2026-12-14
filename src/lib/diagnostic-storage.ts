import { useEffect, useState } from "react";

import { allLessons } from "@/content/curriculum";
import {
  type DiagnosticAnswer,
  diagnosticQuestions,
  type LessonSlug,
} from "@/content/diagnostic";
import { isValidAnswers, summarizeDiagnostic } from "@/domain/diagnostic";

export const DIAGNOSTIC_STORAGE_KEY = "ariadne.diagnostic.answers.v1";

export function readDiagnosticAnswers(): DiagnosticAnswer[] | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(DIAGNOSTIC_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidAnswers(parsed, diagnosticQuestions) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveDiagnosticAnswers(answers: DiagnosticAnswer[]): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      DIAGNOSTIC_STORAGE_KEY,
      JSON.stringify(answers),
    );
  } catch {
    // Storage can be unavailable in private contexts; the report falls back.
  }
}

/**
 * Lessons recommended by the diagnostic the student actually took, or
 * `undefined` when there is no complete diagnostic in this tab.
 */
export function readDiagnosticFlags(): LessonSlug[] | undefined {
  const answers = readDiagnosticAnswers();
  if (!answers || answers.length !== diagnosticQuestions.length) return;
  return summarizeDiagnostic(
    answers,
    diagnosticQuestions,
    allLessons,
  ).recommendations.map((recommendation) => recommendation.slug);
}

export function useDiagnosticFlags(): LessonSlug[] | undefined {
  const [flags, setFlags] = useState<LessonSlug[]>();
  useEffect(() => {
    setFlags(readDiagnosticFlags());
  }, []);
  return flags;
}
