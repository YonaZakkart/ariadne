import { allLessons, findLessonBySlug } from "@/content/curriculum";
import {
  type DiagnosticAnswer,
  diagnosticQuestions,
  type LessonSlug,
} from "@/content/diagnostic";

export type DiagnosticLevel = "Básico" | "Intermedio" | "Avanzado";

export interface DiagnosticRecommendation {
  slug: LessonSlug;
  code: string;
  module: string;
  title: string;
  description: string;
  topic: string;
  priority: boolean;
}

const TOPICS: Record<LessonSlug, string> = {
  "tipos-primitivos": "identidad y tipos primitivos",
  mutabilidad: "mutabilidad de referencias",
  "tuplas-hashables": "elementos hashables en tuplas",
  comprensiones: "evaluación perezosa",
  "ambito-legb": "ámbitos y cierres léxicos",
  decoradores: "decoradores y contexto",
  descriptores: "descriptores y metaclases",
  "asyncio-gil": "concurrencia y GIL",
  "tipado-protocol": "tipado estructural",
};

export interface DiagnosticSummary {
  total: number;
  correct: number;
  solid: number;
  intuitive: number;
  blindSpots: number;
  other: number;
  level: DiagnosticLevel;
  recommendations: DiagnosticRecommendation[];
}

function levelFor(solid: number, total: number): DiagnosticLevel {
  const ratio = total === 0 ? 0 : solid / total;
  if (ratio >= 0.7) return "Avanzado";
  if (ratio >= 0.4) return "Intermedio";
  return "Básico";
}

export function summarizeDiagnostic(
  answers: DiagnosticAnswer[],
): DiagnosticSummary {
  const answersByQuestion = new Map(
    answers.map((answer) => [answer.questionId, answer]),
  );

  let correct = 0;
  let solid = 0;
  let intuitive = 0;
  let blindSpots = 0;
  let other = 0;

  const flagged = new Map<LessonSlug, boolean>();

  for (const question of diagnosticQuestions) {
    const answer = answersByQuestion.get(question.id);
    if (!answer) continue;

    const option = question.options.find(
      (candidate) => candidate.id === answer.optionId,
    );
    if (!option) continue;

    if (option.correct) {
      correct += 1;
      if (answer.confidence === "sure") solid += 1;
      else intuitive += 1;
    } else if (answer.confidence === "sure") {
      blindSpots += 1;
    } else {
      other += 1;
    }

    const needsReview =
      (option.correct && answer.confidence !== "sure") ||
      (!option.correct && answer.confidence === "sure");

    if (needsReview && question.lessonSlug) {
      const priority = !option.correct && answer.confidence === "sure";
      flagged.set(
        question.lessonSlug,
        (flagged.get(question.lessonSlug) ?? false) || priority,
      );
    }
  }

  const recommendations: DiagnosticRecommendation[] = [];

  for (const [slug, priority] of flagged) {
    const lesson = findLessonBySlug(slug);
    if (!lesson) continue;
    recommendations.push({
      slug,
      code: lesson.code,
      module: `Módulo ${lesson.module.code} · ${lesson.module.title}`,
      title: lesson.title,
      description: lesson.description,
      topic: TOPICS[slug],
      priority,
    });
  }

  // The mentor always suggests the next review lessons, even when the quiz
  // flagged fewer than three concepts.
  for (const lesson of allLessons) {
    if (recommendations.length >= 3) break;
    if (!lesson.review) continue;
    if (recommendations.some((item) => item.slug === lesson.slug)) continue;
    recommendations.push({
      slug: lesson.slug,
      code: lesson.code,
      module: `Módulo ${lesson.module.code} · ${lesson.module.title}`,
      title: lesson.title,
      description: lesson.description,
      topic: TOPICS[lesson.slug],
      priority: false,
    });
  }

  recommendations.sort(
    (a, b) =>
      Number(b.priority) - Number(a.priority) || a.code.localeCompare(b.code),
  );

  return {
    total: diagnosticQuestions.length,
    correct,
    solid,
    intuitive,
    blindSpots,
    other,
    level: levelFor(solid, diagnosticQuestions.length),
    recommendations: recommendations.slice(0, 3),
  };
}

export function isValidAnswers(value: unknown): value is DiagnosticAnswer[] {
  if (!Array.isArray(value)) return false;

  return value.every((entry) => {
    if (typeof entry !== "object" || entry === null) return false;
    const candidate = entry as Record<string, unknown>;
    const question = diagnosticQuestions.find(
      (item) => item.id === candidate.questionId,
    );
    if (!question) return false;
    if (!question.options.some((option) => option.id === candidate.optionId))
      return false;
    return (
      candidate.confidence === "guessing" ||
      candidate.confidence === "somewhat" ||
      candidate.confidence === "sure"
    );
  });
}
