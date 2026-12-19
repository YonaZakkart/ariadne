import {
  buildYoroChatPrompt,
  yoroAnswerSchema,
} from "@/backend/ai/prompts/yoro";
import { generateStructured } from "@/backend/ai/provider";
import { invalidBody } from "@/backend/server/api-response";
import { authorizeYoro, readYoroBody, yoroJson } from "@/backend/server/yoro";
import { lessonPages } from "@/shared/content/lesson-pages";
import { progression } from "@/shared/content/progression";
import { yoroCopy } from "@/shared/content/yoro-copy";
import {
  yoroChatRequestSchema,
  yoroChatResponseSchema,
} from "@/shared/contracts/yoro";
import { rejectsYoroRequest } from "@/shared/domain/yoro-policy";

export async function POST(request: Request) {
  const parsed = await readYoroBody(request, yoroChatRequestSchema);
  if (parsed.response) return parsed.response;
  const input = parsed.data;
  if (
    !progression.some(
      (lesson) => lesson.id === input.lessonId && lesson.ready,
    ) ||
    !lessonPages[input.lessonId]?.pages[input.page]
  )
    return invalidBody("Lesson is not available.");
  const copy = yoroCopy[input.locale];
  const why =
    /^(?:¿?por qu[eé]|why)[?¿.! ]*$/i.test(input.message.trim()) &&
    input.history.at(-1)?.role === "assistant" &&
    input.history.at(-1)?.content === copy.offTopic;
  const blocked = rejectsYoroRequest(input.message);
  const access = await authorizeYoro(request, !blocked && !why);
  if (access.response) return access.response;
  if (why)
    return yoroJson(
      yoroChatResponseSchema.parse({
        reply: copy.reason,
        source: "static",
        status: "off_topic",
      }),
    );
  if (blocked)
    return yoroJson(
      yoroChatResponseSchema.parse({
        reply: copy.offTopic,
        source: "static",
        status: "off_topic",
      }),
    );
  const reply = (text: string, status: "unavailable" | "limit") =>
    yoroJson(
      yoroChatResponseSchema.parse({ reply: text, source: "static", status }),
    );
  if (!access.allowed)
    return reply(
      access.unavailable ? copy.unavailable : copy.limit,
      access.unavailable ? "unavailable" : "limit",
    );
  try {
    const result = await generateStructured({
      ...buildYoroChatPrompt(input),
      schema: yoroAnswerSchema,
      groqApiKey: access.groqApiKey,
      maxOutputTokens: 1000,
      timeoutMs: 6000,
    });
    if (result.ok) {
      const answer = yoroAnswerSchema.safeParse(result.value);
      if (answer.success) {
        const { topic } = answer.data;
        const fixed = topic === "off_topic" ? copy.offTopic : undefined;
        return yoroJson(
          yoroChatResponseSchema.parse({
            reply: fixed ?? answer.data.reply,
            source: fixed ? "static" : result.provider,
            status: topic === "off_topic" ? "off_topic" : "answered",
          }),
        );
      }
    }
  } catch {
    console.warn("[yoro] response unavailable");
  }
  return reply(copy.unavailable, "unavailable");
}
