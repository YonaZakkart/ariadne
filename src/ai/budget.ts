export interface BudgetConfig {
  sessionLimit: number;
  dailyLimit: number;
}

function positiveLimit(value: string | undefined, fallback: number): number {
  const parsed = Number(value ?? fallback);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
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

/**
 * Process-local daily counter. The MVP uses it as a first line of defence; a
 * serverless deployment may have several instances, so the database counter
 * remains the source of truth for the session limit.
 */
export class DailyCallCounter {
  private day: string;
  private calls = 0;

  constructor(private readonly clock: () => Date = () => new Date()) {
    this.day = this.dayKey(this.clock());
  }

  private dayKey(date: Date): string {
    return date.toISOString().slice(0, 10);
  }

  record(): number {
    const key = this.dayKey(this.clock());
    if (key !== this.day) {
      this.day = key;
      this.calls = 0;
    }
    this.calls += 1;
    return this.calls;
  }

  get count(): number {
    return this.dayKey(this.clock()) === this.day ? this.calls : 0;
  }

  reset(): void {
    this.calls = 0;
    this.day = this.dayKey(this.clock());
  }
}

export const dailyCallCounter = new DailyCallCounter();
