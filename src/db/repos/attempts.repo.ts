import { desc, eq } from "drizzle-orm";

import type { ExerciseFormat, SelfConfidence } from "@/domain/types";

import { getDb } from "../client";
import { type Attempt, attempts } from "../schema";

export interface AttemptInsert {
  conceptId: number;
  exerciseId: string;
  format: ExerciseFormat;
  answer: string | null;
  correct: boolean;
  hintsUsed: number;
  selfConfidence: SelfConfidence;
  misconception: string | null;
  critic: unknown;
}

export async function insertAttempt(
  sessionId: string,
  attempt: AttemptInsert,
): Promise<Attempt> {
  const [row] = await getDb()
    .insert(attempts)
    .values({ sessionId, ...attempt })
    .returning();
  if (!row) throw new Error("The attempt could not be saved.");
  return row;
}

export async function listAttempts(
  sessionId: string,
  limit = 50,
): Promise<Attempt[]> {
  return getDb()
    .select()
    .from(attempts)
    .where(eq(attempts.sessionId, sessionId))
    .orderBy(desc(attempts.createdAt))
    .limit(limit);
}
