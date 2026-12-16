import { afterEach, expect, it, vi } from "vitest";
import { databaseUnavailable } from "./api-response";

afterEach(() => vi.restoreAllMocks());

it("returns a recoverable database error without exposing the cause in logs or response", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const response = databaseUnavailable(
    new Error("private-answer postgresql://secret session-id"),
  );
  expect(response.status).toBe(503);
  expect(await response.json()).toMatchObject({
    error: { code: "DATABASE_UNAVAILABLE" },
  });
  expect(log).toHaveBeenCalled();
  expect(log.mock.calls.flat().map(String).join(" ")).not.toMatch(
    /private-answer|secret|session-id/,
  );
});
