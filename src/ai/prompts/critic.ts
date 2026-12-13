import type { Locale } from "@/lib/locale";

import type { Exercise } from "../schemas";
import {
  assertPromptBudget,
  formatList,
  languageName,
  type PromptPayload,
} from "./shared";

export interface CriticPromptInput {
  conceptTitle: string;
  exercise: Exercise;
  studentAnswer: string;
  locale: Locale;
}

const MAX_ANSWER_CHARS = 1200;

export function buildCriticPrompt(input: CriticPromptInput): PromptPayload {
  const language = languageName(input.locale);
  const answer = input.studentAnswer.slice(0, MAX_ANSWER_CHARS);
  const truncated = input.studentAnswer.length > MAX_ANSWER_CHARS;
  const rubric = input.exercise.rubric
    .map(
      (criterion) =>
        `- ${criterion.id} (weight ${criterion.weight}): ${criterion.criterion}`,
    )
    .join("\n");

  const system = [
    "You are the Critic for Ariadne, a Python learning app.",
    "Grade the student answer criterion by criterion. Do not execute code.",
    "Return one JSON object with exactly these keys: correct, score, misconception, feedback, criterionScores.",
    "",
    "Rules:",
    `- Write the feedback in ${language}.`,
    "- criterionScores must contain one entry per rubric criterion, with its id and whether it was met.",
    "- misconception must be one of the allowed labels or null.",
    "- score is between 0 and 1.",
    "- correct is a boolean; the server derives the final value from the rubric.",
    "- Do not include personal data or stack traces.",
  ].join("\n");

  const prompt = [
    `Concept: ${input.conceptTitle}`,
    `Exercise (${input.exercise.format}):\n${input.exercise.prompt}`,
    `Reference answer:\n${input.exercise.referenceAnswer}`,
    `Rubric:\n${rubric}`,
    `Allowed misconception labels: ${formatList(input.exercise.allowedMisconceptions)}`,
    `Student answer${truncated ? " (truncated)" : ""}:\n${answer}`,
  ].join("\n\n");

  return assertPromptBudget({ system, prompt });
}
