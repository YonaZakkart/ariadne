import { describe, expect, it } from "vitest";

import { DEFAULT_LOCALE, normalizeLocale } from "./locale";

describe("normalizeLocale", () => {
  it("returns en when value is en", () => {
    expect(normalizeLocale("en")).toBe("en");
  });

  it("returns es when value is es", () => {
    expect(normalizeLocale("es")).toBe("es");
  });

  it("falls back to DEFAULT_LOCALE for missing or unsupported values", () => {
    expect(normalizeLocale(undefined)).toBe(DEFAULT_LOCALE);
    expect(normalizeLocale(null)).toBe(DEFAULT_LOCALE);
    expect(normalizeLocale("")).toBe(DEFAULT_LOCALE);
    expect(normalizeLocale("fr")).toBe(DEFAULT_LOCALE);
    expect(normalizeLocale("EN")).toBe(DEFAULT_LOCALE);
  });
});
