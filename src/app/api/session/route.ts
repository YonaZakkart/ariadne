import { NextResponse } from "next/server";

import {
  createSession,
  deleteSession,
  findSession,
} from "@/db/repos/sessions.repo";
import { sessionResponseSchema } from "@/lib/api-contract";
import { databaseUnavailable, sessionRequired } from "@/lib/api-response";
import {
  clearSessionCookie,
  parseSessionId,
  setSessionCookie,
} from "@/lib/session";

export async function POST() {
  try {
    const session = await createSession("es");
    const response = NextResponse.json(
      sessionResponseSchema.parse({ sessionId: session.id }),
      { status: 201 },
    );
    setSessionCookie(response, session.id);
    return response;
  } catch {
    return databaseUnavailable();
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
  } catch {
    return databaseUnavailable();
  }
}
