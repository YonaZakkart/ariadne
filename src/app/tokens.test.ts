import { existsSync as fsExists, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

function block(selector: string): string {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`Missing CSS block ${selector}`);
  const open = css.indexOf("{", start);
  let depth = 0;
  let end = open;
  for (let index = open; index < css.length; index += 1) {
    if (css[index] === "{") depth += 1;
    if (css[index] === "}") {
      depth -= 1;
      if (depth === 0) {
        end = index;
        break;
      }
    }
  }
  return css.slice(open + 1, end);
}

const THEMES = {
  dark: block("@theme"),
  light: block('[data-theme="light"]'),
  reading: block(".reading-mode"),
} as const;

function token(theme: keyof typeof THEMES, name: string): string {
  const match = THEMES[theme].match(
    new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\b`),
  );
  const value = match?.[1];
  if (!value) throw new Error(`Missing hex token --${name} in ${theme}`);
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

function expectAA(
  theme: keyof typeof THEMES,
  foreground: string,
  background: string,
  minimum = 4.5,
) {
  expect(
    contrast(token(theme, foreground), token(theme, background)),
  ).toBeGreaterThanOrEqual(minimum);
}

const MAP_STATES = [
  "locked",
  "available",
  "in-progress",
  "review",
  "mastered",
] as const;

const THEME_NAMES = ["dark", "light", "reading"] as const;

describe("design token contrast", () => {
  for (const theme of THEME_NAMES) {
    it(`keeps ${theme} text colors at AA or better`, () => {
      expectAA(theme, "color-on-surface", "color-surface");
      expectAA(theme, "color-on-surface-variant", "color-surface");
      expectAA(theme, "color-on-surface-muted", "color-surface");
      expectAA(theme, "color-on-surface-muted", "color-surface-card");
      expectAA(theme, "color-on-code", "color-surface-code");
      expectAA(theme, "color-on-code-variant", "color-surface-code");
    });

    it(`keeps ${theme} semantic pairs at AA or better`, () => {
      expectAA(theme, "color-on-primary", "color-primary");
      expectAA(theme, "color-on-primary-container", "color-primary-container");
      expectAA(theme, "color-on-success", "color-success");
      expectAA(theme, "color-on-success-container", "color-success-container");
      expectAA(theme, "color-on-error", "color-error");
      expectAA(theme, "color-on-error-container", "color-error-container");
    });

    it(`distinguishes the five ${theme} map states`, () => {
      for (const state of MAP_STATES) {
        expectAA(theme, `color-map-${state}`, "color-surface", 3);
        expectAA(
          theme,
          `color-on-map-${state}-container`,
          `color-map-${state}-container`,
        );
      }
    });

    it(`keeps ${theme} code tokens readable`, () => {
      for (const tokenName of [
        "color-code-keyword",
        "color-code-string",
        "color-code-number",
        "color-code-comment",
        "color-code-builtin",
      ]) {
        expectAA(theme, tokenName, "color-surface-code");
      }
    });
  }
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
    const frontend = join(sourceRoot, "frontend");
    const files = [
      ...(fsExists(join(sourceRoot, "components"))
        ? collectSourceFiles(join(sourceRoot, "components"))
        : []),
      ...collectSourceFiles(join(sourceRoot, "app")),
      ...(fsExists(frontend) ? collectSourceFiles(frontend) : []),
    ];

    const allowed = new Set([
      join(sourceRoot, "frontend", "shared", "lib", "design-tokens.ts"),
    ]);
    const offenders = files.flatMap((file) => {
      if (allowed.has(file)) return [];
      const content = readFileSync(file, "utf8");
      const matches = content.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g);
      return matches ? [{ file, matches }] : [];
    });

    expect(offenders).toEqual([]);
  });
});
