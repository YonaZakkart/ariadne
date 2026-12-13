import { diagnosticBank } from "./diagnostic-bank";
import type {
  DiagnosticBankItem,
  DiagnosticCodeSample,
  LessonSlug,
  LocalizedText,
} from "./types";

export type { LessonSlug } from "./types";

export type Confidence = "guessing" | "somewhat" | "sure";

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
}

export interface DiagnosticAnswer {
  questionId: string;
  optionId: string;
  confidence: Confidence;
}

export const CONFIDENCE_LABELS: Record<Confidence, string> = {
  guessing: "Adivinando",
  somewhat: "Algo seguro",
  sure: "Muy seguro",
};

/**
 * The adaptive diagnostic serves a subset of the curated 12-item bank. The
 * remaining items are kept for the adaptive selection described in T07/T08.
 */
const UI_QUESTION_COUNT = 10;

function localize(text: LocalizedText): string {
  return text.es;
}

function toQuestion(item: DiagnosticBankItem): DiagnosticQuestion {
  return {
    id: item.id,
    module: localize(item.module),
    title: localize(item.title),
    context: localize(item.context),
    code: item.code,
    options: item.options.map((option) => ({
      id: option.id,
      text: localize(option.text),
      correct: option.id === item.correctOptionId,
    })),
    ...(item.lessonSlug ? { lessonSlug: item.lessonSlug } : {}),
  };
}

export const diagnosticQuestions: DiagnosticQuestion[] = diagnosticBank
  .slice(0, UI_QUESTION_COUNT)
  .map(toQuestion);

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
