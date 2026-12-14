import { checkBudget, dailyCallCounter } from "@/ai/budget";
import { incrementAiCalls } from "@/db/repos/sessions.repo";

/** Session and daily limits for one more model call. */
export function budgetFor(session: { aiCalls: number }) {
  return checkBudget(session.aiCalls, dailyCallCounter.count);
}

/** Counts a model call against both limits. */
export async function recordAiCall(sessionId: string): Promise<void> {
  dailyCallCounter.record();
  await incrementAiCalls(sessionId);
}
