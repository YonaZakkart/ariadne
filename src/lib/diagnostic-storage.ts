import {
  type DiagnosticAnswer,
  diagnosticQuestions,
} from "@/content/diagnostic";
import { isValidAnswers } from "@/domain/diagnostic";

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
  window.sessionStorage.setItem(
    DIAGNOSTIC_STORAGE_KEY,
    JSON.stringify(answers),
  );
}
