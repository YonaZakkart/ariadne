import { sql } from "drizzle-orm";

import {
  type BudgetConfig,
  type BudgetDecision,
  DEFAULT_BUDGET,
} from "@/backend/ai/budget";
import { getDb } from "../client";

/** Reserve before generation; a failed provider call still spends its slot. */
export async function reserveAiCall(
  sessionId: string,
  config: BudgetConfig = DEFAULT_BUDGET,
): Promise<BudgetDecision> {
  const db = getDb();
  // One shared transaction lock serializes reservations across serverless instances.
  // The second statement gets a fresh READ COMMITTED snapshot after the lock.
  const [, result] = await db.batch([
    db.execute(sql`select pg_advisory_xact_lock(1700400)`),
    db.execute(sql`
      with usage as (
        select coalesce((select calls from ai_daily_usage
          where day = to_char(now() at time zone 'UTC', 'YYYY-MM-DD')), 0) as calls
      ), reserved as (
        update sessions set ai_calls = ai_calls + 1
        where id = ${sessionId}::uuid and ai_calls < ${config.sessionLimit}
          and (select calls from usage) < ${config.dailyLimit}
        returning ai_calls
      ), daily as (
        insert into ai_daily_usage (day, calls)
        select to_char(now() at time zone 'UTC', 'YYYY-MM-DD'), 1 from reserved
        on conflict (day) do update set calls = ai_daily_usage.calls + 1
        returning calls
      )
      select exists(select 1 from reserved) as allowed,
        case when coalesce((select ai_calls from sessions where id = ${sessionId}::uuid), ${config.sessionLimit}) >= ${config.sessionLimit}
          then 'session' else 'daily' end as reason,
        greatest(0, ${config.sessionLimit} - coalesce(
          (select ai_calls from reserved),
          (select ai_calls from sessions where id = ${sessionId}::uuid), ${config.sessionLimit})) as "remainingSession",
        greatest(0, ${config.dailyLimit} - coalesce(
          (select calls from daily), (select calls from usage))) as "remainingDaily"
    `),
  ]);
  const row = result.rows[0];
  if (!row) throw new Error("AI budget reservation failed");
  const remaining = {
    remainingSession: Number(row.remainingSession),
    remainingDaily: Number(row.remainingDaily),
  };
  return row.allowed === true
    ? { allowed: true, ...remaining }
    : {
        allowed: false,
        reason: row.reason === "session" ? "session" : "daily",
        ...remaining,
      };
}

/** Read-only snapshot; checking settings never reserves an AI call. */
export async function readAiBudget(sessionId: string) {
  const result = await getDb().execute(sql`
    select ai_calls as "sessionCalls", coalesce((select calls from ai_daily_usage
      where day = to_char(now() at time zone 'UTC', 'YYYY-MM-DD')), 0) as "dailyCalls"
    from sessions where id = ${sessionId}::uuid
  `);
  const row = result.rows[0];
  if (!row) return null;
  return {
    remainingSession: Math.max(
      0,
      DEFAULT_BUDGET.sessionLimit - Number(row.sessionCalls),
    ),
    remainingDaily: Math.max(
      0,
      DEFAULT_BUDGET.dailyLimit - Number(row.dailyCalls),
    ),
    sessionLimit: DEFAULT_BUDGET.sessionLimit,
    dailyLimit: DEFAULT_BUDGET.dailyLimit,
  };
}
