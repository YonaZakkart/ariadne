export type LessonSlug =
  | "tipos-primitivos"
  | "mutabilidad"
  | "tuplas-hashables"
  | "comprensiones"
  | "ambito-legb"
  | "decoradores"
  | "descriptores"
  | "asyncio-gil"
  | "tipado-protocol";

export interface LocalizedText {
  es: string;
  en: string;
}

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

export type CachedExerciseFormat = "mcq" | "predict_output";

export interface CachedLessonExercise {
  id: string;
  format: CachedExerciseFormat;
  prompt: LocalizedText;
  options?: LocalizedText[];
  expectedAnswer: string;
}

export interface CachedLesson {
  conceptId: number;
  locale: "es" | "en";
  title: string;
  body: string;
  exercises: CachedLessonExercise[];
  reviewedBy: string;
  reviewedAt: string;
}

export interface LessonsCacheFile {
  version: number;
  generatedAt: string | null;
  entries: CachedLesson[];
}
