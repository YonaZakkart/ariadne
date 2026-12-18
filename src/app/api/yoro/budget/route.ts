import { readAiBudget } from "@/backend/db/repos/ai-budget.repo";
import {
  databaseUnavailable,
  sessionRequired,
} from "@/backend/server/api-response";
import { parseSessionId } from "@/backend/server/session";
import { yoroJson } from "@/backend/server/yoro";

export async function GET(request: Request) {
  const sessionId = parseSessionId(request.headers.get("cookie"));
  if (!sessionId) return sessionRequired();
  try {
    const budget = await readAiBudget(sessionId);
    return budget ? yoroJson(budget) : sessionRequired();
  } catch (error) {
    return databaseUnavailable(error);
  }
}
