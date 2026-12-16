import { eq, sql } from "drizzle-orm";

import type { Locale } from "@/frontend/shared/lib/locale";

import { getDb } from "../client";
import {
  type DiagnosticState,
  type Session,
  type SessionProfile,
  sessions,
} from "../schema";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isSessionId(value: string): boolean {
  return UUID_PATTERN.test(value);
}

export async function createSession(locale: Locale = "es"): Promise<Session> {
  const [row] = await getDb().insert(sessions).values({ locale }).returning();
  if (!row) throw new Error("The session could not be created.");
  return row;
}

export async function findSession(id: string): Promise<Session | null> {
  if (!isSessionId(id)) return null;
  const [row] = await getDb()
    .select()
    .from(sessions)
    .where(eq(sessions.id, id))
    .limit(1);
  return row ?? null;
}

export async function deleteSession(id: string): Promise<void> {
  if (!isSessionId(id)) return;
  await getDb().delete(sessions).where(eq(sessions.id, id));
}

export async function updateProfile(
  id: string,
  profile: SessionProfile,
): Promise<Session> {
  const [row] = await getDb()
    .update(sessions)
    .set({ profile })
    .where(eq(sessions.id, id))
    .returning();
  if (!row) throw new Error("The session could not be updated.");
  return row;
}

export async function updateDiagnostic(
  id: string,
  diagnostic: DiagnosticState,
): Promise<Session> {
  const [row] = await getDb()
    .update(sessions)
    .set({ diagnostic })
    .where(eq(sessions.id, id))
    .returning();
  if (!row) throw new Error("The session could not be updated.");
  return row;
}

export async function updateLocale(
  id: string,
  locale: Locale,
): Promise<Session> {
  const [row] = await getDb()
    .update(sessions)
    .set({ locale })
    .where(eq(sessions.id, id))
    .returning();
  if (!row) throw new Error("The session could not be updated.");
  return row;
}

export async function incrementAiCalls(id: string): Promise<Session> {
  const [row] = await getDb()
    .update(sessions)
    .set({ aiCalls: sql`${sessions.aiCalls} + 1` })
    .where(eq(sessions.id, id))
    .returning();
  if (!row) throw new Error("The session could not be updated.");
  return row;
}
