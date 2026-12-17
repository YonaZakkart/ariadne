import { z } from "zod";

export const OWN_GROQ_KEY_HEADER = "X-Groq-API-Key";
export const ownGroqKeySchema = z
  .string()
  .min(16)
  .max(256)
  .regex(/^[!-~]+$/)
  .optional();
export const SESSION_DELETE_TOKEN_HEADER = "X-Session-Delete-Token";

export function readOwnGroqKey(request: Request) {
  return ownGroqKeySchema.safeParse(
    request.headers.get(OWN_GROQ_KEY_HEADER) ?? undefined,
  );
}
