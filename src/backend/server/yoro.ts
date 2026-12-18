import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { reserveAiCall } from "@/backend/db/repos/ai-budget.repo";
import { findSession } from "@/backend/db/repos/sessions.repo";
import { API_ERROR_CODES } from "@/shared/contracts/api-contract";
import { readOwnGroqKey } from "@/shared/contracts/own-key";
import { apiError, invalidBody, sessionRequired } from "./api-response";
import { parseSessionId } from "./session";

/** Limit actual bytes, including chunked requests; Content-Length is untrusted. */
export async function readYoroBody<T>(request: Request, schema: ZodType<T>) {
  const origin = request.headers.get("origin");
  if (
    (origin && origin !== new URL(request.url).origin) ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return {
      response: apiError(
        API_ERROR_CODES.INVALID_BODY,
        "Same-origin requests only.",
        403,
      ),
    };
  }
  if (
    request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !==
    "application/json"
  ) {
    return { response: invalidBody("Expected JSON.") };
  }
  const reader = request.body?.getReader();
  if (!reader) return { response: invalidBody("Expected a request body.") };
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24576) {
        await reader.cancel();
        return {
          response: apiError(
            API_ERROR_CODES.INVALID_BODY,
            "Request too large.",
            413,
          ),
        };
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    const parsed = schema.safeParse(
      JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)),
    );
    return parsed.success
      ? { data: parsed.data }
      : { response: invalidBody("Invalid Yoro request.") };
  } catch {
    return { response: invalidBody("Invalid JSON.") };
  } finally {
    reader.releaseLock();
  }
}

/** Existing anonymous sessions and shared quotas; no transcript or code is saved. */
export async function authorizeYoro(request: Request, reserve = true) {
  const ownKey = readOwnGroqKey(request);
  if (!ownKey.success)
    return { response: invalidBody("Invalid personal key.") };
  const sid = parseSessionId(request.headers.get("cookie"));
  if (!sid) return { response: sessionRequired() };
  try {
    if (!(await findSession(sid))) return { response: sessionRequired() };
    const budget =
      ownKey.data || !reserve ? { allowed: true } : await reserveAiCall(sid);
    return {
      allowed: budget.allowed,
      groqApiKey: ownKey.data,
      unavailable: false,
    };
  } catch {
    console.warn("[yoro] session store unavailable");
    return { allowed: false, unavailable: true };
  }
}
/** Instant connection check for a candidate personal key: one models list call. */
export async function validateOwnGroqKey(
  key: string,
  fetchFn: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const response = await fetchFn("https://api.groq.com/openai/v1/models", {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export function yoroJson(value: unknown) {
  return NextResponse.json(value, {
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
