import { describe, expect, it } from "vitest";
import { getUiCopy } from "@/frontend/shared/lib/ui-copy";
import { DEFAULT_PREFERENCES, resolveTheme } from "./preferences";

describe("resolveTheme", () => {
  it("resolves the system preference from the media query", () => {
    expect(resolveTheme("system", true)).toBe("light");
    expect(resolveTheme("system", false)).toBe("dark");
  });

  it("keeps an explicit preference regardless of the system", () => {
    expect(resolveTheme("dark", true)).toBe("dark");
    expect(resolveTheme("light", false)).toBe("light");
  });

  it("defaults to the dark theme", () => {
    expect(DEFAULT_PREFERENCES.theme).toBe("dark");
  });
});

describe("ui copy", () => {
  it("switches navigation labels with the locale", () => {
    expect(getUiCopy("es", false).nav.map).toBe("Mapa");
    expect(getUiCopy("en", false).nav.map).toBe("Map");
  });

  it("returns a plain-language variant", () => {
    expect(getUiCopy("es", false).home.titleLead).toBe("Aprender Python,");
    expect(getUiCopy("es", true).home.titleLead).toBe("Aprende Python,");
    expect(getUiCopy("en", true).home.titleLead).toBe("Learn Python,");
  });

  it("keeps the same structure across locales", () => {
    expect(Object.keys(getUiCopy("es", false))).toEqual(
      Object.keys(getUiCopy("en", false)),
    );
  });
});
