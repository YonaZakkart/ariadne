import { buildLessonPrompt } from "@/backend/ai/prompts/teacher";
import { streamLesson } from "@/backend/ai/provider";
import { reserveAiCall } from "@/backend/db/repos/ai-budget.repo";
import { getMastery } from "@/backend/db/repos/mastery.repo";
import { findSession } from "@/backend/db/repos/sessions.repo";
import { apiError, invalidBody } from "@/backend/server/api-response";
import { parseSessionId } from "@/backend/server/session";
import {
  findConcept,
  learnerContext,
  staticLesson,
} from "@/backend/server/unit";
import { type Locale, normalizeLocale } from "@/frontend/shared/lib/locale";
import { getApiCopy } from "@/i18n/api";
import { findCachedUnit } from "@/shared/content/lessons-cache";
import type { Concept } from "@/shared/content/types";
import {
  API_ERROR_CODES,
  type ContentSource,
  unitLessonRequestSchema,
} from "@/shared/contracts/api-contract";
import { readOwnGroqKey } from "@/shared/contracts/own-key";

const HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

function textResponse(
  body: string | ReadableStream<Uint8Array>,
  source: ContentSource,
  extra: Record<string, string> = {},
): Response {
  return new Response(body, {
    headers: { ...HEADERS, "X-Content-Source": source, ...extra },
  });
}

/** Reviewed cache first, then the curated explanation. Never fails. */
function savedLesson(
  concept: Concept,
  locale: Locale,
  extra?: Record<string, string>,
): Response {
  const cached = findCachedUnit(concept.id, locale);
  return cached
    ? textResponse(cached.explanation, "cache", extra)
    : textResponse(staticLesson(concept, locale), "static", extra);
}

function toReadable(
  chunks: AsyncIterable<string>,
  fallback: string,
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of chunks) {
          controller.enqueue(encoder.encode(chunk));
        }
      } catch {
        console.error("[api/unit/lesson] stream interrupted");
        controller.enqueue(encoder.encode(`\n\n${fallback}`));
      } finally {
        controller.close();
      }
    },
  });
}

export async function POST(
  request: Request,
  ctx: RouteContext<"/api/unit/[conceptId]/lesson">,
) {
  const { conceptId } = await ctx.params;
  const concept = findConcept(conceptId);
  const raw = await request.json().catch(() => ({}));
  const parsed = unitLessonRequestSchema.safeParse(raw ?? {});
  if (!parsed.success) {
    return invalidBody(
      parsed.error.issues[0]?.message ?? "The lesson body is invalid.",
    );
  }
  const body = parsed.data;

  if (!concept) {
    return apiError(
      API_ERROR_CODES.CONCEPT_NOT_FOUND,
      getApiCopy(normalizeLocale(body.locale)).unit.conceptNotFound,
      404,
    );
  }

  // Without a session (or with the store down) the lesson still loads from
  // the saved content; only metered sessions reach the model.
  const sessionId = parseSessionId(request.headers.get("cookie"));
  // One round trip: the mastery row is scoped by the session ID.
  const [session, mastery] = sessionId
    ? await Promise.all([
        findSession(sessionId),
        getMastery(sessionId, concept.id),
      ]).catch(() => {
        console.error("[api/unit/lesson] session lookup failed");
        return [null, null] as const;
      })
    : [null, null];
  const locale = normalizeLocale(body.locale ?? session?.locale);
  if (!session || !sessionId) return savedLesson(concept, locale);
  const key = readOwnGroqKey(request);
  if (!key.success) return invalidBody(getApiCopy(locale).unit.invalidOwnKey);
  const groqApiKey = key.data;

  const budget = groqApiKey
    ? { allowed: true as const }
    : await reserveAiCall(sessionId).catch(() => null);
  if (!budget) return savedLesson(concept, locale);
  if (!budget.allowed) {
    return savedLesson(concept, locale, { "X-AI-Limit": budget.reason });
  }

  const prompt = buildLessonPrompt({
    concept,
    ...learnerContext(session),
    locale,
    readingMode: body.readingMode,
    plainLanguage: body.plainLanguage,
    recentMisconceptions: mastery?.unresolvedMisconceptions ?? [],
  });

  const result = await streamLesson({ ...prompt, groqApiKey });

  if (!result.ok) {
    console.warn(
      `[api/unit/lesson] concept ${concept.id}: providers failed after ${result.attempts} attempt(s); serving saved content`,
    );
    return savedLesson(concept, locale);
  }

  return textResponse(
    toReadable(
      result.value.textStream,
      findCachedUnit(concept.id, locale)?.explanation ??
        staticLesson(concept, locale),
    ),
    result.value.provider,
  );
}
