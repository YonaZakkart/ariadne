export interface PromptPayload {
  system: string;
  prompt: string;
}

export const PROMPT_TOKEN_BUDGET = 1500;

export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

export function promptTokens(payload: PromptPayload): number {
  return estimateTokens(payload.system) + estimateTokens(payload.prompt);
}

export function assertPromptBudget(
  payload: PromptPayload,
  maxTokens = PROMPT_TOKEN_BUDGET,
): PromptPayload {
  const tokens = promptTokens(payload);
  if (tokens > maxTokens) {
    throw new Error(
      `The prompt uses about ${tokens} tokens; the budget is ${maxTokens}.`,
    );
  }
  return payload;
}

export function formatList(items: readonly string[]): string {
  return items.length > 0 ? items.join(", ") : "none";
}

export function languageName(locale: "es" | "en"): string {
  return locale === "en" ? "English" : "Spanish";
}
