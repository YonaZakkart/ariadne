/**
 * Provider smoke test.
 *
 * Answers three questions before we build anything on top of a model:
 *   1. Which model IDs does the account actually have access to?
 *   2. Does it produce usable text, structured output and streaming, and how fast?
 *   3. Which model should be primary and which one the fallback?
 *
 * Run: pnpm smoke:ai
 *      pnpm smoke:ai --unit 10
 *
 * Note on token budgets: `openai/gpt-oss-*` are reasoning models. With a small
 * `maxOutputTokens` they spend the whole budget thinking and return an empty
 * string. The budgets below are deliberately generous for that reason.
 */

import { google } from "@ai-sdk/google";
import { groq } from "@ai-sdk/groq";
import { generateText, Output, streamText } from "ai";
import { z } from "zod";
import { promptTokens } from "../src/backend/ai/prompts/shared";
import { buildTeacherPrompt } from "../src/backend/ai/prompts/teacher";
import { generateStructured } from "../src/backend/ai/provider";
import {
  sanitizeUnit,
  unitFromWire,
  unitSchema,
  unitWireSchema,
} from "../src/backend/ai/schemas";
import { concepts } from "../src/shared/content/concepts";
import { misconceptions } from "../src/shared/content/misconceptions";

const TEXT_PROMPT = "Responde únicamente con la palabra: hola";
const STRUCTURED_PROMPT =
  "Devuelve ok=true y answer con el resultado de 2+2 en una sola palabra numérica.";

const TEXT_BUDGET = 300;
const STRUCTURED_BUDGET = 600;

const GROQ_MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b",
];
const GOOGLE_MODELS = ["gemini-flash-lite-latest", "gemini-3.5-flash-lite"];

const AnswerSchema = z.object({
  ok: z.boolean(),
  answer: z.string(),
});

type Candidate = {
  provider: "groq" | "google";
  modelId: string;
  model: Parameters<typeof generateText>[0]["model"];
};

type ProbeResult =
  | { ok: true; latencyMs: number; value: string; tokens: number | null }
  | { ok: false; error: string };

function candidates(): Candidate[] {
  return [
    ...GROQ_MODELS.map((modelId) => ({
      provider: "groq" as const,
      modelId,
      model: groq(modelId),
    })),
    ...GOOGLE_MODELS.map((modelId) => ({
      provider: "google" as const,
      modelId,
      model: google(modelId),
    })),
  ];
}

function describeError(error: unknown): string {
  if (error instanceof Error) {
    const status = (error as { statusCode?: number }).statusCode;
    return `${error.name}${status ? ` (${status})` : ""}: ${error.message.slice(0, 100)}`;
  }
  return String(error);
}

async function probeText(candidate: Candidate): Promise<ProbeResult> {
  const startedAt = performance.now();

  try {
    const result = await generateText({
      model: candidate.model,
      prompt: TEXT_PROMPT,
      maxOutputTokens: TEXT_BUDGET,
      temperature: 0,
    });

    const text = result.text.trim();

    if (text.length === 0) {
      return {
        ok: false,
        error: "respuesta vacía (¿presupuesto de tokens agotado razonando?)",
      };
    }

    return {
      ok: true,
      latencyMs: Math.round(performance.now() - startedAt),
      value: text.slice(0, 20),
      tokens: result.usage?.totalTokens ?? null,
    };
  } catch (error) {
    return { ok: false, error: describeError(error) };
  }
}

async function probeStructured(candidate: Candidate): Promise<ProbeResult> {
  const startedAt = performance.now();

  try {
    const result = await generateText({
      model: candidate.model,
      output: Output.object({ schema: AnswerSchema }),
      prompt: STRUCTURED_PROMPT,
      maxOutputTokens: STRUCTURED_BUDGET,
      temperature: 0,
    });

    return {
      ok: true,
      latencyMs: Math.round(performance.now() - startedAt),
      value: JSON.stringify(result.output),
      tokens: result.usage?.totalTokens ?? null,
    };
  } catch (error) {
    return { ok: false, error: describeError(error) };
  }
}

async function probeStreaming(candidate: Candidate): Promise<ProbeResult> {
  const startedAt = performance.now();

  try {
    const result = streamText({
      model: candidate.model,
      prompt: TEXT_PROMPT,
      maxOutputTokens: TEXT_BUDGET,
      temperature: 0,
    });

    let firstTokenMs: number | null = null;
    let received = "";

    for await (const chunk of result.textStream) {
      if (firstTokenMs === null) {
        firstTokenMs = Math.round(performance.now() - startedAt);
      }
      received += chunk;
    }

    if (firstTokenMs === null) {
      return { ok: false, error: "sin tokens de texto en el stream" };
    }

    return {
      ok: true,
      latencyMs: firstTokenMs,
      value: received.trim().slice(0, 20),
      tokens: null,
    };
  } catch (error) {
    return { ok: false, error: describeError(error) };
  }
}

function cell(result: ProbeResult, unit = "ms"): string {
  return result.ok ? `${result.latencyMs} ${unit}` : "FALLA";
}

async function main() {
  console.log("Probando proveedores…\n");

  const rows: {
    candidate: Candidate;
    text: ProbeResult;
    structured: ProbeResult;
    stream: ProbeResult;
  }[] = [];

  for (const candidate of candidates()) {
    const label = `${candidate.provider}/${candidate.modelId}`;
    const text = await probeText(candidate);

    if (!text.ok) {
      console.log(`✗ ${label.padEnd(36)} ${text.error}`);
      continue;
    }

    const structured = await probeStructured(candidate);
    const stream = await probeStreaming(candidate);
    rows.push({ candidate, text, structured, stream });

    console.log(
      `✓ ${label.padEnd(36)} texto ${cell(text).padStart(8)}  ` +
        `estructurado ${cell(structured).padStart(8)}  ` +
        `stream ${cell(stream).padStart(8)}  ` +
        `${text.tokens ?? "?"} tok`,
    );

    if (!structured.ok) {
      console.log(`  ↳ estructurado: ${structured.error}`);
    }
    if (!stream.ok) {
      console.log(`  ↳ stream: ${stream.error}`);
    }
  }

  const usable = rows.filter((row) => row.structured.ok && row.stream.ok);

  console.log("");

  if (usable.length === 0) {
    console.error(
      "Ningún modelo sirve para el producto: se necesita texto + estructurado + stream.",
    );
    process.exitCode = 1;
    return;
  }

  const primary = usable.reduce((best, row) =>
    row.structured.ok &&
    best.structured.ok &&
    row.structured.latencyMs < best.structured.latencyMs
      ? row
      : best,
  );
  const fallback = usable.find(
    (row) => row.candidate.provider !== primary.candidate.provider,
  );

  console.log(
    `Primario: ${primary.candidate.provider}/${primary.candidate.modelId}`,
  );
  console.log(
    fallback
      ? `Respaldo: ${fallback.candidate.provider}/${fallback.candidate.modelId}`
      : "Respaldo: NINGUNO — revisa la otra clave",
  );

  if (!fallback) {
    process.exitCode = 1;
  }
}

async function runUnitSmoke(conceptId: number) {
  const concept = concepts.find((item) => item.id === conceptId);
  if (!concept) {
    console.error(`Unknown concept ${conceptId}. Available: 1–18.`);
    process.exitCode = 1;
    return;
  }

  const relevant = misconceptions.filter(
    (item) =>
      item.conceptId === conceptId ||
      item.prerequisiteConcepts.includes(conceptId),
  );
  const allowedMisconceptions = (
    relevant.length > 0 ? relevant : misconceptions
  ).map((item) => item.id);

  const payload = buildTeacherPrompt({
    concept,
    level: "some",
    goalTag: "general",
    locale: "es",
    readingMode: false,
    plainLanguage: false,
    recentMisconceptions: [],
    allowedMisconceptions,
  });

  console.log(`Generando unidad para el concepto ${conceptId}…`);
  console.log(`Prompt: ~${promptTokens(payload)} tokens de entrada\n`);

  const result = await generateStructured({
    schema: unitWireSchema,
    system: payload.system,
    prompt: payload.prompt,
    maxOutputTokens: 1600,
  });

  if (!result.ok) {
    console.error("La generación falló en toda la cadena.", result.error);
    process.exitCode = 1;
    return;
  }

  const unit = unitSchema.parse(
    sanitizeUnit(unitFromWire(result.value), {
      conceptId,
      allowedMisconceptions,
    }),
  );

  console.log(JSON.stringify(unit, null, 2));
  console.log(
    `\nProveedor: ${result.provider} · intentos: ${result.attempts} · formatos: ${unit.exerciseA.format} + ${unit.exerciseB.format}`,
  );
}

const unitArgumentIndex = process.argv.indexOf("--unit");
const unitConceptId =
  unitArgumentIndex >= 0 ? Number(process.argv[unitArgumentIndex + 1]) : null;

const run =
  unitConceptId !== null && Number.isInteger(unitConceptId)
    ? runUnitSmoke(unitConceptId)
    : main();

run.catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
