import diagnostic from "./diagnostic.json";
import diagnosticDone from "./diagnostic-done.json";
import goal from "./goal.json";
import pathResponse from "./path.json";
import pathPatch from "./path-patch.json";
import session from "./session.json";
import { mockAttempt, mockUnitExercises } from "./unit";

function clone<T>(value: T): T {
  return structuredClone(value);
}

function hasAnswer(body: unknown): boolean {
  return (
    typeof body === "object" &&
    body !== null &&
    "answer" in body &&
    Boolean((body as { answer?: unknown }).answer)
  );
}

export function mockFor<T>(url: string, method: string, body?: unknown): T {
  const path = url.split("?")[0] ?? url;

  if (path === "/api/session" && method === "POST") return clone(session) as T;
  if (path === "/api/session" && method === "DELETE") return undefined as T;
  if (path === "/api/goal" && method === "POST") return clone(goal) as T;

  if (path === "/api/diagnostic" && method === "POST") {
    return clone(hasAnswer(body) ? diagnosticDone : diagnostic) as T;
  }

  if (path === "/api/path" && method === "POST") {
    return clone(pathResponse) as T;
  }
  if (path === "/api/path" && method === "PATCH") {
    return clone(pathPatch) as T;
  }

  const exerciseMatch = path.match(/^\/api\/unit\/(\d+)\/exercises$/);
  if (exerciseMatch && method === "POST") {
    const input = body as { locale?: "es" | "en" } | undefined;
    return mockUnitExercises(
      Number(exerciseMatch[1]),
      input?.locale === "en" ? "en" : "es",
    ) as T;
  }
  if (path === "/api/attempt" && method === "POST") {
    return mockAttempt(body as Parameters<typeof mockAttempt>[0]) as T;
  }

  throw new Error(`No mock for ${method} ${path}`);
}
