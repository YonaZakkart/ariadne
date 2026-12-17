import { NextResponse } from "next/server";
import { buildTeacherPrompt } from "@/backend/ai/prompts/teacher";
import { generateStructured } from "@/backend/ai/provider";
import {
  type Exercise,
  sanitizeUnit,
  unitFromWire,
  unitSchema,
  unitWireSchema,
} from "@/backend/ai/schemas";
import { reserveAiCall } from "@/backend/db/repos/ai-budget.repo";
import { getMastery } from "@/backend/db/repos/mastery.repo";
import { findSession } from "@/backend/db/repos/sessions.repo";
import { saveUnit } from "@/backend/db/repos/units.repo";
import type { UnitSource } from "@/backend/db/schema";
import {
  apiError,
  databaseUnavailable,
  invalidBody,
  sessionRequired,
} from "@/backend/server/api-response";
import { parseSessionId } from "@/backend/server/session";
import {
  findConcept,
  learnerContext,
  limitMessage,
  toPublicExercise,
} from "@/backend/server/unit";
import { normalizeLocale } from "@/frontend/shared/lib/locale";
import { getApiCopy } from "@/i18n/api";
import { findCachedUnit } from "@/shared/content/lessons-cache";
import { allowedMisconceptionsFor } from "@/shared/content/misconceptions";
import {
  API_ERROR_CODES,
  unitExercisesRequestSchema,
  unitExercisesResponseSchema,
} from "@/shared/contracts/api-contract";
import { readOwnGroqKey } from "@/shared/contracts/own-key";

export async function POST(
  request: Request,
  ctx: RouteContext<"/api/unit/[conceptId]/exercises">,
) {
  const { conceptId } = await ctx.params;
  const sessionId = parseSessionId(request.headers.get("cookie"));
  if (!sessionId) return sessionRequired();

  const raw = await request.json().catch(() => ({}));
  const parsed = unitExercisesRequestSchema.safeParse(raw ?? {});
  if (!parsed.success) {
    return invalidBody(
      parsed.error.issues[0]?.message ?? "The exercises body is invalid.",
    );
  }
  const body = parsed.data;

  try {
    const numericId = Number(conceptId);
    const [session, mastery] = await Promise.all([
      findSession(sessionId),
      Number.isInteger(numericId) ? getMastery(sessionId, numericId) : null,
    ]);
    if (!session) return sessionRequired();

    const locale = normalizeLocale(body.locale ?? session.locale);
    const copy = getApiCopy(locale).unit;
    const key = readOwnGroqKey(request);
    if (!key.success) return invalidBody(copy.invalidOwnKey);
    const groqApiKey = key.data;
    const concept = findConcept(conceptId);
    if (!concept) {
      return apiError(
        API_ERROR_CODES.CONCEPT_NOT_FOUND,
        copy.conceptNotFound,
        404,
      );
    }

    const cached = findCachedUnit(concept.id, locale);
    let unit: { exerciseA: Exercise; exerciseB: Exercise } | null = null;
    let source: UnitSource = "cache";

    const budget = groqApiKey
      ? { allowed: true as const }
      : await reserveAiCall(sessionId);
    if (budget.allowed) {
      const allowed = allowedMisconceptionsFor(concept.id);
      const prompt = buildTeacherPrompt({
        concept,
        ...learnerContext(session),
        locale,
        readingMode: body.readingMode,
        plainLanguage: body.plainLanguage,
        recentMisconceptions: mastery?.unresolvedMisconceptions ?? [],
        allowedMisconceptions: allowed,
      });
      const result = await generateStructured({
        groqApiKey,
        schema: unitWireSchema,
        ...prompt,
        maxOutputTokens: 1600,
      });
      if (result.ok) {
        const clean = unitSchema.safeParse(
          sanitizeUnit(unitFromWire(result.value), {
            conceptId: concept.id,
            allowedMisconceptions: allowed,
          }),
        );
        if (clean.success) {
          unit = clean.data;
          source = result.provider;
        }
      }
    } else if (!cached) {
      return apiError(
        API_ERROR_CODES.AI_LIMIT_REACHED,
        limitMessage(budget.reason, locale),
        429,
      );
    }

    if (!unit && cached) {
      unit = { exerciseA: cached.exerciseA, exerciseB: cached.exerciseB };
      source = "cache";
    }
    if (!unit) {
      return apiError(
        API_ERROR_CODES.AI_UNAVAILABLE,
        copy.exercisesUnavailable,
        503,
      );
    }

    await saveUnit(sessionId, concept.id, {
      ...unit,
      source,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(
      unitExercisesResponseSchema.parse({
        exerciseA: toPublicExercise(unit.exerciseA),
        exerciseB: toPublicExercise(unit.exerciseB),
        source,
      }),
    );
  } catch (error) {
    return databaseUnavailable(error);
  }
}
