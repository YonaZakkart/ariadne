import type {
  DiagnosticAnswer,
  DiagnosticDifficulty,
  DiagnosticLevel,
  DiagnosticQuestion,
  DiagnosticRecommendation,
  DiagnosticSummary,
  LessonInfo,
  LessonSlug,
} from "./types";

export type {
  DiagnosticAnswer,
  DiagnosticLevel,
  DiagnosticQuestion,
  DiagnosticRecommendation,
  DiagnosticSummary,
} from "./types";

const TOPICS: Record<string, string> = {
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

export function levelFor(solid: number, total: number): DiagnosticLevel {
  const ratio = total === 0 ? 0 : solid / total;
  if (ratio >= 0.7) return "Avanzado";
  if (ratio >= 0.4) return "Intermedio";
  return "Básico";
}

export function summarizeDiagnostic(
  answers: readonly DiagnosticAnswer[],
  questions: readonly DiagnosticQuestion[],
  lessons: readonly LessonInfo[],
  topics: Record<string, string> = TOPICS,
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

  for (const question of questions) {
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
    const lesson = lessons.find((item) => item.slug === slug);
    if (!lesson) continue;
    recommendations.push({
      slug,
      code: lesson.code,
      module: `Módulo ${lesson.module.code} · ${lesson.module.title}`,
      title: lesson.title,
      description: lesson.description,
      topic: topics[slug] ?? slug,
      priority,
    });
  }

  // The mentor always suggests the next review lessons, even when the quiz
  // flagged fewer than three concepts.
  for (const lesson of lessons) {
    if (recommendations.length >= 3) break;
    if (!lesson.review) continue;
    if (recommendations.some((item) => item.slug === lesson.slug)) continue;
    recommendations.push({
      slug: lesson.slug,
      code: lesson.code,
      module: `Módulo ${lesson.module.code} · ${lesson.module.title}`,
      title: lesson.title,
      description: lesson.description,
      topic: topics[lesson.slug] ?? lesson.slug,
      priority: false,
    });
  }

  recommendations.sort(
    (a, b) =>
      Number(b.priority) - Number(a.priority) || a.code.localeCompare(b.code),
  );

  return {
    total: questions.length,
    correct,
    solid,
    intuitive,
    blindSpots,
    other,
    level: levelFor(solid, questions.length),
    recommendations: recommendations.slice(0, 3),
  };
}

export function isValidAnswers(
  value: unknown,
  questions: readonly DiagnosticQuestion[],
): value is DiagnosticAnswer[] {
  if (!Array.isArray(value)) return false;

  return value.every((entry) => {
    if (typeof entry !== "object" || entry === null) return false;
    const candidate = entry as Record<string, unknown>;
    const question = questions.find((item) => item.id === candidate.questionId);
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

export function nextDifficulty(
  current: DiagnosticDifficulty,
  correct: boolean,
): DiagnosticDifficulty {
  if (correct) return current === "easy" ? "medium" : "hard";
  return current === "hard" ? "medium" : "easy";
}

/**
 * Returns the next unanswered item for the adaptive diagnostic. It starts at
 * medium difficulty, moves up after a correct answer and down after a wrong
 * one, and stops after `maxItems`. If the requested difficulty is exhausted,
 * it falls back to any unanswered item.
 */
export function nextAdaptiveQuestion(
  questions: readonly DiagnosticQuestion[],
  answers: readonly DiagnosticAnswer[],
  options: { start?: DiagnosticDifficulty; maxItems?: number } = {},
): DiagnosticQuestion | null {
  const maxItems = options.maxItems ?? 5;
  if (answers.length >= maxItems) return null;

  let difficulty = options.start ?? "medium";

  for (const answer of answers) {
    const question = questions.find((item) => item.id === answer.questionId);
    if (!question) continue;
    const option = question.options.find(
      (candidate) => candidate.id === answer.optionId,
    );
    difficulty = nextDifficulty(difficulty, option?.correct ?? false);
  }

  const unanswered = questions.filter(
    (question) => !answers.some((answer) => answer.questionId === question.id),
  );

  return (
    unanswered.find((question) => question.difficulty === difficulty) ??
    unanswered[0] ??
    null
  );
}
