import { createHash } from "node:crypto";
import { z } from "zod";

import { conceptById } from "@/shared/content/concepts";
import { findCachedUnit } from "@/shared/content/lessons-cache";
import { misconceptionById } from "@/shared/content/misconceptions";
import { buildCriticPrompt, type CriticPromptInput } from "./prompts/critic";
import { MODELS, type ProviderName } from "./provider";
import {
  type CriticVerdict,
  criticVerdictSchema,
  exerciseSchema,
  validateCriticVerdict,
} from "./schemas";

const verdictSchema = z.object({
  correct: z.boolean(),
  misconception: z.string().min(1).nullable(),
});
const caseSchema = z.object({
  id: z.string().regex(/^C\d{2}$/),
  conceptId: z.number().int().positive(),
  locale: z.enum(["es", "en"]),
  exerciseId: z.string().min(1),
  studentAnswer: z.string().min(1).max(1200),
  expectedVerdict: verdictSchema,
  rationale: z.string().min(1),
});
type EvaluationCase = z.infer<typeof caseSchema>;

export function resolveEvaluationCase(item: EvaluationCase): CriticPromptInput {
  const concept = conceptById.get(item.conceptId);
  const cached = findCachedUnit(item.conceptId, item.locale);
  if (!concept || !cached || cached.exerciseB.id !== item.exerciseId) {
    throw new Error(`Unknown curated exercise for case ${item.id}`);
  }
  const exercise = exerciseSchema.parse(cached.exerciseB);
  const label = item.expectedVerdict.misconception;
  if (
    (item.expectedVerdict.correct && label !== null) ||
    (label !== null &&
      (!exercise.allowedMisconceptions.includes(label) ||
        !misconceptionById.has(label)))
  ) {
    throw new Error(`Invalid expected misconception for case ${item.id}`);
  }
  return {
    conceptTitle: concept.title[item.locale],
    exercise,
    locale: item.locale,
    studentAnswer: item.studentAnswer,
    misconceptionLabels: exercise.allowedMisconceptions.map((id) => {
      const info = misconceptionById.get(id);
      if (!info) throw new Error(`Unknown taxonomy label ${id}`);
      return { id, label: info.label[item.locale] };
    }),
  };
}

export const evaluationFileSchema = z
  .object({
    version: z.literal(1),
    humanReview: z.object({
      status: z.enum(["pending", "reviewed"]),
      reviewedBy: z.string().trim().min(1).nullable(),
      reviewedAt: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .nullable(),
    }),
    cases: z.array(caseSchema).length(20),
  })
  .superRefine((file, ctx) => {
    if (
      file.humanReview.status === "reviewed" &&
      (!file.humanReview.reviewedBy || !file.humanReview.reviewedAt)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Human review requires reviewer and date",
      });
    }
    if (
      new Set(file.cases.map((item) => item.id)).size !== 20 ||
      file.cases.filter((item) => item.expectedVerdict.correct).length !== 8 ||
      file.cases.filter(
        (item) =>
          !item.expectedVerdict.correct &&
          item.expectedVerdict.misconception !== null,
      ).length < 6 ||
      file.cases.filter(
        (item) =>
          !item.expectedVerdict.correct &&
          item.expectedVerdict.misconception === null,
      ).length < 2
    ) {
      ctx.addIssue({
        code: "custom",
        message:
          "Expected 20 unique cases: 8 correct, 12 incorrect, >=6 labelled and >=2 incorrect unlabelled",
      });
    }
    for (const item of file.cases) {
      try {
        resolveEvaluationCase(item);
      } catch {
        ctx.addIssue({
          code: "custom",
          message: `Invalid curated case ${item.id}`,
        });
      }
    }
  });

type EvaluationFile = z.infer<typeof evaluationFileSchema>;
type Judge = (
  input: CriticPromptInput,
) => Promise<{ verdict: CriticVerdict; provider: ProviderName } | null>;
type Verdict = z.infer<typeof verdictSchema>;
interface ResultRow {
  id: string;
  expected: Verdict;
  actual: Verdict | null;
  provider: ProviderName | null;
}

export async function evaluateCriticCases(file: EvaluationFile, judge: Judge) {
  const baseline = evaluationFileSchema.parse(file);
  if (baseline.humanReview.status !== "reviewed")
    throw new Error(
      "Human review of the proposed baseline is required before evaluation. See src/shared/content/eval/REVIEW.md.",
    );
  const inputs = baseline.cases.map(resolveEvaluationCase);
  const digest = createHash("sha256")
    .update(
      JSON.stringify({
        baseline,
        prompts: inputs.map(buildCriticPrompt),
        models: MODELS,
      }),
    )
    .digest("hex");
  const rows: ResultRow[] = [];
  for (const [index, item] of baseline.cases.entries()) {
    const input = inputs[index];
    if (!input) throw new Error("Missing evaluation input");
    try {
      const result = await judge(input);
      if (!result) {
        rows.push({
          id: item.id,
          expected: item.expectedVerdict,
          actual: null,
          provider: null,
        });
        continue;
      }
      const verdict = validateCriticVerdict(
        criticVerdictSchema.parse(result.verdict),
        input.exercise,
      );
      rows.push({
        id: item.id,
        expected: item.expectedVerdict,
        actual: {
          correct: verdict.correct,
          misconception: verdict.misconception,
        },
        provider: result.provider,
      });
    } catch {
      rows.push({
        id: item.id,
        expected: item.expectedVerdict,
        actual: null,
        provider: null,
      });
    }
  }
  const correctMatches = rows.filter(
    (row) => row.actual?.correct === row.expected.correct,
  ).length;
  const labelMatches = rows.filter(
    (row) =>
      row.actual !== null &&
      row.actual.misconception === row.expected.misconception,
  ).length;
  const jointMatches = rows.filter(
    (row) =>
      row.actual?.correct === row.expected.correct &&
      row.actual.misconception === row.expected.misconception,
  ).length;
  return {
    rows,
    digest,
    humanReview: baseline.humanReview,
    timestamp: new Date().toISOString(),
    models: MODELS,
    total: rows.length,
    correctMatches,
    labelMatches,
    jointMatches,
    unavailable: rows.filter((row) => row.actual === null).length,
    passed: jointMatches / rows.length >= 0.85,
  };
}

export function renderCriticReport(
  result: Awaited<ReturnType<typeof evaluateCriticCases>>,
): string {
  const ratio = (matches: number) =>
    `${matches}/${result.total} (${((100 * matches) / result.total).toFixed(1)}%)`;
  const verdict = (value: Verdict | null) =>
    value
      ? `${value.correct}; ${value.misconception ?? "null"}`
      : "unavailable";
  return [
    "# Critic evaluation report",
    "",
    `UTC: ${result.timestamp}`,
    `Baseline reviewer: ${result.humanReview.reviewedBy} (${result.humanReview.reviewedAt})`,
    `Input/prompt/model SHA-256: \`${result.digest}\``,
    `Models: Groq \`${result.models.groq}\`; Gemini \`${result.models.gemini}\`.`,
    "",
    `Correct agreement: ${ratio(result.correctMatches)}`,
    `Misconception agreement: ${ratio(result.labelMatches)}`,
    `Joint agreement: ${ratio(result.jointMatches)} — ${result.passed ? "PASS" : "FAIL"} (target: >=85%).`,
    `Unavailable: ${result.unavailable}/${result.total}; counted as disagreements.`,
    "",
    "Results use the same rubric normalization as production. Joint agreement requires both fields to match for the same case.",
    "Provider fallback/retries are part of each case; this CLI uses synthetic data and does not reserve anonymous-session quota.",
    "",
    "| Case | Expected correct; label | Actual correct; label | Provider | Joint match |",
    "| --- | --- | --- | --- | --- |",
    ...result.rows.map(
      (row) =>
        `| ${row.id} | ${verdict(row.expected)} | ${verdict(row.actual)} | ${row.provider ?? "none"} | ${row.actual?.correct === row.expected.correct && row.actual.misconception === row.expected.misconception ? "yes" : "no"} |`,
    ),
    "",
    "This report covers the backend Critic only. It does not replace the ten integrated browser regression runs.",
    "",
  ].join("\n");
}
