import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { LEGAL_ORDER, legalPages } from "./legal";
import type { LocalizedText } from "./types";

function texts(slug: keyof typeof legalPages): LocalizedText[] {
  const page = legalPages[slug];
  return [
    page.title,
    page.intro,
    ...page.sections.flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.items ?? []),
    ]),
  ];
}

describe("legal pages", () => {
  it("lists every page once in the footer order", () => {
    expect([...LEGAL_ORDER].sort()).toEqual(Object.keys(legalPages).sort());
  });

  it.each(LEGAL_ORDER)("%s has Spanish and English text", (slug) => {
    for (const text of texts(slug)) {
      expect(text.es.trim()).not.toBe("");
      expect(text.en.trim()).not.toBe("");
    }
  });

  it.each(LEGAL_ORDER)("%s points to an existing route", (slug) => {
    const route = legalPages[slug].href.slice(1);
    const appDir = join(process.cwd(), "src", "app");
    expect(existsSync(join(appDir, route, "page.tsx"))).toBe(true);
  });
});
