import { type NextRequest, NextResponse } from "next/server";

import {
  createSession,
  deleteSession,
  findSession,
} from "@/db/repos/sessions.repo";
import { sessionResponseSchema } from "@/lib/api-contract";
import { databaseUnavailable, sessionRequired } from "@/lib/api-response";
import { LOCALE_COOKIE, normalizeLocale } from "@/lib/locale";
import {
  clearSessionCookie,
  parseSessionId,
  setSessionCookie,
} from "@/lib/session";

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
