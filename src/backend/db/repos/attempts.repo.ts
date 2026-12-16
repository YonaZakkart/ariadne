import { and, desc, eq } from "drizzle-orm";

import type {
  ExerciseFormat,
  MasteryState,
  PathItemStatus,
  SelfConfidence,
} from "@/shared/domain/types";

import { getDb } from "../client";
import { type Attempt, attempts, pathItems } from "../schema";
import { masteryUpsert } from "./mastery.repo";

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

export interface PathWrite {
  /** Existing items whose position or status changed. */
  updates: { id: string; position: number; status: PathItemStatus }[];
  /** Items the Mentor inserted (a prerequisite on the thread). */
  inserts: { conceptId: number; position: number; status: PathItemStatus }[];
}

/**
 * Writes the attempt, the new mastery state and the path change in one
 * transaction: the Neon HTTP driver runs a batch as a single transaction, so
 * either every row lands or none does.
 */
export async function commitAttempt(
  sessionId: string,
  input: { attempt: AttemptInsert; mastery: MasteryState; path: PathWrite },
): Promise<void> {
  const db = getDb();
  const pathQueries = [
    ...input.path.updates.map((item) =>
      db
        .update(pathItems)
        .set({ position: item.position, status: item.status })
        .where(
          and(eq(pathItems.sessionId, sessionId), eq(pathItems.id, item.id)),
        ),
    ),
    ...(input.path.inserts.length > 0
      ? [
          db
            .insert(pathItems)
            .values(input.path.inserts.map((item) => ({ sessionId, ...item }))),
        ]
      : []),
  ];

  await db.batch([
    db.insert(attempts).values({ sessionId, ...input.attempt }),
    masteryUpsert(sessionId, input.mastery),
    ...pathQueries,
  ]);
}
