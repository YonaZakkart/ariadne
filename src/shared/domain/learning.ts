import { achievements, earnedAchievementIds } from "./achievements";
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
  mode: "diagnostic" | "practice" | "lesson" | "final";
  lessonId?: string;
  answers: Evidence[];
  score: number;
}
export interface LearningData {
  name: string;
  photo?: string;
  cover?: string;
  title?: string;
  earnedTitles?: string[];
  activity?: { date: string; lessonId: string }[];
  review?: Record<string, "necessary" | "suggested">;
  started: boolean;
  baseline?: Evaluation;
  history: Evaluation[];
  completed: string[];
  viewed: string[];
  achievements?: Record<string, string>;
  engagement?: { invites: number; yoroQuestions: number; checklist: boolean };
  reading?: Record<string, { index: number; furthest: number }>;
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
  const pool = bank.filter((q) => q.unit > 0 && q.unit <= unit);
  // Reserve most questions for the selected unit and revisit prerequisite units.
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
  const selected: Question[] = [];
  // Cover each topic before drawing a second item from a topic.
  for (const id of shuffle(primary)
    .map((q) => q.lessonId)
    .filter((id, index, ids) => ids.indexOf(id) === index)) {
    const question = shuffle(primary.filter((q) => q.lessonId === id))[0];
    if (question && selected.length < count - extra) selected.push(question);
  }
  selected.push(
    ...shuffle(primary.filter((q) => !selected.includes(q))).slice(
      0,
      count - extra - selected.length,
    ),
  );
  return shuffle([...selected, ...shuffle(secondary).slice(0, extra)]);
}
export function learningMap(
  lessons: readonly Lesson[],
  data: LearningData,
): Record<string, LearningStatus> {
  const states: Record<string, LearningStatus> = {};
  const unit = data.baseline?.unit ?? 1;
  for (const lesson of lessons)
    states[lesson.id] =
      data.baseline && lesson.unit < unit ? "handled" : "locked";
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
  for (const [id, status] of Object.entries(data.review ?? {}))
    states[id] = status;
  const activeUnit =
    [0, 1, 2, 3, 4].find(
      (number) =>
        lessons.some((l) => l.unit === number && states[l.id] !== "handled") ||
        (number > 0 && !unitPassed(data, number)),
    ) ?? 5;
  const pending = lessons.filter(
    (l) => l.unit === activeUnit && states[l.id] !== "handled",
  );
  if (
    !pending.some(
      (l) => states[l.id] === "necessary" || states[l.id] === "suggested",
    )
  ) {
    const first = pending[0];
    if (first) states[first.id] = "available";
  }
  for (const lesson of lessons) {
    if (lesson.unit > activeUnit && states[lesson.id] !== "handled")
      states[lesson.id] = "locked";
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
  const accessibleUnit = currentLearningUnit(lessons, data);
  return (
    lesson.ready &&
    (handled ||
      (lesson.unit === accessibleUnit &&
        learningRoute(lessons, data)[0]?.id === lesson.id)) &&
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
      review: {},
      activity: lessonActivity(data),
      completed: [],
      viewed: [],
    };
  const review = { ...data.review };
  if (result.mode === "final") {
    for (const answer of result.answers) {
      if (!answer.correct || answer.confidence !== "sure") {
        const status =
          !answer.correct && answer.confidence === "sure"
            ? "necessary"
            : "suggested";
        if (review[answer.lessonId] !== "necessary")
          review[answer.lessonId] = status;
      }
    }
  }
  if (result.mode === "lesson" && result.lessonId && result.score >= 70)
    delete review[result.lessonId];
  const activity = [...lessonActivity(data)];
  if (result.mode === "lesson" && result.lessonId && result.score >= 70) {
    const date = localDay(new Date(result.date));
    if (
      !activity.some((a) => a.date === date && a.lessonId === result.lessonId)
    )
      activity.push({ date, lessonId: result.lessonId });
  }
  return {
    ...data,
    review,
    activity,
    history: [...data.history, result],
    completed:
      result.mode === "lesson" && result.lessonId && result.score >= 70
        ? [...new Set([...data.completed, result.lessonId])]
        : data.completed,
  };
}
export function learningStats(data: LearningData) {
  const attempts = data.history.filter(
    (e) => e.mode === "lesson" || e.mode === "final",
  );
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

export function unitPassed(data: LearningData, unit: number): boolean {
  return data.history.some(
    (e) => e.mode === "final" && e.unit === unit && e.score >= 70,
  );
}
export function currentLearningUnit(
  lessons: readonly Lesson[],
  data: LearningData,
): number {
  const states = learningMap(lessons, data);
  return (
    [0, 1, 2, 3, 4].find(
      (unit) =>
        lessons.some((l) => l.unit === unit && states[l.id] !== "handled") ||
        (unit > 0 && !unitPassed(data, unit)),
    ) ?? 5
  );
}
export function canTakeFinal(
  lessons: readonly Lesson[],
  data: LearningData,
  unit: number,
): boolean {
  const states = learningMap(lessons, data);
  return (
    data.started &&
    Number.isInteger(unit) &&
    lessons.some((l) => l.unit === unit) &&
    unit >= 1 &&
    unit <= 4 &&
    unit <= currentLearningUnit(lessons, data) &&
    lessons
      .filter((l) => l.unit === unit)
      .every((l) => states[l.id] === "handled")
  );
}
export function routeComplete(
  lessons: readonly Lesson[],
  data: LearningData,
): boolean {
  return data.started && currentLearningUnit(lessons, data) === 5;
}
export const simpleTitles = [
  { id: "new-python", es: "Nuevo en Python", en: "New to Python" },
  { id: "enthusiast", es: "Entusiasta de Python", en: "Python Enthusiast" },
  { id: "companion", es: "Compañero de ruta", en: "Learning Companion" },
];
export const learningTitles = [
  {
    id: "unit-1",
    es: "Principiante en Python",
    en: "Python Beginner",
    requirement: 1,
  },
  {
    id: "unit-2",
    es: "Explorador de Python",
    en: "Python Explorer",
    requirement: 2,
  },
  {
    id: "unit-3",
    es: "Especialista en Python",
    en: "Python Specialist",
    requirement: 3,
  },
  {
    id: "unit-4",
    es: "Experto en Python",
    en: "Python Expert",
    requirement: 4,
  },
  {
    id: "graduate",
    es: "Python Professional",
    en: "Python Professional",
    requirement: 70,
  },
  {
    id: "master",
    es: "Maestro de Python",
    en: "Python Master",
    requirement: 90,
  },
];
export function unlockedTitles(
  lessons: readonly Lesson[],
  data: LearningData,
): string[] {
  const states = learningMap(lessons, data);
  const finals = data.history.filter(
    (e) => (e.mode === "final" || e.mode === "lesson") && e.score >= 70,
  );
  const average = finals.length
    ? finals.reduce((sum, e) => sum + e.score, 0) / finals.length
    : 0;
  const earned = new Set(earnedAchievementIds(lessons, data));
  const simple = [
    ["introduction", "new-python"],
    ["three-perfect", "enthusiast"],
    ["invite-two", "companion"],
  ]
    .filter(([achievement]) => earned.has(achievement ?? ""))
    .map(([, title]) => title as string);
  const unitRequirements: Record<number, boolean> = {
    1: earned.has("first-perfect"),
    2: earned.has("lessons-10") && earned.has("three-perfect"),
    3: earned.size >= 12,
    4: earned.has("steady-eighty") && earned.has("lessons-20"),
  };
  return [
    ...simple,
    ...learningTitles
      .filter((title) => {
        if (title.requirement <= 4)
          return (
            unitPassed(data, title.requirement) &&
            unitRequirements[title.requirement] &&
            lessons
              .filter((l) => l.unit === title.requirement)
              .every((l) => states[l.id] === "handled")
          );
        if (title.id === "master")
          return average >= 90 && earned.size === achievements.length;
        return routeComplete(lessons, data) && average >= 70;
      })
      .map((title) => title.id),
  ];
}
export function localDay(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function activityStats(data: LearningData, now = new Date()) {
  const activity = lessonActivity(data);
  const days = new Set(activity.map((a) => a.date));
  const cursor = new Date(now);
  if (!days.has(localDay(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(localDay(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  const monday = new Date(now);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(date.getDate() + i);
    const key = localDay(date);
    return { date: key, count: activity.filter((a) => a.date === key).length };
  });
  return { streak, week };
}

/** Recover manual completions recorded before the activity chart existed. */
export function lessonActivity(
  data: LearningData,
): { date: string; lessonId: string }[] {
  if (data.activity) return data.activity;
  const entries = new Map<string, { date: string; lessonId: string }>();
  for (const evaluation of data.history) {
    if (
      evaluation.mode !== "lesson" ||
      !evaluation.lessonId ||
      evaluation.score < 70
    )
      continue;
    const date = new Date(evaluation.date);
    if (Number.isNaN(date.getTime())) continue;
    const day = localDay(date);
    entries.set(`${day}/${evaluation.lessonId}`, {
      date: day,
      lessonId: evaluation.lessonId,
    });
  }
  return [...entries.values()];
}
