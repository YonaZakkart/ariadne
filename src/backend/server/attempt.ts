import {
  type CriticVerdict,
  type Exercise,
  validateCriticVerdict,
} from "@/backend/ai/schemas";
import type { Locale } from "@/frontend/shared/lib/locale";
import { fillTemplate, getApiCopy } from "@/i18n/api";
import { getMentorCopy } from "@/i18n/mentor";
import { concepts } from "@/shared/content/concepts";
import { misconceptionById } from "@/shared/content/misconceptions";
import type {
  AttemptRequest,
  AttemptResponse,
} from "@/shared/contracts/api-contract";
import { gradeDeterministic } from "@/shared/domain/grade";
import { applyAttempt, initialMastery } from "@/shared/domain/mastery";
import { decideNextStep } from "@/shared/domain/mentor";
import {
  type PlannedPathItem,
  planPathAfterDecision,
} from "@/shared/domain/path";
import type {
  AttemptResult,
  MasteryState,
  MasteryStatus,
  PathItemStatus,
} from "@/shared/domain/types";

export interface StoredPathItem {
  id: string;
  conceptId: number;
  position: number;
  status: PathItemStatus;
}

export interface AttemptContext {
  request: AttemptRequest;
  exercise: Exercise;
  locale: Locale;
  mastery: MasteryState | null;
  masteryByConcept: Readonly<Record<number, MasteryStatus>>;
  path: readonly StoredPathItem[];
  now?: string;
}

export interface AttemptDeps {
  /** Grades an open answer; `null` when every provider failed. */
  critic: (exercise: Exercise, answer: string) => Promise<CriticVerdict | null>;
}

export interface AttemptWrites {
  attempt: {
    conceptId: number;
    exerciseId: string;
    format: Exercise["format"];
    answer: string;
    correct: boolean;
    hintsUsed: number;
    selfConfidence: "high" | "low";
    misconception: string | null;
    critic: CriticVerdict | null;
  };
  mastery: MasteryState;
  path: {
    updates: { id: string; position: number; status: PathItemStatus }[];
    inserts: { conceptId: number; position: number; status: PathItemStatus }[];
  };
}

export type AttemptOutcome =
  | { ok: true; response: AttemptResponse; writes: AttemptWrites }
  | { ok: false; reason: "critic-unavailable" };

function diffPath(
  before: readonly StoredPathItem[],
  after: readonly PlannedPathItem[],
): AttemptWrites["path"] {
  const byId = new Map(before.map((item) => [item.id, item]));
  const updates: AttemptWrites["path"]["updates"] = [];
  const inserts: AttemptWrites["path"]["inserts"] = [];

  for (const item of after) {
    if (!item.id) {
      inserts.push({
        conceptId: item.conceptId,
        position: item.position,
        status: item.status,
      });
      continue;
    }
    const previous = byId.get(item.id);
    if (
      previous &&
      (previous.position !== item.position || previous.status !== item.status)
    ) {
      updates.push({
        id: item.id,
        position: item.position,
        status: item.status,
      });
    }
  }

  return { updates, inserts };
}

/**
 * Grades one answer and decides the next step. Deterministic formats are
 * graded in code; open formats go to the Critic, whose label is checked
 * against the exercise's allowed list. Nothing here touches the database: the
 * caller commits `writes` atomically.
 */
export async function evaluateAttempt(
  context: AttemptContext,
  deps: AttemptDeps,
): Promise<AttemptOutcome> {
  const { request, exercise, locale } = context;
  const copy = getApiCopy(locale).unit;

  let correct: boolean;
  let misconception: string | null = null;
  let feedback: string;
  let critic: CriticVerdict | null = null;

  if (exercise.format === "mcq" || exercise.format === "predict_output") {
    const expected = exercise.correct ?? exercise.referenceAnswer;
    correct = gradeDeterministic(exercise.format, request.answer, expected);
    feedback = correct
      ? copy.correct
      : fillTemplate(copy.incorrect, { answer: expected });
  } else {
    const verdict = await deps.critic(exercise, request.answer);
    if (!verdict) return { ok: false, reason: "critic-unavailable" };
    critic = validateCriticVerdict(verdict, exercise);
    correct = critic.correct;
    misconception = critic.correct ? null : critic.misconception;
    feedback = critic.feedback;
  }

  const result: AttemptResult = {
    correct,
    format: exercise.format,
    hintsUsed: request.hintsUsed,
    selfConfidence: request.selfConfidence,
    misconception,
  };
  const mastery = applyAttempt(
    context.mastery ?? initialMastery(request.conceptId),
    { ...result, at: context.now ?? new Date().toISOString() },
  );

  const ordered = [...context.path].sort(
    (left, right) => left.position - right.position,
  );
  const info = misconception ? misconceptionById.get(misconception) : undefined;
  const decision = decideNextStep({
    conceptId: request.conceptId,
    attempt: result,
    mastery,
    masteryByConcept: context.masteryByConcept,
    concepts,
    path: ordered.map((item) => item.conceptId),
    misconception: info
      ? { id: info.id, prerequisiteConcepts: info.prerequisiteConcepts }
      : null,
    copy: getMentorCopy(locale),
    locale,
  });

  return {
    ok: true,
    response: {
      correct,
      feedback,
      criterionScores: exercise.rubric.map((criterion) => ({
        id: criterion.id,
        criterion: criterion.criterion,
        met:
          critic?.criterionScores.find((score) => score.id === criterion.id)
            ?.met ?? correct,
      })),
      misconception: info ? { id: info.id, label: info.label[locale] } : null,
      mastery: {
        conceptId: mastery.conceptId,
        status: mastery.status,
        correctCount: mastery.correctCount,
        formats: mastery.formats,
      },
      next: {
        action: decision.action,
        conceptId: decision.nextConceptId,
        thread: decision.thread,
        message: decision.message,
      },
    },
    writes: {
      attempt: {
        conceptId: request.conceptId,
        exerciseId: exercise.id,
        format: exercise.format,
        answer: request.answer,
        correct,
        hintsUsed: request.hintsUsed,
        selfConfidence: request.selfConfidence,
        misconception,
        critic,
      },
      mastery,
      path: diffPath(ordered, planPathAfterDecision(ordered, decision)),
    },
  };
}
