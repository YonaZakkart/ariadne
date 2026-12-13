import { describe, expect, it } from "vitest";

import type {
  DiagnosticResponse,
  PathPatchResponse,
  PathResponse,
  SessionResponse,
} from "./api-contract";
import { mockFor } from "./mocks";

describe("mockFor", () => {
  it("returns a session response and an empty delete", () => {
    const session = mockFor<SessionResponse>("/api/session", "POST");
    expect(session.sessionId).toMatch(/^[0-9a-f-]{36}$/);
    expect(mockFor("/api/session", "DELETE")).toBeUndefined();
  });

  it("returns the first diagnostic item without an answer", () => {
    const response = mockFor<DiagnosticResponse>("/api/diagnostic", "POST", {});
    expect(response).toHaveProperty("item");
  });

  it("returns the completed profile with an answer", () => {
    const response = mockFor<DiagnosticResponse>("/api/diagnostic", "POST", {
      answer: { itemId: "q01", value: "B" },
    });
    expect(response).toHaveProperty("done", true);
  });

  it("returns path items for POST and PATCH", () => {
    const path = mockFor<PathResponse>("/api/path", "POST");
    expect(path.items).toHaveLength(3);
    const patched = mockFor<PathPatchResponse>("/api/path", "PATCH", {});
    expect(patched.items).toHaveLength(3);
  });
});
