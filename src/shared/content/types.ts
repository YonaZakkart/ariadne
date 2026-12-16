import type { LessonSlug, LocalizedText } from "@/shared/domain/types";

export type { LessonSlug, LocalizedText };

export interface ContentReference {
  title: LocalizedText;
  url: string;
}

export interface Concept {
  id: number;
  slug: string;
  title: LocalizedText;
  baseExplanation: LocalizedText;
  references: ContentReference[];
  prerequisites: number[];
  goalTags: string[];
  lessonSlug: LessonSlug;
}

export type DiagnosticDifficulty = "easy" | "medium" | "hard";

export interface DiagnosticCodeSample {
  filename: string;
  language?: string;
  source: string;
}

export interface DiagnosticBankOption {
  id: string;
  text: LocalizedText;
}

export interface DiagnosticBankItem {
  id: string;
  difficulty: DiagnosticDifficulty;
  conceptId: number;
  module: LocalizedText;
  title: LocalizedText;
  context: LocalizedText;
  code: DiagnosticCodeSample;
  options: DiagnosticBankOption[];
  correctOptionId: string;
  misconceptionOnFail: string;
  explanation: LocalizedText;
  lessonSlug?: LessonSlug;
}

export interface Misconception {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  conceptId: number;
  prerequisiteConcepts: number[];
}

export type CachedExerciseFormat =
  | "mcq"
  | "predict_output"
  | "open_explanation"
  | "code_write";

export interface CachedRubricCriterion {
  id: string;
  criterion: string;
  weight: number;
}

/** Same shape as `exerciseSchema` in `src/ai/schemas.ts`. */
export interface CachedExercise {
  id: string;
  conceptId: number;
  format: CachedExerciseFormat;
  prompt: string;
  options?: string[];
  correct?: string;
  referenceAnswer: string;
  rubric: CachedRubricCriterion[];
  allowedMisconceptions: string[];
}

/** A hand-reviewed unit, served when no provider can generate one. */
export interface CachedUnit {
  conceptId: number;
  locale: "es" | "en";
  explanation: string;
  exerciseA: CachedExercise;
  exerciseB: CachedExercise;
  reviewedBy: string;
  reviewedAt: string;
}

export interface LessonsCacheFile {
  version: number;
  generatedAt: string | null;
  entries: CachedUnit[];
}
