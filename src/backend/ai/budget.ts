export interface BudgetConfig {
  sessionLimit: number;
  dailyLimit: number;
}

function positiveLimit(value: string | undefined, fallback: number): number {
  const parsed = Number(value ?? fallback);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export const DEFAULT_BUDGET: BudgetConfig = {
  sessionLimit: positiveLimit(process.env.AI_SESSION_CALL_LIMIT, 40),
  dailyLimit: positiveLimit(process.env.AI_DAILY_CALL_LIMIT, 400),
};

export type BudgetDecision =
  | {
      allowed: true;
      remainingSession: number;
      remainingDaily: number;
    }
  | {
      allowed: false;
      reason: "session" | "daily";
      remainingSession: number;
      remainingDaily: number;
    };

export function checkBudget(
  sessionCalls: number,
  dailyCalls: number,
  config: BudgetConfig = DEFAULT_BUDGET,
): BudgetDecision {
  const remainingSession = Math.max(0, config.sessionLimit - sessionCalls);
  const remainingDaily = Math.max(0, config.dailyLimit - dailyCalls);

  if (sessionCalls >= config.sessionLimit) {
    return {
      allowed: false,
      reason: "session",
      remainingSession,
      remainingDaily,
    };
  }

  if (dailyCalls >= config.dailyLimit) {
    return {
      allowed: false,
      reason: "daily",
      remainingSession,
      remainingDaily,
    };
  }

  return { allowed: true, remainingSession, remainingDaily };
}
