import { and, asc, eq } from "drizzle-orm";

import type { PathItemStatus } from "@/shared/domain/types";

import { getDb } from "../client";
import { type PathItem, pathItems } from "../schema";

export interface NewPathItem {
  conceptId: number;
  position: number;
  status: PathItemStatus;
}

export async function listPathItems(sessionId: string): Promise<PathItem[]> {
  return getDb()
    .select()
    .from(pathItems)
    .where(eq(pathItems.sessionId, sessionId))
    .orderBy(asc(pathItems.position));
}

export async function replacePath(
  sessionId: string,
  items: readonly NewPathItem[],
): Promise<PathItem[]> {
  const db = getDb();
  await db.delete(pathItems).where(eq(pathItems.sessionId, sessionId));

  if (items.length === 0) return [];

  const rows = await db
    .insert(pathItems)
    .values(
      items.map((item) => ({
        sessionId,
        conceptId: item.conceptId,
        position: item.position,
        status: item.status,
      })),
    )
    .returning();

  return rows.sort((left, right) => left.position - right.position);
}

export async function updatePathItem(
  sessionId: string,
  itemId: string,
  status: PathItemStatus,
): Promise<PathItem | null> {
  const [row] = await getDb()
    .update(pathItems)
    .set({ status })
    .where(and(eq(pathItems.sessionId, sessionId), eq(pathItems.id, itemId)))
    .returning();
  return row ?? null;
}

export async function activatePathItem(
  sessionId: string,
  itemId: string,
): Promise<PathItem | null> {
  const items = await listPathItems(sessionId);
  if (!items.some((item) => item.id === itemId)) return null;

  const db = getDb();
  await db
    .update(pathItems)
    .set({ status: "pending" })
    .where(eq(pathItems.sessionId, sessionId));

  const [row] = await db
    .update(pathItems)
    .set({ status: "active" })
    .where(and(eq(pathItems.sessionId, sessionId), eq(pathItems.id, itemId)))
    .returning();

  return row ?? null;
}

export async function reorderPath(
  sessionId: string,
  itemId: string,
  position: number,
): Promise<PathItem[] | null> {
  const items = await listPathItems(sessionId);
  const target = items.find((item) => item.id === itemId);
  if (!target) return null;

  const rest = items.filter((item) => item.id !== itemId);
  const index = Math.max(0, Math.min(position, rest.length));
  rest.splice(index, 0, target);

  const db = getDb();
  for (const [nextPosition, item] of rest.entries()) {
    if (item.position === nextPosition) continue;
    await db
      .update(pathItems)
      .set({ position: nextPosition })
      .where(eq(pathItems.id, item.id));
  }

  return listPathItems(sessionId);
}
