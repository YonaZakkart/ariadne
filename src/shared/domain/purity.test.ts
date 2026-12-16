import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

describe("domain purity", () => {
  it("does not import ai, db, content or app from production modules", () => {
    const directory = join(process.cwd(), "src/shared/domain");
    const files = readdirSync(directory).filter(
      (file) => file.endsWith(".ts") && !file.endsWith(".test.ts"),
    );

    const offenders = files.flatMap((file) => {
      const source = readFileSync(join(directory, file), "utf8");
      const matches = source.match(
        /from\s+["']@\/(?:ai|db|content|app)(?:\/|["'])/g,
      );
      return matches ? [{ file, matches }] : [];
    });

    expect(offenders).toEqual([]);
  });
});
