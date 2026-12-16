import type { Locale } from "@/frontend/shared/lib/locale";
import type { GoalTag } from "@/shared/domain/types";

import {
  assertPromptBudget,
  formatList,
  languageName,
  type PromptPayload,
} from "./shared";

export interface ProfilePromptInput {
  goalText: string;
  diagnostic: { correct: number; total: number; blindSpots: number };
  locale: Locale;
  allowedGoalTags: readonly GoalTag[];
}

export function buildProfilePrompt(input: ProfilePromptInput): PromptPayload {
  const language = languageName(input.locale);

  const system = [
    "You classify a learning goal for Ariadne, a Python learning app.",
    "Return one JSON object with exactly these keys: goalTag, summary.",
    "",
    "Rules:",
    `- goalTag must be one of: ${formatList(input.allowedGoalTags)}.`,
    `- summary is one sentence in ${language}, at most 30 words, about the starting point.`,
    "- Do not ask for or include personal data.",
  ].join("\n");

  const prompt = [
    `Goal text: ${input.goalText}`,
    `Diagnostic: ${input.diagnostic.correct} correct out of ${input.diagnostic.total}; ${input.diagnostic.blindSpots} blind spots.`,
  ].join("\n\n");

  return assertPromptBudget({ system, prompt });
}
