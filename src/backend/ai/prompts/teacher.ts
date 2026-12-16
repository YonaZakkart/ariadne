import type { Locale } from "@/frontend/shared/lib/locale";
import type {
  GoalTag,
  LocalizedText,
  SessionLevel,
} from "@/shared/domain/types";

import {
  assertPromptBudget,
  formatList,
  languageName,
  type PromptPayload,
} from "./shared";

export interface TeacherConcept {
  id: number;
  title: LocalizedText;
  baseExplanation: LocalizedText;
  references: readonly { title: LocalizedText; url: string }[];
}

export interface TeacherPromptInput {
  concept: TeacherConcept;
  level: SessionLevel;
  goalTag: GoalTag;
  locale: Locale;
  readingMode: boolean;
  plainLanguage: boolean;
  recentMisconceptions: readonly string[];
  allowedMisconceptions: readonly string[];
}

export function buildTeacherPrompt(input: TeacherPromptInput): PromptPayload {
  const language = languageName(input.locale);
  const references = input.concept.references
    .map((reference) => `- ${reference.title[input.locale]}: ${reference.url}`)
    .join("\n");

  const system = [
    "You are the Teacher and Examiner for Ariadne, a Python learning app.",
    "You adapt curated material; you never invent a syllabus.",
    "Return one JSON object with exactly these keys: explanation, exerciseA, exerciseB.",
    "",
    "Rules:",
    `- Write the explanation and both exercises in ${language}.`,
    "- The explanation must be 2 to 4 short paragraphs, at most 180 words, based only on the curated explanation.",
    "- exerciseA is deterministic: format mcq or predict_output.",
    "- exerciseB is open: format open_explanation or code_write.",
    "- The two exercises must use different formats.",
    "- Each exercise has: id, conceptId, format, prompt, options (exactly four for mcq), correct (for mcq and predict_output), referenceAnswer, rubric and allowedMisconceptions.",
    "- The rubric has 2 to 4 criteria; each has an id, a criterion and a weight between 0 and 1.",
    "- For mcq, correct must be one of the four options.",
    "- predict_output shows a short snippet that runs without errors; correct is its exact printed output and options is null.",
    "- options is null for every format except mcq; correct is null for open formats.",
    "- allowedMisconceptions must be a subset of the labels provided below.",
    "- Do not include personal data, external links or topics outside the concept.",
    "- Reading mode: short paragraphs and no uppercase words.",
    "- Plain language: sentences of at most 15 words and one technical term per paragraph.",
  ].join("\n");

  const prompt = [
    `Concept: ${input.concept.title[input.locale]} (id ${input.concept.id})`,
    `Curated explanation:\n${input.concept.baseExplanation[input.locale]}`,
    `References:\n${references || "none"}`,
    `Student level: ${input.level}`,
    `Goal tag: ${input.goalTag}`,
    `Reading mode: ${input.readingMode ? "on" : "off"}`,
    `Plain language: ${input.plainLanguage ? "on" : "off"}`,
    `Recent misconceptions: ${formatList(input.recentMisconceptions)}`,
    `Allowed misconception labels: ${formatList(input.allowedMisconceptions)}`,
    `Use id "A-${input.concept.id}" for exerciseA and "B-${input.concept.id}" for exerciseB.`,
  ].join("\n\n");

  return assertPromptBudget({ system, prompt });
}

export type LessonPromptInput = Omit<
  TeacherPromptInput,
  "allowedMisconceptions"
>;

/**
 * Plain-text explanation for the streaming lesson endpoint. The exercises are
 * generated separately, in parallel, with `buildTeacherPrompt`.
 */
export function buildLessonPrompt(input: LessonPromptInput): PromptPayload {
  const language = languageName(input.locale);

  const system = [
    "You are the Teacher for Ariadne, a Python learning app.",
    "You adapt curated material; you never invent a syllabus.",
    "",
    "Rules:",
    `- Write in ${language}, as plain text with inline code in backticks.`,
    "- 2 to 4 short paragraphs, at most 180 words, based only on the curated explanation.",
    "- No headings, no lists, no links, no questions to the student and no exercises.",
    "- If the student has recent misconceptions, address them without naming them as labels.",
    "- Reading mode: short paragraphs and no uppercase words.",
    "- Plain language: sentences of at most 15 words and one technical term per paragraph.",
  ].join("\n");

  const prompt = [
    `Concept: ${input.concept.title[input.locale]} (id ${input.concept.id})`,
    `Curated explanation:\n${input.concept.baseExplanation[input.locale]}`,
    `Student level: ${input.level}`,
    `Goal tag: ${input.goalTag}`,
    `Reading mode: ${input.readingMode ? "on" : "off"}`,
    `Plain language: ${input.plainLanguage ? "on" : "off"}`,
    `Recent misconceptions: ${formatList(input.recentMisconceptions)}`,
  ].join("\n\n");

  return assertPromptBudget({ system, prompt });
}
