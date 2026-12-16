import type { Locale } from "@/frontend/shared/lib/locale";
import type {
  DiagnosticAnswer,
  DiagnosticConfidence,
  DiagnosticDifficulty,
} from "@/shared/domain/types";

import { diagnosticBank } from "./diagnostic-bank";
import type {
  DiagnosticBankItem,
  DiagnosticCodeSample,
  LessonSlug,
  LocalizedText,
} from "./types";

export type { DiagnosticAnswer } from "@/shared/domain/types";
export type { LessonSlug } from "./types";

export type Confidence = DiagnosticConfidence;

export interface CodeSample extends DiagnosticCodeSample {}

export interface DiagnosticOption {
  id: string;
  text: string;
  correct: boolean;
}

export interface DiagnosticQuestion {
  id: string;
  module: string;
  title: string;
  context: string;
  code: CodeSample;
  options: DiagnosticOption[];
  lessonSlug?: LessonSlug;
  difficulty?: DiagnosticDifficulty;
}

export const CONFIDENCE_LABELS: Record<Confidence, string> = {
  guessing: "Adivinando",
  somewhat: "Algo seguro",
  sure: "Muy seguro",
};

export const CONFIDENCE_LABELS_EN: Record<Confidence, string> = {
  guessing: "Guessing",
  somewhat: "Somewhat sure",
  sure: "Very sure",
};

/**
 * The adaptive diagnostic serves a subset of the curated 12-item bank. The
 * remaining items are kept for the adaptive selection described in T07/T08.
 */
const UI_QUESTION_COUNT = 10;

function localize(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

function toQuestion(
  item: DiagnosticBankItem,
  locale: Locale,
): DiagnosticQuestion {
  return {
    id: item.id,
    module: localize(item.module, locale),
    title: localize(item.title, locale),
    context: localize(item.context, locale),
    code: item.code,
    options: item.options.map((option) => ({
      id: option.id,
      text: localize(option.text, locale),
      correct: option.id === item.correctOptionId,
    })),
    ...(item.lessonSlug ? { lessonSlug: item.lessonSlug } : {}),
    difficulty: item.difficulty,
  };
}

export function getDiagnosticBank(locale: Locale = "es"): DiagnosticQuestion[] {
  return diagnosticBank.map((item) => toQuestion(item, locale));
}

export function getDiagnosticQuestions(
  locale: Locale = "es",
): DiagnosticQuestion[] {
  return getDiagnosticBank(locale).slice(0, UI_QUESTION_COUNT);
}

export const diagnosticQuestions: DiagnosticQuestion[] =
  getDiagnosticQuestions("es");

export const demoDiagnosticAnswers: DiagnosticAnswer[] = [
  { questionId: "q01", optionId: "B", confidence: "sure" },
  { questionId: "q02", optionId: "B", confidence: "sure" },
  { questionId: "q03", optionId: "A", confidence: "sure" },
  { questionId: "q04", optionId: "B", confidence: "guessing" },
  { questionId: "q05", optionId: "B", confidence: "somewhat" },
  { questionId: "q06", optionId: "A", confidence: "sure" },
  { questionId: "q07", optionId: "A", confidence: "sure" },
  { questionId: "q08", optionId: "A", confidence: "sure" },
  { questionId: "q09", optionId: "A", confidence: "sure" },
  { questionId: "q10", optionId: "A", confidence: "sure" },
];
