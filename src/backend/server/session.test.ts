import { describe, expect, it } from "vitest";

import { parseSessionId, SESSION_COOKIE } from "./session";

describe("parseSessionId", () => {
  it("reads the session cookie from a cookie header", () => {
    expect(
      parseSessionId(
        `theme=dark; ${SESSION_COOKIE}=11111111-1111-4111-8111-111111111111; lang=es`,
      ),
    ).toBe("11111111-1111-4111-8111-111111111111");
  });

  it("returns null when the cookie is missing or empty", () => {
    expect(parseSessionId(null)).toBeNull();
    expect(parseSessionId("theme=dark")).toBeNull();
    expect(parseSessionId(`${SESSION_COOKIE}=`)).toBeNull();
  });

  it("decodes a percent-encoded value", () => {
    expect(
      parseSessionId(
        `${SESSION_COOKIE}=11111111%2D1111-4111-8111-111111111111`,
      ),
    ).toBe("11111111-1111-4111-8111-111111111111");
  });

  it("rejects a value that is not a UUID", () => {
    expect(parseSessionId(`${SESSION_COOKIE}=abc-123`)).toBeNull();
    expect(parseSessionId(`${SESSION_COOKIE}=%E0%A4%A`)).toBeNull();
  });
});
