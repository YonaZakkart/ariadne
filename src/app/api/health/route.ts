import { generateText } from "ai";
import { sql } from "drizzle-orm";
import { getModel, MODELS, type ProviderName } from "@/backend/ai/provider";
import { getDb } from "@/backend/db/client";
import { VERSION } from "@/backend/server/version";

export const dynamic = "force-dynamic";

const PROBE_TIMEOUT_MS = 8000;
const PROBE_MAX_TOKENS = 16;

type ServiceStatus = "ok" | "error" | "unconfigured" | "skipped";

const ENV_KEY: Record<ProviderName, string> = {
  groq: "GROQ_API_KEY",
  gemini: "GOOGLE_GENERATIVE_AI_API_KEY",
};

async function checkDatabase() {
  const startedAt = Date.now();

  try {
    await getDb().execute(sql`select 1`);
    return { status: "ok" as ServiceStatus, latencyMs: Date.now() - startedAt };
  } catch {
    return {
      status: "error" as ServiceStatus,
      latencyMs: Date.now() - startedAt,
    };
  }
}

async function checkProvider(provider: ProviderName, probe: boolean) {
  if (!probe) {
    return { status: "skipped" as ServiceStatus, latencyMs: null };
  }

  if (!process.env[ENV_KEY[provider]]) {
    return { status: "unconfigured" as ServiceStatus, latencyMs: null };
  }

  const startedAt = Date.now();

  try {
    const result = await generateText({
      model: getModel(provider),
      prompt: "ok",
      maxOutputTokens: PROBE_MAX_TOKENS,
      temperature: 0,
      abortSignal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
    });

    // A reasoning model with a small budget returns an empty string and no
    // error; that is a failure, not a healthy provider. See gotcha 992.
    const status: ServiceStatus =
      result.text.trim().length > 0 ? "ok" : "error";

    return { status, latencyMs: Date.now() - startedAt };
  } catch {
    return {
      status: "error" as ServiceStatus,
      latencyMs: Date.now() - startedAt,
    };
  }
}

export async function GET(request: Request) {
  const probe = new URL(request.url).searchParams.get("probe") !== "0";
  const startedAt = Date.now();

  const [db, groq, gemini] = await Promise.all([
    checkDatabase(),
    checkProvider("groq", probe),
    checkProvider("gemini", probe),
  ]);

  const body = {
    db: db.status,
    groq: groq.status,
    gemini: gemini.status,
    version: VERSION,
    models: { groq: MODELS.groq, gemini: MODELS.gemini },
    latencyMs: {
      db: db.latencyMs,
      groq: groq.latencyMs,
      gemini: gemini.latencyMs,
      total: Date.now() - startedAt,
    },
  };

  return Response.json(body, { status: db.status === "ok" ? 200 : 503 });
}
