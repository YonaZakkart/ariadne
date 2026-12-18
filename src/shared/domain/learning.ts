export type Language = "es" | "en";
export type Localized = Record<Language, string>;
export type Confidence = "sure" | "somewhat" | "guessing";
export type LearningStatus =
  | "handled"
  | "suggested"
  | "necessary"
  | "locked"
  | "available";
export interface Lesson {
  id: string;
  unit: number;
  title: Localized;
  description: Localized;
  mix: Record<"T" | "R" | "C", number>;
  prerequisites: string[];
  ready: boolean;
}
export interface Question {
  id: string;
  lessonId: string;
  unit: number;
  kind: "T" | "R" | "C";
  prompt: Localized;
  code?: string;
  options?: string[];
  answer: string;
  explanation: Localized;
}
export interface Evidence {
  questionId: string;
  lessonId: string;
  correct: boolean;
  confidence: Confidence;
}
export interface Evaluation {
  id: string;
  date: string;
  unit: number;
  mode: "diagnostic" | "practice" | "lesson";
  lessonId?: string;
  answers: Evidence[];
  score: number;
}
export interface LearningData {
  name: string;
  photo?: string;
  started: boolean;
  baseline?: Evaluation;
  history: Evaluation[];
  completed: string[];
  viewed: string[];
}
export const EMPTY_LEARNING: LearningData = {
  name: "",
  started: false,
  history: [],
  completed: [],
  viewed: [],
};
export function evidenceScore(
  answer: Pick<Evidence, "correct" | "confidence">,
): number {
  const value = { sure: 1, somewhat: 0.8, guessing: 0.6 }[answer.confidence];
  return answer.correct ? value : 1 - value;
}
export function evaluationScore(answers: Evidence[]): number {
  return answers.length
    ? Math.round(
        (1000 * answers.reduce((sum, a) => sum + evidenceScore(a), 0)) /
          answers.length,
      ) / 10
    : 0;
}
export function sampleQuestions(
  bank: readonly Question[],
  unit: number,
  count: number,
  random = Math.random,
): Question[] {
  const pool = bank.filter(
    (q) => q.unit === unit || (unit === 2 && q.unit === 1),
  );
  // Reserve most questions for the selected unit; beginners also revisit fundamentals.
  const primary = pool.filter((q) => q.unit === unit);
  const secondary = pool.filter((q) => q.unit !== unit);
  function shuffle(items: Question[]) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j] as Question, copy[i] as Question];
    }
    return copy;
  }
  const extra = secondary.length ? Math.floor(count / 5) : 0;
  return shuffle([
    ...shuffle(primary).slice(0, count - extra),
    ...shuffle(secondary).slice(0, extra),
  ]);
}
export function learningMap(
  lessons: readonly Lesson[],
  data: LearningData,
): Record<string, LearningStatus> {
  const states: Record<string, LearningStatus> = {};
  const unit = data.baseline?.unit ?? 1;
  for (const lesson of lessons)
    states[lesson.id] = lesson.unit < unit ? "handled" : "locked";
  const rank = { handled: 0, suggested: 1, necessary: 2 };
  function mark(id: string, status: "handled" | "suggested" | "necessary") {
    const current = states[id];
    if (
      !(
        current === "necessary" ||
        (current === "suggested" && rank[status] < 1)
      )
    )
      states[id] = status;
  }
  for (const answer of data.baseline?.answers ?? []) {
    mark(
      answer.lessonId,
      answer.correct && answer.confidence === "sure" ? "handled" : "necessary",
    );
    if (!answer.correct) {
      const seen = new Set<string>();
      const visit = (id: string) => {
        if (seen.has(id)) return;
        seen.add(id);
        for (const parent of lessons.find((l) => l.id === id)?.prerequisites ??
          []) {
          mark(parent, "suggested");
          visit(parent);
        }
      };
      visit(answer.lessonId);
    }
  }
  for (const id of data.completed) states[id] = "handled";
  const necessaryCount = lessons.filter(
    (l) => states[l.id] === "necessary",
  ).length;
  let slots = Math.max(0, 1 - necessaryCount);
  for (const lesson of lessons) {
    if (slots === 0) break;
    if (lesson.unit <= unit && states[lesson.id] === "locked") {
      states[lesson.id] = "available";
      slots -= 1;
    }
  }
  // The next unit opens only once every lesson of the current unit is handled.
  for (const lesson of lessons) {
    if (lesson.unit > unit && states[lesson.id] === "locked") {
      const firstOfUnit = lessons.find((l) => l.unit === lesson.unit);
      const previousUnitLessons = lessons.filter(
        (l) => l.unit === lesson.unit - 1,
      );
      if (
        firstOfUnit?.id === lesson.id &&
        previousUnitLessons.every((l) => states[l.id] === "handled")
      )
        states[lesson.id] = "available";
    }
  }
  return states;
}
export function learningRoute(
  lessons: readonly Lesson[],
  data: LearningData,
): Lesson[] {
  const states = learningMap(lessons, data);
  const priority = {
    necessary: 0,
    suggested: 1,
    available: 2,
    locked: 3,
    handled: 4,
  };
  return lessons
    .filter((l) => states[l.id] !== "handled")
    .sort(
      (a, b) =>
        a.unit - b.unit ||
        priority[states[a.id] ?? "locked"] -
          priority[states[b.id] ?? "locked"] ||
        Number(a.id.split(".")[1]) - Number(b.id.split(".")[1]),
    );
}
export function canTakeLesson(
  lesson: Lesson,
  lessons: readonly Lesson[],
  data: LearningData,
): boolean {
  const handled = learningMap(lessons, data)[lesson.id] === "handled";
  return (
    lesson.ready &&
    (handled || learningRoute(lessons, data)[0]?.id === lesson.id) &&
    (handled ||
      !data.history.some((e) => e.lessonId === lesson.id && e.score < 70) ||
      data.viewed.includes(lesson.id))
  );
}
export function finishEvaluation(
  data: LearningData,
  result: Evaluation,
): LearningData {
  if (result.mode === "diagnostic")
    return {
      ...data,
      started: true,
      baseline: result,
      history: [result],
      completed: [],
      viewed: [],
    };
  return {
    ...data,
    history: [...data.history, result],
    completed:
      result.mode === "lesson" && result.lessonId && result.score >= 70
        ? [...new Set([...data.completed, result.lessonId])]
        : data.completed,
  };
}
export function learningStats(data: LearningData) {
  const attempts = data.history.filter((e) => e.mode === "lesson");
  const passed = attempts.filter((e) => e.score >= 70);
  const average = (items: Evaluation[]) =>
    items.length
      ? Math.round(items.reduce((s, e) => s + e.score, 0) / items.length)
      : 0;
  const counts = new Map<string, number>();
  for (const e of attempts)
    if (e.lessonId) counts.set(e.lessonId, (counts.get(e.lessonId) ?? 0) + 1);
  return {
    completed: data.completed.length,
    passedAverage: average(passed),
    average: average(attempts),
    mostAttempts: [...counts]
      .filter(([, n]) => n >= 2)
      .sort((a, b) => b[1] - a[1])[0],
    best: [...attempts].sort(
      (a, b) => b.score - a.score || b.date.localeCompare(a.date),
    )[0],
  };
}
