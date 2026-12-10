import { sql } from "drizzle-orm";
import { getDb } from "@/db/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = Date.now();

  try {
    await getDb().execute(sql`select 1`);
    return Response.json({ db: "ok", latencyMs: Date.now() - startedAt });
  } catch {
    return Response.json(
      { db: "error", latencyMs: Date.now() - startedAt },
      { status: 503 },
    );
  }
}
