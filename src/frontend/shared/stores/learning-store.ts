"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import { progression } from "@/shared/content/progression";
import {
  type Confidence,
  canTakeLesson,
  EMPTY_LEARNING,
  type Evaluation,
  evaluationScore,
  finishEvaluation,
  type LearningData,
  type Question,
} from "@/shared/domain/learning";

const evidence = z.object({
  questionId: z.string(),
  lessonId: z.string(),
  correct: z.boolean(),
  confidence: z.enum(["sure", "somewhat", "guessing"]),
});
const evaluation = z.object({
  id: z.string(),
  date: z.string(),
  unit: z.number().int().min(1).max(4),
  mode: z.enum(["diagnostic", "practice", "lesson"]),
  lessonId: z.string().optional(),
  answers: z.array(evidence),
  score: z.number().min(0).max(100),
});
const schema = z.object({
  name: z.string().max(20),
  photo: z.string().optional(),
  started: z.boolean(),
  baseline: evaluation.optional(),
  history: z.array(evaluation),
  completed: z.array(z.string()),
  viewed: z.array(z.string()),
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
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY_LEARNING);
}
export function saveLearning(data: LearningData): boolean {
  try {
    const valid = schema.parse(data);
    localStorage.setItem(LEARNING_KEY, JSON.stringify(valid));
    rawCache = undefined;
    for (const listener of listeners) listener();
    return true;
  } catch {
    return false;
  }
}
export function updateProfile(name: string, photo?: string) {
  if (!name.trim()) return false;
  return saveLearning({
    ...snapshot(),
    name: name.trim().slice(0, 20),
    photo: photo ?? snapshot().photo,
  });
}
export function startFromZero() {
  return saveLearning({
    ...snapshot(),
    started: true,
    baseline: undefined,
    history: [],
    completed: [],
    viewed: [],
  });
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
  // Once the map is defined, a diagnostic run is just a unit test: it must
  // never regenerate the map or wipe progress.
  const effectiveMode =
    mode === "diagnostic" && data.started ? "practice" : mode;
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
  return saveLearning(finishEvaluation(data, result)) ? result : null;
}
