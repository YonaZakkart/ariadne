import { readFile, writeFile } from "node:fs/promises";
import {
  evaluateCriticCases,
  evaluationFileSchema,
  renderCriticReport,
} from "../src/backend/ai/evaluation";
import { buildCriticPrompt } from "../src/backend/ai/prompts/critic";
import { generateStructured } from "../src/backend/ai/provider";
import { criticVerdictSchema } from "../src/backend/ai/schemas";

async function main() {
  const baseline = evaluationFileSchema.parse(
    JSON.parse(
      await readFile("src/shared/content/eval/critic-cases.json", "utf8"),
    ),
  );
  const result = await evaluateCriticCases(baseline, async (input) => {
    const response = await generateStructured({
      schema: criticVerdictSchema,
      ...buildCriticPrompt(input),
    });
    return response.ok
      ? { verdict: response.value, provider: response.provider }
      : null;
  });
  await writeFile(
    "src/shared/content/eval/REPORT.md",
    renderCriticReport(result),
  );
  console.log(
    `Critic: ${result.jointMatches}/${result.total} joint matches; ${result.unavailable} unavailable. ${result.passed ? "PASS" : "FAIL"}`,
  );
  if (!result.passed) process.exitCode = 1;
}

main().catch((error: unknown) => {
  // Validation messages are fixed; raw provider errors may contain request data.
  console.error(
    error instanceof Error && error.message.startsWith("Human review")
      ? error.message
      : "Critic evaluation could not run. Check the baseline and configuration.",
  );
  process.exitCode = 1;
});
