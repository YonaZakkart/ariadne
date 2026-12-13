import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

function token(name: string): string {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\b`));
  const value = match?.[1];
  if (!value) throw new Error(`Missing hex token --${name}`);
  return value;
}

function channel(value: number): number {
  const normalized = value / 255;
  return normalized <= 0.03928
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const value = hex.replace("#", "");
  const [red = 0, green = 0, blue = 0] = [0, 2, 4].map((offset) =>
    channel(Number.parseInt(value.slice(offset, offset + 2), 16)),
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground: string, background: string): number {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

function expectAA(foreground: string, background: string, minimum = 4.5) {
  expect(contrast(foreground, background)).toBeGreaterThanOrEqual(minimum);
}

const MAP_STATES = [
  "locked",
  "available",
  "in-progress",
  "review",
  "mastered",
] as const;

describe("design token contrast", () => {
  it("keeps text colors at AA or better on the base surfaces", () => {
    expectAA(token("color-on-surface"), token("color-surface"));
    expectAA(token("color-on-surface-variant"), token("color-surface"));
    expectAA(token("color-on-surface-muted"), token("color-surface"));
    expectAA(token("color-on-surface-muted"), token("color-surface-card"));
  });

  it("keeps semantic pairs at AA or better", () => {
    expectAA(token("color-on-primary"), token("color-primary"));
    expectAA(
      token("color-on-primary-container"),
      token("color-primary-container"),
    );
    expectAA(token("color-on-success"), token("color-success"));
    expectAA(
      token("color-on-success-container"),
      token("color-success-container"),
    );
    expectAA(token("color-on-error"), token("color-error"));
    expectAA(token("color-on-error-container"), token("color-error-container"));
  });

  it("distinguishes the five map states with accessible colors", () => {
    for (const state of MAP_STATES) {
      expectAA(token(`color-map-${state}`), token("color-surface"), 3);
      expectAA(
        token(`color-on-map-${state}-container`),
        token(`color-map-${state}-container`),
      );
    }
  });

  it("keeps reading-mode tokens readable on the cream surface", () => {
    expectAA(token("reading-text"), token("reading-background"));
    expectAA(token("reading-muted"), token("reading-background"));
    expectAA(token("reading-accent"), token("reading-background"));
  });
});

function collectSourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return collectSourceFiles(path);
    if (!/\.(ts|tsx)$/.test(entry.name)) return [];
    if (entry.name.endsWith(".test.ts") || entry.name.endsWith(".test.tsx")) {
      return [];
    }
    return [path];
  });
}

describe("token discipline", () => {
  it("does not use literal colors in components or app code", () => {
    const sourceRoot = join(process.cwd(), "src");
    const files = [
      ...collectSourceFiles(join(sourceRoot, "components")),
      ...collectSourceFiles(join(sourceRoot, "app")),
    ];

    const offenders = files.flatMap((file) => {
      const content = readFileSync(file, "utf8");
      const matches = content.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g);
      return matches ? [{ file, matches }] : [];
    });

    expect(offenders).toEqual([]);
  });
});
