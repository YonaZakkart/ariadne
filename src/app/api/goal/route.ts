import { NextResponse } from "next/server";

import { replacePath } from "@/backend/db/repos/path.repo";
import {
  findSession,
  updateLocale,
  updateProfile,
} from "@/backend/db/repos/sessions.repo";
import {
  databaseUnavailable,
  invalidBody,
  sessionRequired,
} from "@/backend/server/api-response";
import { parseSessionId } from "@/backend/server/session";
import { getApiCopy } from "@/i18n/api";
import {
  goalRequestSchema,
  goalResponseSchema,
} from "@/shared/contracts/api-contract";
import { classifyGoal } from "@/shared/domain/goal";

export async function POST(request: Request) {
  const sessionId = parseSessionId(request.headers.get("cookie"));
  if (!sessionId) return sessionRequired();

  const raw = await request.json().catch(() => null);
  const parsed = goalRequestSchema.safeParse(raw);
  if (!parsed.success) {
    return invalidBody(
      parsed.error.issues[0]?.message ?? "The goal body is invalid.",
    );
  }

  try {
    const session = await findSession(sessionId);
    if (!session) return sessionRequired();

    const { goalText, locale } = parsed.data;
    const goalTag = classifyGoal(goalText);
    const summary = getApiCopy(locale).goal[goalTag];

    await updateProfile(sessionId, {
      goalTag,
      goalText,
      level: session.profile?.level ?? "beginner",
      summary,
    });
    if (session.locale !== locale) {
      await updateLocale(sessionId, locale);
    }
    await replacePath(sessionId, []);

    return NextResponse.json(goalResponseSchema.parse({ goalTag, summary }));
  } catch (error) {
    return databaseUnavailable(error);
  }
}
