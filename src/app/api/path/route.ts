import { NextResponse } from "next/server";
import { listMastery } from "@/backend/db/repos/mastery.repo";
import {
  activatePathItem,
  listPathItems,
  reorderPath,
  replacePath,
  updatePathItem,
} from "@/backend/db/repos/path.repo";
import { findSession } from "@/backend/db/repos/sessions.repo";
import {
  apiError,
  databaseUnavailable,
  invalidBody,
  sessionRequired,
} from "@/backend/server/api-response";
import { parseSessionId } from "@/backend/server/session";
import { toApiPathItem } from "@/frontend/services/api/mappers";
import { fillTemplate, getApiCopy } from "@/i18n/api";
import { concepts } from "@/shared/content/concepts";
import {
  API_ERROR_CODES,
  pathPatchRequestSchema,
  pathPatchResponseSchema,
  pathResponseSchema,
} from "@/shared/contracts/api-contract";
import { derivePath } from "@/shared/domain/path";

function localeOf(session: { locale: string }): "es" | "en" {
  return session.locale === "en" ? "en" : "es";
}

export async function POST(request: Request) {
  const sessionId = parseSessionId(request.headers.get("cookie"));
  if (!sessionId) return sessionRequired();

  try {
    const session = await findSession(sessionId);
    if (!session) return sessionRequired();

    const goalTag = session.profile?.goalTag;
    if (!goalTag) {
      return apiError(
        API_ERROR_CODES.GOAL_REQUIRED,
        "Set a goal before requesting a path.",
        409,
      );
    }

    const locale = localeOf(session);
    const copy = getApiCopy(locale);
    const existing = await listPathItems(sessionId);

    if (existing.length > 0) {
      return NextResponse.json(
        pathResponseSchema.parse({
          items: existing.map(toApiPathItem),
          rationale: fillTemplate(copy.path.rationale, {
            count: existing.length,
            goal: copy.path.goal[goalTag],
          }),
        }),
      );
    }

    const masteryRows = await listMastery(sessionId);
    const knownConceptIds = masteryRows
      .filter((row) => row.status === "mastered" || row.status === "seen")
      .map((row) => row.conceptId);

    const path = derivePath(concepts, { goalTag, knownConceptIds });
    const rows = await replacePath(
      sessionId,
      path.map((conceptId, position) => ({
        conceptId,
        position,
        status: position === 0 ? "active" : "pending",
      })),
    );

    return NextResponse.json(
      pathResponseSchema.parse({
        items: rows.map(toApiPathItem),
        rationale: fillTemplate(copy.path.rationale, {
          count: rows.length,
          goal: copy.path.goal[goalTag],
        }),
      }),
    );
  } catch (error) {
    return databaseUnavailable(error);
  }
}

export async function PATCH(request: Request) {
  const sessionId = parseSessionId(request.headers.get("cookie"));
  if (!sessionId) return sessionRequired();

  const raw = await request.json().catch(() => null);
  const parsed = pathPatchRequestSchema.safeParse(raw);
  if (!parsed.success) {
    return invalidBody(
      parsed.error.issues[0]?.message ?? "The path body is invalid.",
    );
  }

  try {
    const session = await findSession(sessionId);
    if (!session) return sessionRequired();

    const updated =
      parsed.data.status === "active"
        ? await activatePathItem(sessionId, parsed.data.itemId)
        : await updatePathItem(
            sessionId,
            parsed.data.itemId,
            parsed.data.status,
          );
    if (!updated) {
      return apiError(
        API_ERROR_CODES.PATH_ITEM_NOT_FOUND,
        "The path item does not exist in this session.",
        404,
      );
    }

    let items = await listPathItems(sessionId);

    if (parsed.data.position !== undefined) {
      const reordered = await reorderPath(
        sessionId,
        parsed.data.itemId,
        parsed.data.position,
      );
      if (!reordered) {
        return apiError(
          API_ERROR_CODES.PATH_ITEM_NOT_FOUND,
          "The path item does not exist in this session.",
          404,
        );
      }
      items = reordered;
    }

    return NextResponse.json(
      pathPatchResponseSchema.parse({
        items: items.map(toApiPathItem),
      }),
    );
  } catch (error) {
    return databaseUnavailable(error);
  }
}
