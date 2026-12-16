import { describe, expect, it } from "vitest";
import diagnostic from "@/frontend/services/api/mocks/diagnostic.json";
import diagnosticDone from "@/frontend/services/api/mocks/diagnostic-done.json";
import goal from "@/frontend/services/api/mocks/goal.json";
import pathResponse from "@/frontend/services/api/mocks/path.json";
import pathPatch from "@/frontend/services/api/mocks/path-patch.json";
import session from "@/frontend/services/api/mocks/session.json";
import {
  diagnosticRequestSchema,
  diagnosticResponseSchema,
  goalRequestSchema,
  goalResponseSchema,
  pathPatchRequestSchema,
  pathPatchResponseSchema,
  pathResponseSchema,
  sessionResponseSchema,
} from "./api-contract";

describe("API contract", () => {
  it("accepts every mock fixture", () => {
    expect(sessionResponseSchema.parse(session).sessionId).toBe(
      session.sessionId,
    );
    expect(goalResponseSchema.parse(goal).goalTag).toBe("data");
    expect(diagnosticResponseSchema.parse(diagnostic)).toHaveProperty("item");
    expect(diagnosticResponseSchema.parse(diagnosticDone)).toHaveProperty(
      "done",
    );
    expect(pathResponseSchema.parse(pathResponse).items).toHaveLength(3);
    expect(pathPatchResponseSchema.parse(pathPatch).items).toHaveLength(3);
  });

  it("rejects invalid request bodies", () => {
    expect(goalRequestSchema.safeParse({ goalText: "" }).success).toBe(false);
    expect(
      diagnosticRequestSchema.safeParse({
        answer: { itemId: "q01", value: "A", confidence: "maybe" },
      }).success,
    ).toBe(false);
    expect(
      pathPatchRequestSchema.safeParse({
        itemId: "not-a-uuid",
        status: "active",
      }).success,
    ).toBe(false);
  });

  it("accepts the documented request shapes", () => {
    expect(
      goalRequestSchema.safeParse({
        goalText: "Quiero analizar datos",
        locale: "es",
      }).success,
    ).toBe(true);
    expect(
      diagnosticRequestSchema.safeParse({
        answer: { itemId: "q01", value: "A" },
      }).success,
    ).toBe(true);
    expect(
      pathPatchRequestSchema.safeParse({
        itemId: "22222222-2222-4222-8222-222222222201",
        status: "skipped",
        position: 2,
      }).success,
    ).toBe(true);
  });
});
