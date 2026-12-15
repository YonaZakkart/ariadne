import {
  API_ERROR_CODES,
  apiErrorSchema,
  type DiagnosticAnswerInput,
  type DiagnosticResponse,
  type GoalResponse,
  type PathPatchRequest,
  type PathPatchResponse,
  type PathResponse,
  type SessionResponse,
} from "./api-contract";
import { mockFor } from "./mocks";

export type { ApiPathItem, DiagnosticItem } from "./api-contract";

export const usingMocks = process.env.NEXT_PUBLIC_USE_MOCKS === "1";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(
  url: string,
  method: string,
  body?: unknown,
): Promise<T> {
  if (usingMocks) return mockFor<T>(url, method, body);

  const response = await fetch(url, {
    method,
    headers:
      body === undefined ? undefined : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    const parsed = apiErrorSchema.safeParse(
      await response.json().catch(() => null),
    );
    throw new ApiError(
      response.status,
      parsed.success ? parsed.data.error.code : API_ERROR_CODES.INTERNAL,
      parsed.success ? parsed.data.error.message : "The request failed.",
    );
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export function createSession(): Promise<SessionResponse> {
  return request<SessionResponse>("/api/session", "POST");
}

export function deleteSession(): Promise<void> {
  return request<void>("/api/session", "DELETE");
}

export function setGoal(
  goalText: string,
  locale: "es" | "en" = "es",
): Promise<GoalResponse> {
  return request<GoalResponse>("/api/goal", "POST", { goalText, locale });
}

export function answerDiagnostic(
  answer?: DiagnosticAnswerInput,
): Promise<DiagnosticResponse> {
  return request<DiagnosticResponse>(
    "/api/diagnostic",
    "POST",
    answer ? { answer } : {},
  );
}

export function getPath(): Promise<PathResponse> {
  return request<PathResponse>("/api/path", "POST");
}

export function updatePath(
  input: PathPatchRequest,
): Promise<PathPatchResponse> {
  return request<PathPatchResponse>("/api/path", "PATCH", input);
}
