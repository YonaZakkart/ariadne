import { conceptById } from "@/shared/content/concepts";
import {
  API_ERROR_CODES,
  type AttemptRequest,
  type AttemptResponse,
  apiErrorSchema,
  type DiagnosticAnswerInput,
  type DiagnosticResponse,
  type GoalResponse,
  type PathPatchRequest,
  type PathPatchResponse,
  type PathResponse,
  type SessionResponse,
  type UnitExercisesResponse,
} from "@/shared/contracts/api-contract";
import {
  deleteServerSession,
  getPendingDeletions,
  rememberServerSession,
  retryPendingDeletions,
  setLocalMode,
} from "../degradation";
import { getOwnKeyHeaders } from "../own-key";
import { mockFor } from "./mocks/index";

export type {
  ApiPathItem,
  DiagnosticItem,
} from "@/shared/contracts/api-contract";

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
  extraHeaders: Record<string, string> = {},
): Promise<T> {
  if (usingMocks) return mockFor<T>(url, method, body);

  const response = await fetch(url, {
    method,
    headers: {
      ...(body === undefined ? {} : { "content-type": "application/json" }),
      ...extraHeaders,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch((error: unknown) => {
    setLocalMode(true);
    throw error;
  });

  if (!response.ok) {
    if (response.status === 503) setLocalMode(true);
    const parsed = apiErrorSchema.safeParse(
      await response.json().catch(() => null),
    );
    throw new ApiError(
      response.status,
      parsed.success ? parsed.data.error.code : API_ERROR_CODES.INTERNAL,
      parsed.success ? parsed.data.error.message : "The request failed.",
    );
  }

  if (getPendingDeletions().length) void retryPendingDeletions();
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export async function createSession(): Promise<SessionResponse> {
  const session = await request<SessionResponse>("/api/session", "POST");
  if (!usingMocks) rememberServerSession(session.sessionId);
  return session;
}

export function deleteSession(): Promise<void> {
  return usingMocks
    ? request<void>("/api/session", "DELETE")
    : deleteServerSession();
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

export function getUnitExercises(
  conceptId: number,
  input: { locale: "es" | "en"; readingMode: boolean; plainLanguage: boolean },
): Promise<UnitExercisesResponse> {
  return request<UnitExercisesResponse>(
    `/api/unit/${conceptId}/exercises`,
    "POST",
    input,
    getOwnKeyHeaders(),
  );
}

export function submitAttempt(
  input: AttemptRequest,
  locale: "es" | "en" = "es",
): Promise<AttemptResponse> {
  return request<AttemptResponse>(
    "/api/attempt",
    "POST",
    usingMocks ? { ...input, mockLocale: locale } : input,
    getOwnKeyHeaders(),
  );
}

export async function streamUnitLesson(
  conceptId: number,
  input: { locale: "es" | "en"; readingMode: boolean; plainLanguage: boolean },
  signal?: AbortSignal,
): Promise<Response> {
  if (usingMocks) {
    const concept = conceptById.get(conceptId);
    if (!concept) {
      throw new ApiError(
        404,
        API_ERROR_CODES.CONCEPT_NOT_FOUND,
        "The concept does not exist.",
      );
    }
    const explanation = concept.baseExplanation[input.locale];
    const chunks = explanation.match(/.{1,72}(?:\s|$)/gs) ?? [explanation];
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        const encoder = new TextEncoder();
        for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
        controller.close();
      },
    });
    return new Response(body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Content-Source": "static",
      },
    });
  }

  const response = await fetch(`/api/unit/${conceptId}/lesson`, {
    method: "POST",
    headers: { "content-type": "application/json", ...getOwnKeyHeaders() },
    body: JSON.stringify(input),
    signal,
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
  return response;
}
