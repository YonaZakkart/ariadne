"use client";

import { useEffect, useSyncExternalStore } from "react";
import { z } from "zod";
import { progression } from "@/shared/content/progression";
import { recordAchievements } from "@/shared/domain/achievements";
import {
  type Confidence,
  canTakeFinal,
  canTakeLesson,
  EMPTY_LEARNING,
  type Evaluation,
  evaluationScore,
  finishEvaluation,
  type LearningData,
  lessonActivity,
  type Question,
  routeComplete,
  unlockedTitles,
} from "@/shared/domain/learning";
import { announceAchievementAwards } from "./achievement-events";
import { clearAllStudy } from "./study-storage";

const evidence = z.object({
  questionId: z.string(),
  lessonId: z.string(),
  correct: z.boolean(),
  confidence: z.enum(["sure", "somewhat", "guessing"]),
});
const evaluation = z.object({
  id: z.string(),
  date: z.string(),
  unit: z.number().int().min(0).max(4),
  mode: z.enum(["diagnostic", "practice", "lesson", "final"]),
  lessonId: z.string().optional(),
  answers: z.array(evidence),
  score: z.number().min(0).max(100),
});
const schema = z.object({
  name: z.string().max(20),
  photo: z.string().optional(),
  cover: z.string().optional(),
  title: z.string().optional(),
  earnedTitles: z.array(z.string()).optional(),
  activity: z
    .array(z.object({ date: z.string(), lessonId: z.string() }))
    .optional(),
  review: z.record(z.string(), z.enum(["necessary", "suggested"])).optional(),
  started: z.boolean(),
  baseline: evaluation.optional(),
  history: z.array(evaluation),
  completed: z.array(z.string()),
  viewed: z.array(z.string()),
  achievements: z.record(z.string(), z.iso.datetime()).optional(),
  engagement: z
    .object({
      invites: z.number().int().min(0).max(5),
      yoroQuestions: z.number().int().min(0),
      checklist: z.boolean(),
    })
    .optional(),
  reading: z
    .record(
      z.string(),
      z.object({
        index: z.number().int().min(0),
        furthest: z.number().int().min(0),
      }),
    )
    .optional(),
});
export const LEARNING_KEY = "ariadne.learning.v2";
let rawCache: string | null | undefined;
let cached: LearningData = EMPTY_LEARNING;
const listeners = new Set<() => void>();
function snapshot(): LearningData {
  if (typeof window === "undefined") return EMPTY_LEARNING;
  try {
    const raw = localStorage.getItem(LEARNING_KEY);
    if (raw !== rawCache) {
      rawCache = raw;
      const result = schema.safeParse(raw ? JSON.parse(raw) : EMPTY_LEARNING);
      cached = result.success ? result.data : EMPTY_LEARNING;
    }
  } catch {
    return cached;
  }
  return cached;
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
export function useLearning() {
  const data = useSyncExternalStore(subscribe, snapshot, () => EMPTY_LEARNING);
  useEffect(() => {
    const current = snapshot();
    if (current !== data) return;
    const updated = recordAchievements(progression, current);
    if (
      JSON.stringify(updated.achievements) !==
      JSON.stringify(current.achievements ?? {})
    )
      saveLearning(updated, { notify: false });
  }, [data]);
  return data;
}
export function saveLearning(
  data: LearningData,
  { notify = true }: { notify?: boolean } = {},
): boolean {
  try {
    const previous = snapshot().achievements ?? {};
    const awarded = recordAchievements(progression, data);
    const valid = schema.parse({
      ...awarded,
      earnedTitles: [
        ...new Set([
          ...(data.earnedTitles ?? []),
          ...unlockedTitles(progression, awarded),
        ]),
      ],
    });
    localStorage.setItem(LEARNING_KEY, JSON.stringify(valid));
    rawCache = undefined;
    for (const listener of listeners) listener();
    if (notify)
      announceAchievementAwards(
        Object.keys(valid.achievements ?? {}).filter((id) => !previous[id]),
      );
    return true;
  } catch {
    return false;
  }
}
export function updateProfile(
  name: string,
  photo?: string,
  cover?: string,
  title?: string,
) {
  if (!name.trim()) return false;
  const data = snapshot();
  const earned = [
    ...(data.earnedTitles ?? []),
    ...unlockedTitles(progression, data),
  ];
  const selectedTitle =
    title === undefined
      ? data.title
      : title === "" || earned.includes(title)
        ? title
        : data.title;
  return saveLearning({
    ...data,
    name: name.trim().slice(0, 20),
    photo: photo ?? data.photo,
    cover: cover ?? data.cover,
    title: selectedTitle,
  });
}

export function startFromZero() {
  const data = snapshot();
  const saved = saveLearning({
    ...data,
    activity: lessonActivity(data),
    started: true,
    baseline: undefined,
    history: [],
    review: {},
    earnedTitles: [],
    title: "",
    completed: [],
    viewed: [],
    reading: {},
  });
  if (saved) clearAllStudy();
  return saved;
}
export function markViewed(id: string) {
  const data = snapshot();
  return saveLearning({ ...data, viewed: [...new Set([...data.viewed, id])] });
}
export function submitEvaluation(
  questions: Question[],
  answers: { value: string; confidence: Confidence }[],
  unit: number,
  mode: Evaluation["mode"],
  lessonId?: string,
): Evaluation | null {
  const data = snapshot();
  if (questions.length !== answers.length || !questions.length) return null;
  // Free tests preserve the active route. Only a diagnostic after completing
  // the entire route may replace the baseline.
  const effectiveMode =
    mode === "diagnostic" && data.started && !routeComplete(progression, data)
      ? "practice"
      : mode;
  if (
    effectiveMode === "final" &&
    (!canTakeFinal(progression, data, unit) ||
      questions.length !== 20 ||
      questions.some((q) => q.unit !== unit))
  )
    return null;
  if (effectiveMode === "lesson") {
    const lesson = progression.find((l) => l.id === lessonId);
    if (!lesson || !canTakeLesson(lesson, progression, data)) return null;
  }
  const normalize = (s: string) => s.trim().replace(/\r\n/g, "\n");
  const evidence = questions.map((q, i) => ({
    questionId: q.id,
    lessonId: q.lessonId,
    correct: normalize(answers[i]?.value ?? "") === normalize(q.answer),
    confidence: answers[i]?.confidence ?? ("guessing" as const),
  }));
  const result: Evaluation = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    unit,
    mode: effectiveMode,
    lessonId,
    answers: evidence,
    score: evaluationScore(evidence),
  };
  const next = finishEvaluation(data, result);
  next.earnedTitles = [
    ...new Set([
      ...(data.earnedTitles ?? []),
      ...unlockedTitles(progression, next),
    ]),
  ];
  return saveLearning(next) ? result : null;
}

export function resetLearningProgress() {
  const data = snapshot();
  const saved = saveLearning({
    ...EMPTY_LEARNING,
    name: data.name,
    photo: data.photo,
    cover: data.cover,
    activity: lessonActivity(data),
  });
  if (saved) clearAllStudy();
  return saved;
}

export function saveReading(id: string, index: number, furthest: number) {
  const data = snapshot();
  return saveLearning({
    ...data,
    reading: { ...data.reading, [id]: { index, furthest } },
  });
}

export function recordEngagement(event: "invite" | "yoro" | "checklist") {
  const data = snapshot();
  const engagement = {
    invites: 0,
    yoroQuestions: 0,
    checklist: false,
    ...data.engagement,
  };
  if (event === "invite")
    engagement.invites = Math.min(5, engagement.invites + 1);
  if (event === "yoro") engagement.yoroQuestions++;
  if (event === "checklist") engagement.checklist = true;
  return saveLearning({ ...data, engagement });
}
