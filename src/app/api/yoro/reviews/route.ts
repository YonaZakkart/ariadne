import {
  buildYoroReviewPrompt,
  yoroVerdictSchema,
} from "@/backend/ai/prompts/yoro";
import { generateStructured } from "@/backend/ai/provider";
import { invalidBody } from "@/backend/server/api-response";
import { authorizeYoro, readYoroBody, yoroJson } from "@/backend/server/yoro";
import { diagnosticPool } from "@/shared/content/diagnostic-exercises";
import { learningBank } from "@/shared/content/learning-bank";
import { progression } from "@/shared/content/progression";
import {
  yoroReviewRequestSchema,
  yoroReviewResponseSchema,
} from "@/shared/contracts/yoro";

export async function POST(request: Request) {
  const parsed = await readYoroBody(request, yoroReviewRequestSchema);
  if (parsed.response) return parsed.response;
  const input = parsed.data;
  const question = [...learningBank, ...diagnosticPool].find(
    (q) =>
      q.id === input.questionId &&
      q.lessonId === input.lessonId &&
      !q.options &&
      (q.kind === "C" || q.kind === "R"),
  );
  if (
    !question ||
    !progression.some((lesson) => lesson.id === input.lessonId && lesson.ready)
  )
    return invalidBody("Written exercise is not available.");
  const access = await authorizeYoro(request);
  if (access.response) return access.response;
  const fallback = (status: "unavailable" | "limit") =>
    yoroJson(
      yoroReviewResponseSchema.parse({
        correct: null,
        feedback: question.explanation[input.locale],
        source: "static",
        status,
      }),
    );
  if (!access.allowed)
    return fallback(access.unavailable ? "unavailable" : "limit");
  try {
    const result = await generateStructured({
      ...buildYoroReviewPrompt(input, question),
      schema: yoroVerdictSchema,
      groqApiKey: access.groqApiKey,
      maxOutputTokens: 500,
      timeoutMs: 6000,
    });
    if (result.ok) {
      const verdict = yoroVerdictSchema.safeParse(result.value);
      if (verdict.success)
        return yoroJson(
          yoroReviewResponseSchema.parse({
            ...verdict.data,
            source: result.provider,
            status: "reviewed",
          }),
        );
    }
  } catch {
    console.warn("[yoro] review unavailable");
  }
  return fallback("unavailable");
}
