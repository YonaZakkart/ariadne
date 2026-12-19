import { existsSync as fsExists, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

function themeBlock(): string {
  const start = css.indexOf("@theme");
  if (start < 0) throw new Error("Missing @theme block");
  const open = css.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error("Unclosed @theme block");
}

function lightThemeBlock(): string {
  const start = css.indexOf('[data-theme="light"]');
  if (start < 0) throw new Error('Missing [data-theme="light"] block');
  const open = css.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error("Unclosed light theme block");
}

function readToken(block: string, name: string): string {
  const match = block.match(new RegExp(`--${name}:\\s*([^;]+);`));
  const value = match?.[1]
    ?.replace(/\s+/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .trim();
  if (!value) throw new Error(`Missing token --${name}`);
  return value;
}

function luminance(hex: string): number {
  const channels = hex.slice(1).match(/.{2}/g);
  if (!channels || channels.length !== 3) {
    throw new Error(`Invalid color ${hex}`);
  }
  const linear = channels.map((channel) => {
    const value = Number.parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const [red = 0, green = 0, blue = 0] = linear;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground: string, background: string): number {
  const [lighter = 0, darker = 0] = [
    luminance(foreground),
    luminance(background),
  ].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

function collectSourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return collectSourceFiles(path);
    if (!/\.(ts|tsx)$/.test(entry.name)) return [];
    if (entry.name.endsWith(".test.ts") || entry.name.endsWith(".test.tsx"))
      return [];
    return [path];
  });
}

describe("design tokens", () => {
  it("defines primitive color scales (50-950)", () => {
    const block = themeBlock();
    const scales = ["ink", "gold", "green", "red", "blue", "rose"];
    const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
    for (const scale of scales) {
      for (const step of steps) {
        expect(readToken(block, `color-${scale}-${step}`)).toMatch(
          /^#[0-9a-fA-F]{6}$/,
        );
      }
    }
  });

  it("defines the semantic tokens", () => {
    const block = themeBlock();
    expect(readToken(block, "color-bg")).toBe("var(--color-ink-950)");
    expect(readToken(block, "color-txt-primary")).toBe("var(--color-ink-100)");
    expect(readToken(block, "color-txt-secondary")).toBe(
      "var(--color-ink-200)",
    );
    expect(readToken(block, "color-txt-tertiary")).toBe("var(--color-ink-300)");
    expect(readToken(block, "color-bg-sidebar")).toBe("var(--color-ink-950)");
    expect(readToken(block, "color-accent")).toBe("var(--color-gold-500)");
    expect(readToken(block, "color-bg-secondary")).toBe("var(--color-ink-900)");
    expect(readToken(block, "color-on-accent")).toBe("var(--color-ink-950)");
    expect(readToken(block, "color-primary")).toBe("var(--color-accent)");
    expect(readToken(block, "color-surface")).toBe("var(--color-bg)");
  });

  it("keeps a white canvas and distinct light-theme surfaces", () => {
    const block = lightThemeBlock();
    expect(readToken(block, "color-ink-50")).toBe("#0e1020");
    expect(readToken(block, "color-ink-950")).toBe("#eae7df");
    expect(readToken(block, "color-ink-900")).toBe("#f3f0e8");
    expect(readToken(block, "color-ink-800")).toBe("#dcd9d1");
    expect(readToken(block, "color-green-950")).toBe("#052e16");
    expect(readToken(block, "color-accent")).toBe("var(--color-gold-400)");
    expect(readToken(block, "color-on-accent")).toBe("#ffffff");
  });

  it("keeps primary and accent text readable in the light theme", () => {
    const block = lightThemeBlock();
    const background = readToken(block, "color-ink-950");
    for (const foreground of [
      readToken(block, "color-ink-100"),
      readToken(block, "color-ink-200"),
      readToken(block, "color-ink-300"),
      readToken(block, "color-gold-300"),
      readToken(block, "color-blue-300"),
      readToken(block, "color-green-300"),
      readToken(block, "color-red-400"),
    ]) {
      expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
    }

    expect(
      contrast(
        readToken(themeBlock(), "color-on-success"),
        readToken(themeBlock(), "color-green-500"),
      ),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(
        readToken(block, "color-on-accent"),
        readToken(block, "color-gold-400"),
      ),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(
        readToken(block, "color-on-success"),
        readToken(block, "color-green-950"),
      ),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(
        readToken(themeBlock(), "color-on-danger"),
        readToken(block, "color-red-600"),
      ),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(
        readToken(themeBlock(), "color-on-danger"),
        readToken(themeBlock(), "color-red-500"),
      ),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps new achievement and action colors readable on warm light surfaces", () => {
    const light = lightThemeBlock();
    for (const surface of ["color-ink-950", "color-ink-900"]) {
      for (const foreground of [
        "color-txt-primary",
        "color-txt-secondary",
        "color-txt-tertiary",
      ]) {
        const variable = readToken(themeBlock(), foreground).match(
          /var\(--([^)]*)\)/,
        )?.[1];
        if (!variable) throw new Error("Expected semantic text token");
        expect(
          contrast(readToken(light, variable), readToken(light, surface)),
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
    for (const fill of [
      "color-green-400",
      "color-green-500",
      "color-green-600",
      "color-gold-400",
      "color-orange-400",
    ])
      expect(
        contrast("#ffffff", readToken(light, fill)),
      ).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps font tokens", () => {
    const block = themeBlock();
    for (const name of [
      "font-sans",
      "font-display",
      "font-headline",
      "font-title",
      "font-body",
      "font-label",
      "font-reading",
      "font-mono",
    ]) {
      expect(readToken(block, name)).toContain("var(--font-");
    }
  });
});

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
