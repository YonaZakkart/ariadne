import { afterEach, expect, it, vi } from "vitest";
import { getOwnKeyHeaders, saveOwnKey } from "./own-key";

afterEach(() => {
  sessionStorage.clear();
  localStorage.clear();
  vi.restoreAllMocks();
});

it("stores the personal key only in sessionStorage and removes it on demand", () => {
  expect(saveOwnKey("test-personal-groq-key")).toBe(true);
  expect(getOwnKeyHeaders()).toEqual({
    "X-Groq-API-Key": "test-personal-groq-key",
  });
  expect(localStorage.length).toBe(0);
  expect(saveOwnKey("")).toBe(true);
  expect(getOwnKeyHeaders()).toEqual({});
});

it("rejects malformed keys and reports unavailable session storage", () => {
  expect(saveOwnKey("short")).toBe(false);
  expect(saveOwnKey("test-key-with\nnewline")).toBe(false);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  expect(saveOwnKey("test-personal-groq-key")).toBe(false);
});
