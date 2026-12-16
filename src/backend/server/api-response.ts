import { NextResponse } from "next/server";

import {
  API_ERROR_CODES,
  type ApiErrorCode,
  apiErrorSchema,
} from "@/shared/contracts/api-contract";

export function apiError(
  code: ApiErrorCode,
  message: string,
  status: number,
): NextResponse {
  return NextResponse.json(apiErrorSchema.parse({ error: { code, message } }), {
    status,
  });
}

export function invalidBody(message: string): NextResponse {
  return apiError(API_ERROR_CODES.INVALID_BODY, message, 400);
}

export function sessionRequired(): NextResponse {
  return apiError(
    API_ERROR_CODES.SESSION_REQUIRED,
    "A valid session cookie is required.",
    401,
  );
}

export function databaseUnavailable(cause?: unknown): NextResponse {
  if (cause !== undefined) console.error("[api] database unavailable", cause);
  return apiError(
    API_ERROR_CODES.DATABASE_UNAVAILABLE,
    "The session store is unavailable. Try again in a moment.",
    503,
  );
}

export function internalError(): NextResponse {
  return apiError(
    API_ERROR_CODES.INTERNAL,
    "The request could not be completed.",
    500,
  );
}
