import { type NextRequest, NextResponse } from "next/server";

import {
  createSession,
  deleteSession,
  findSession,
} from "@/backend/db/repos/sessions.repo";
import {
  databaseUnavailable,
  sessionRequired,
} from "@/backend/server/api-response";
import {
  clearSessionCookie,
  parseSessionId,
  setSessionCookie,
} from "@/backend/server/session";
import { LOCALE_COOKIE, normalizeLocale } from "@/frontend/shared/lib/locale";
import { sessionResponseSchema } from "@/shared/contracts/api-contract";

export async function POST(request: NextRequest) {
  try {
    const session = await createSession(
      normalizeLocale(request.cookies.get(LOCALE_COOKIE)?.value),
    );
    const response = NextResponse.json(
      sessionResponseSchema.parse({ sessionId: session.id }),
      { status: 201 },
    );
    setSessionCookie(response, session.id);
    return response;
  } catch (error) {
    return databaseUnavailable(error);
  }
}

export async function DELETE(request: Request) {
  const sessionId = parseSessionId(request.headers.get("cookie"));
  if (!sessionId) return sessionRequired();

  try {
    const session = await findSession(sessionId);
    if (!session) {
      const response = sessionRequired();
      clearSessionCookie(response);
      return response;
    }

    await deleteSession(sessionId);
    const response = new NextResponse(null, { status: 204 });
    clearSessionCookie(response);
    return response;
  } catch (error) {
    return databaseUnavailable(error);
  }
}
