/** Run only against the disposable local ariadne_t17 database. */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import type { SQLWrapper } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import { getDb } from "../src/backend/db/client";
import { reserveAiCall } from "../src/backend/db/repos/ai-budget.repo";

const url = "postgresql://postgres:t17-local@127.0.0.1:55417/ariadne_t17";
process.env.DATABASE_URL = url;

async function psql(input: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(
      "psql",
      [url, "-XqAt", "-F", "\t", "-v", "ON_ERROR_STOP=1"],
      { stdio: "pipe" },
    );
    let out = "";
    let err = "";
    child.stdout.on("data", (data) => {
      out += data;
    });
    child.stderr.on("data", (data) => {
      err += data;
    });
    child.on("error", reject);
    child.on("close", (code) =>
      code === 0 ? resolve(out.trim()) : reject(new Error(err)),
    );
    child.stdin.end(input);
  });
}

// Exercise the repository's actual SQL and transaction boundary on PostgreSQL.
// Only the Neon HTTP transport is replaced with the local psql process.
const dialect = new PgDialect();
Object.defineProperty(getDb(), "batch", {
  value: async (queries: SQLWrapper[]) => {
    const statements = queries.map((query) => {
      const compiled = dialect.sqlToQuery(query.getSQL());
      return compiled.sql.replace(/\$(\d+)/g, (_, index: string) => {
        const value: unknown = compiled.params[Number(index) - 1];
        if (typeof value === "number" && Number.isFinite(value))
          return String(value);
        if (typeof value === "string")
          return `'${value.replaceAll("'", "''")}'`;
        throw new Error("Unsupported integration test parameter");
      });
    });
    const output = await psql(`begin;\n${statements.join(";\n")};\ncommit;`);
    const [allowed, reason, remainingSession, remainingDaily] =
      output.split("\n").at(-1)?.split("\t") ?? [];
    return [
      { rows: [] },
      {
        rows: [
          {
            allowed: allowed === "t",
            reason,
            remainingSession,
            remainingDaily,
          },
        ],
      },
    ];
  },
});

async function main() {
  await psql("drop schema public cascade; create schema public;");
  for (const name of (await readdir("drizzle"))
    .filter((name) => name.endsWith(".sql"))
    .sort()) {
    await psql(await readFile(`drizzle/${name}`, "utf8"));
  }
  const first = "00000000-0000-4000-8000-000000000001";
  const second = "00000000-0000-4000-8000-000000000002";
  await psql(`insert into sessions (id) values ('${first}'), ('${second}');`);

  const sessionResults = await Promise.all(
    Array.from({ length: 20 }, () =>
      reserveAiCall(first, { sessionLimit: 2, dailyLimit: 400 }),
    ),
  );
  assert.equal(sessionResults.filter((result) => result.allowed).length, 2);
  assert.equal(
    sessionResults.filter(
      (result) => !result.allowed && result.reason === "session",
    ).length,
    18,
  );
  assert.equal(await psql("select calls from ai_daily_usage;"), "2");

  await psql("truncate ai_daily_usage; update sessions set ai_calls = 0;");
  const dailyResults = await Promise.all(
    Array.from({ length: 20 }, (_, index) =>
      reserveAiCall(index % 2 ? first : second, {
        sessionLimit: 40,
        dailyLimit: 3,
      }),
    ),
  );
  assert.equal(dailyResults.filter((result) => result.allowed).length, 3);
  assert.equal(
    dailyResults.filter(
      (result) => !result.allowed && result.reason === "daily",
    ).length,
    17,
  );
  assert.equal(await psql("select sum(ai_calls) from sessions;"), "3");
  assert.equal(await psql("select calls from ai_daily_usage;"), "3");

  await psql("update ai_daily_usage set day = '2026-01-01';");
  assert.equal(
    (await reserveAiCall(second, { sessionLimit: 40, dailyLimit: 3 })).allowed,
    true,
  );
  assert.equal(await psql("select sum(calls) from ai_daily_usage;"), "4");
  const missing = await reserveAiCall("00000000-0000-4000-8000-000000000003");
  assert.equal(missing.allowed, false);
  assert.equal(await psql("select sum(calls) from ai_daily_usage;"), "4");
  console.log(
    "AI budget: migrations, 40 concurrent reservations, UTC rollover and missing session passed.",
  );
}
main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
