import { apiError, invalidBody } from "@/backend/server/api-response";
import { validateOwnGroqKey, yoroJson } from "@/backend/server/yoro";
import { API_ERROR_CODES } from "@/shared/contracts/api-contract";
import { readOwnGroqKey } from "@/shared/contracts/own-key";

/** Checks a candidate personal Groq key without a session, quota or storage. */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return apiError(API_ERROR_CODES.INVALID_BODY, "Same-origin only.", 403);
  const key = readOwnGroqKey(request);
  if (!key.success || !key.data)
    return invalidBody("Invalid personal key format.");
  return yoroJson({ ok: await validateOwnGroqKey(key.data) });
}
