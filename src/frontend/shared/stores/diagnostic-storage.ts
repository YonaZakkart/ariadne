import { useEffect, useState } from "react";

import { allLessons } from "@/shared/content/curriculum";
import {
  type DiagnosticAnswer,
  diagnosticQuestions,
  type LessonSlug,
} from "@/shared/content/diagnostic";
import {
  type DiagnosticProfile,
  diagnosticProfileSchema,
} from "@/shared/contracts/api-contract";
import {
  isValidAnswers,
  summarizeDiagnostic,
} from "@/shared/domain/diagnostic";

export const DIAGNOSTIC_STORAGE_KEY = "ariadne.diagnostic.answers.v1";
export const DIAGNOSTIC_PROFILE_STORAGE_KEY = "ariadne.diagnostic.profile.v1";
export const API_DIAGNOSTIC_ANSWERS_STORAGE_KEY =
  "ariadne.diagnostic.api-answers.v1";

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

export function saveDiagnosticProfile(profile: DiagnosticProfile): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      DIAGNOSTIC_PROFILE_STORAGE_KEY,
      JSON.stringify(profile),
    );
  } catch {
    // Storage is a best-effort recovery layer; the server remains authoritative.
  }
}

export function readDiagnosticProfile(): DiagnosticProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(DIAGNOSTIC_PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    const profile = diagnosticProfileSchema.safeParse(parsed);
    return profile.success ? profile.data : null;
  } catch {
    return null;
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
