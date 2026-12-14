import type { Exercise } from "@/ai/schemas";
import { conceptById } from "@/content/concepts";
import type { Concept } from "@/content/types";
import type { GoalTag, SessionLevel } from "@/domain/types";
import { fillTemplate, getApiCopy } from "@/i18n/api";
import type { PublicExercise } from "@/lib/api-contract";
import type { Locale } from "@/lib/locale";

export function findConcept(raw: string): Concept | undefined {
  if (!/^\d+$/.test(raw)) return undefined;
  return conceptById.get(Number(raw));
}

export function toPublicExercise(exercise: Exercise): PublicExercise {
  const { id, conceptId, format, prompt, options } = exercise;
  return options
    ? { id, conceptId, format, prompt, options }
    : { id, conceptId, format, prompt };
}

/** Last-resort lesson: the curated explanation and its references. */
export function staticLesson(concept: Concept, locale: Locale): string {
  const copy = getApiCopy(locale).unit;
  const references = concept.references
    .map((reference) => `- ${reference.title[locale]}: ${reference.url}`)
    .join("\n");
  return `${concept.baseExplanation[locale]}\n\n${copy.references}:\n${references}`;
}

export function learnerContext(session: {
  profile: { goalTag: GoalTag; level: SessionLevel } | null;
}): { goalTag: GoalTag; level: SessionLevel } {
  return {
    goalTag: session.profile?.goalTag ?? "general",
    level: session.profile?.level ?? "beginner",
  };
}

export function limitMessage(
  reason: "session" | "daily",
  locale: Locale,
): string {
  const copy = getApiCopy(locale).unit;
  return reason === "session" ? copy.limitSession : copy.limitDaily;
}

export { fillTemplate };
