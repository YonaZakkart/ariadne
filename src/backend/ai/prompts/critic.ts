import type { Locale } from "@/frontend/shared/lib/locale";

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
  /** Human-readable text for each allowed label, in the active language. */
  misconceptionLabels?: readonly { id: string; label: string }[];
}

const MAX_ANSWER_CHARS = 1200;

function describeLabels(input: CriticPromptInput): string {
  const ids = input.exercise.allowedMisconceptions;
  if (ids.length === 0) return formatList(ids);
  return ids
    .map((id) => {
      const label = input.misconceptionLabels?.find((item) => item.id === id);
      return label ? `- ${id}: ${label.label}` : `- ${id}`;
    })
    .join("\n");
}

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
    "- Check every claim against the reference answer. A criterion with a false claim is not met, even if the rest is right.",
    "- If a false claim matches an allowed misconception, return its id in misconception; otherwise null.",
    "- misconception must be one of the allowed label ids or null.",
    "- score is between 0 and 1.",
    "- correct is a boolean; the server derives the final value from the rubric.",
    "- Do not include personal data or stack traces.",
  ].join("\n");

  const prompt = [
    `Concept: ${input.conceptTitle}`,
    `Exercise (${input.exercise.format}):\n${input.exercise.prompt}`,
    `Reference answer:\n${input.exercise.referenceAnswer}`,
    `Rubric:\n${rubric}`,
    `Allowed misconception labels:\n${describeLabels(input)}`,
    `Student answer${truncated ? " (truncated)" : ""}:\n${answer}`,
  ].join("\n\n");

  return assertPromptBudget({ system, prompt });
}
