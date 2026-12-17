import { type NextRequest, NextResponse } from "next/server";

import {
  createSession,
  deleteSession,
  findSession,
  isSessionId,
} from "@/backend/db/repos/sessions.repo";
import {
  databaseUnavailable,
  invalidBody,
  sessionRequired,
} from "@/backend/server/api-response";
import {
  clearSessionCookie,
  parseSessionId,
  setSessionCookie,
} from "@/backend/server/session";
import { LOCALE_COOKIE, normalizeLocale } from "@/frontend/shared/lib/locale";
import { sessionResponseSchema } from "@/shared/contracts/api-contract";
import { SESSION_DELETE_TOKEN_HEADER } from "@/shared/contracts/own-key";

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
  const cookieId = parseSessionId(request.headers.get("cookie"));
  const token = request.headers.get(SESSION_DELETE_TOKEN_HEADER);
  if (token !== null && !isSessionId(token))
    return invalidBody("Invalid deletion token.");
  const sessionId = token ?? cookieId;
  if (!sessionId) return sessionRequired();

  try {
    const session = token ? true : await findSession(sessionId);
    if (!session) {
      const response = sessionRequired();
      clearSessionCookie(response);
      return response;
    }

    await deleteSession(sessionId);
    const response = new NextResponse(null, { status: 204 });
    if (sessionId === cookieId) clearSessionCookie(response);
    return response;
  } catch (error) {
    const response = databaseUnavailable(error);
    response.headers.set(SESSION_DELETE_TOKEN_HEADER, sessionId);
    return response;
  }
}
