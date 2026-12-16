import { and, eq } from "drizzle-orm";

import type { MasteryState } from "@/shared/domain/types";

import { getDb } from "../client";
import { type Mastery, mastery } from "../schema";

export function toDomainMastery(row: Mastery): MasteryState {
  return {
    conceptId: row.conceptId,
    status: row.status,
    correctCount: row.correctCount,
    formats: row.formats,
    lastConfidence: row.lastConfidence,
    lastHintsUsed: row.lastHintsUsed,
    unresolvedMisconceptions: row.unresolvedMisconceptions,
    lastEvidenceAt: row.lastEvidenceAt?.toISOString() ?? null,
  };
}

export async function listMastery(sessionId: string): Promise<Mastery[]> {
  return getDb().select().from(mastery).where(eq(mastery.sessionId, sessionId));
}

export async function getMastery(
  sessionId: string,
  conceptId: number,
): Promise<Mastery | null> {
  const [row] = await getDb()
    .select()
    .from(mastery)
    .where(
      and(eq(mastery.sessionId, sessionId), eq(mastery.conceptId, conceptId)),
    )
    .limit(1);
  return row ?? null;
}

/** Builds the upsert without running it, so it can join a batch. */
export function masteryUpsert(sessionId: string, state: MasteryState) {
  const values = {
    sessionId,
    conceptId: state.conceptId,
    status: state.status,
    correctCount: state.correctCount,
    formats: state.formats,
    lastConfidence: state.lastConfidence,
    lastHintsUsed: state.lastHintsUsed,
    unresolvedMisconceptions: state.unresolvedMisconceptions,
    lastEvidenceAt: state.lastEvidenceAt
      ? new Date(state.lastEvidenceAt)
      : null,
  };

  return getDb()
    .insert(mastery)
    .values(values)
    .onConflictDoUpdate({
      target: [mastery.sessionId, mastery.conceptId],
      set: {
        status: values.status,
        correctCount: values.correctCount,
        formats: values.formats,
        lastConfidence: values.lastConfidence,
        lastHintsUsed: values.lastHintsUsed,
        unresolvedMisconceptions: values.unresolvedMisconceptions,
        lastEvidenceAt: values.lastEvidenceAt,
      },
    })
    .returning();
}

export async function saveMastery(
  sessionId: string,
  state: MasteryState,
): Promise<Mastery> {
  const [row] = await masteryUpsert(sessionId, state);
  if (!row) throw new Error("Mastery could not be saved.");
  return row;
}
