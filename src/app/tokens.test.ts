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
