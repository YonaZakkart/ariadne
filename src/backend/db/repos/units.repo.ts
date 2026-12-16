import { eq, sql } from "drizzle-orm";

import { getDb } from "../client";
import { type StoredUnit, sessions } from "../schema";

/** Stores (or replaces) the exercises served for one concept. */
export async function saveUnit(
  sessionId: string,
  conceptId: number,
  unit: StoredUnit,
): Promise<void> {
  const patch = JSON.stringify({ [String(conceptId)]: unit });
  await getDb()
    .update(sessions)
    .set({
      units: sql`coalesce(${sessions.units}, '{}'::jsonb) || ${patch}::jsonb`,
    })
    .where(eq(sessions.id, sessionId));
}
