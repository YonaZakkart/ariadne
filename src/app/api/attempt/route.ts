import { NextResponse } from "next/server";

import { buildCriticPrompt } from "@/ai/prompts/critic";
import { generateStructured } from "@/ai/provider";
import { criticVerdictSchema } from "@/ai/schemas";
import { misconceptionById } from "@/content/misconceptions";
import { commitAttempt } from "@/db/repos/attempts.repo";
import { listMastery, toDomainMastery } from "@/db/repos/mastery.repo";
import { listPathItems } from "@/db/repos/path.repo";
import { findSession } from "@/db/repos/sessions.repo";
import type { MasteryStatus } from "@/domain/types";
import { getApiCopy } from "@/i18n/api";
import { budgetFor, recordAiCall } from "@/lib/ai-budget";
import {
  API_ERROR_CODES,
  attemptRequestSchema,
  attemptResponseSchema,
} from "@/lib/api-contract";
import {
  apiError,
  databaseUnavailable,
  invalidBody,
  sessionRequired,
} from "@/lib/api-response";
import { evaluateAttempt } from "@/lib/attempt";
import { normalizeLocale } from "@/lib/locale";
import { parseSessionId } from "@/lib/session";
import { findConcept, limitMessage } from "@/lib/unit";

export async function POST(request: Request) {
  const sessionId = parseSessionId(request.headers.get("cookie"));
  if (!sessionId) return sessionRequired();

  const raw = await request.json().catch(() => null);
  const parsed = attemptRequestSchema.safeParse(raw ?? {});
  if (!parsed.success) {
    return invalidBody(
      parsed.error.issues[0]?.message ?? "The attempt body is invalid.",
    );
  }
  const body = parsed.data;

  try {
    // One round trip: the mastery and path rows are scoped by the session ID,
    // so reading them before the session check exposes nothing.
    const [session, masteryRows, path] = await Promise.all([
      findSession(sessionId),
      listMastery(sessionId),
      listPathItems(sessionId),
    ]);
    if (!session) return sessionRequired();

    const locale = normalizeLocale(session.locale);
    const copy = getApiCopy(locale).unit;
    const concept = findConcept(String(body.conceptId));
    const stored = session.units?.[String(body.conceptId)];
    const exercise = [stored?.exerciseA, stored?.exerciseB].find(
      (candidate) => candidate?.id === body.exerciseId,
    );
    if (!concept || !exercise) {
      return apiError(
        API_ERROR_CODES.EXERCISE_NOT_FOUND,
        copy.exerciseNotFound,
        404,
      );
    }

    const deterministic =
      exercise.format === "mcq" || exercise.format === "predict_output";
    const budget = budgetFor(session);
    if (!deterministic && !budget.allowed) {
      return apiError(
        API_ERROR_CODES.AI_LIMIT_REACHED,
        limitMessage(budget.reason, locale),
        429,
      );
    }

    const current = masteryRows.find((row) => row.conceptId === concept.id);
    const masteryByConcept: Record<number, MasteryStatus> = {};
    for (const row of masteryRows) masteryByConcept[row.conceptId] = row.status;

    const outcome = await evaluateAttempt(
      {
        request: body,
        exercise,
        locale,
        mastery: current ? toDomainMastery(current) : null,
        masteryByConcept,
        path,
      },
      {
        critic: async (openExercise, answer) => {
          const [result] = await Promise.all([
            generateStructured({
              schema: criticVerdictSchema,
              ...buildCriticPrompt({
                conceptTitle: concept.title[locale],
                exercise: openExercise,
                studentAnswer: answer,
                locale,
                misconceptionLabels: openExercise.allowedMisconceptions.flatMap(
                  (id) => {
                    const item = misconceptionById.get(id);
                    return item ? [{ id, label: item.label[locale] }] : [];
                  },
                ),
              }),
            }),
            recordAiCall(sessionId),
          ]);
          return result.ok ? result.value : null;
        },
      },
    );

    if (!outcome.ok) {
      return apiError(
        API_ERROR_CODES.AI_UNAVAILABLE,
        copy.criticUnavailable,
        503,
      );
    }

    await commitAttempt(sessionId, outcome.writes);
    return NextResponse.json(attemptResponseSchema.parse(outcome.response));
  } catch (error) {
    return databaseUnavailable(error);
  }
}
