import { threadTo } from "./thread";
import type {
  Concept,
  MasteryStatus,
  MentorDecision,
  MentorInput,
} from "./types";

function nameOf(
  concepts: readonly Concept[],
  id: number,
  locale: "es" | "en",
): string {
  const concept = concepts.find((item) => item.id === id);
  return concept?.title[locale] ?? concept?.slug ?? `#${id}`;
}

function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    return values[key] ?? match;
  });
}

function conceptDepth(
  concepts: readonly Concept[],
  id: number,
  memo = new Map<number, number>(),
  visiting = new Set<number>(),
): number {
  const cached = memo.get(id);
  if (cached !== undefined) return cached;
  if (visiting.has(id)) return 0;

  const concept = concepts.find((item) => item.id === id);
  if (!concept || concept.prerequisites.length === 0) {
    memo.set(id, 0);
    return 0;
  }

  visiting.add(id);
  const depth =
    1 +
    Math.max(
      ...concept.prerequisites.map((prerequisite) =>
        conceptDepth(concepts, prerequisite, memo, visiting),
      ),
    );
  visiting.delete(id);
  memo.set(id, depth);
  return depth;
}

function prerequisiteClosure(
  concepts: readonly Concept[],
  id: number,
): number[] {
  const byId = new Map(concepts.map((concept) => [concept.id, concept]));
  const result = new Set<number>();
  const stack = [...(byId.get(id)?.prerequisites ?? [])];

  while (stack.length > 0) {
    const prerequisite = stack.pop();
    if (prerequisite === undefined || result.has(prerequisite)) continue;
    result.add(prerequisite);
    const concept = byId.get(prerequisite);
    if (concept) stack.push(...concept.prerequisites);
  }

  return [...result];
}

function deepestUnmastered(
  ids: readonly number[],
  concepts: readonly Concept[],
  statusOf: (id: number) => MasteryStatus,
): number | null {
  const candidates = ids.filter((id) => statusOf(id) !== "mastered");
  if (candidates.length === 0) return null;

  const memo = new Map<number, number>();
  candidates.sort((left, right) => {
    const byDepth =
      conceptDepth(concepts, left, memo) - conceptDepth(concepts, right, memo);
    return byDepth !== 0 ? byDepth : left - right;
  });
  return candidates[0] ?? null;
}

function nextInPath(
  path: readonly number[],
  conceptId: number,
  statusOf: (id: number) => MasteryStatus,
): number | null {
  const index = path.indexOf(conceptId);
  const candidates = index >= 0 ? path.slice(index + 1) : [...path];
  return candidates.find((id) => statusOf(id) !== "mastered") ?? null;
}

function reverseThread(
  fromConcept: number,
  toConcept: number,
  concepts: readonly Concept[],
): number[] {
  return threadTo(fromConcept, toConcept, concepts).reverse();
}

export function decideNextStep(input: MentorInput): MentorDecision {
  const {
    conceptId,
    attempt,
    mastery,
    masteryByConcept,
    concepts,
    path,
    misconception,
    copy,
    locale,
  } = input;

  const statusOf = (id: number): MasteryStatus => {
    if (id === mastery.conceptId) return mastery.status;
    return masteryByConcept?.[id] ?? "unknown";
  };

  if (attempt.correct) {
    if (mastery.status === "mastered") {
      const next = nextInPath(path, conceptId, statusOf);
      return {
        action: "advance",
        conceptId,
        nextConceptId: next,
        thread: [],
        message: fill(copy.advance, {
          concept: nameOf(concepts, conceptId, locale),
          next:
            next === null ? copy.pathComplete : nameOf(concepts, next, locale),
        }),
      };
    }

    return {
      action: "repeat",
      conceptId,
      nextConceptId: conceptId,
      thread: [],
      message: copy.repeatCorrect,
    };
  }

  if (mastery.status === "shaky") {
    const target = deepestUnmastered(
      prerequisiteClosure(concepts, conceptId),
      concepts,
      statusOf,
    );

    if (target !== null) {
      return {
        action: "review",
        conceptId,
        nextConceptId: target,
        thread: reverseThread(conceptId, target, concepts),
        message: fill(copy.review, {
          concept: nameOf(concepts, conceptId, locale),
          target: nameOf(concepts, target, locale),
        }),
      };
    }
  }

  if (attempt.misconception && misconception) {
    const target = deepestUnmastered(
      misconception.prerequisiteConcepts,
      concepts,
      statusOf,
    );

    if (target !== null) {
      return {
        action: "thread",
        conceptId,
        nextConceptId: target,
        thread: reverseThread(conceptId, target, concepts),
        message: fill(copy.thread, {
          concept: nameOf(concepts, conceptId, locale),
          target: nameOf(concepts, target, locale),
        }),
      };
    }
  }

  return {
    action: "repeat",
    conceptId,
    nextConceptId: conceptId,
    thread: [],
    message: attempt.misconception ? copy.repeat : copy.repeatNoLabel,
  };
}
