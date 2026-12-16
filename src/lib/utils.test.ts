import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("preserves semantic colors beside custom typography sizes", () => {
    expect(cn("text-on-primary", "text-label-lg")).toBe(
      "text-on-primary text-label-lg",
    );
    expect(cn("text-label-sm text-label-lg text-error text-on-primary")).toBe(
      "text-label-lg text-on-primary",
    );
  });
  it("keeps the last of two conflicting tailwind classes", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });

  it("drops falsy values", () => {
    expect(cn("text-sm", false, undefined, "font-bold")).toBe(
      "text-sm font-bold",
    );
  });

  it("returns an empty string with no arguments", () => {
    expect(cn()).toBe("");
  });
});
