import {
  OWN_GROQ_KEY_HEADER,
  ownGroqKeySchema,
} from "@/shared/contracts/own-key";

const KEY = "ariadne.groq-key";

export function saveOwnKey(value: string): boolean {
  const key = value.trim();
  if (key && !ownGroqKeySchema.safeParse(key).success) return false;
  try {
    if (key) sessionStorage.setItem(KEY, key);
    else sessionStorage.removeItem(KEY);
    return true;
  } catch {
    return false;
  }
}

export function hasOwnKey(): boolean {
  return Object.keys(getOwnKeyHeaders()).length > 0;
}

export function getOwnKeyHeaders(): Record<string, string> {
  try {
    const result = ownGroqKeySchema.safeParse(
      sessionStorage.getItem(KEY) ?? undefined,
    );
    return result.success && result.data
      ? { [OWN_GROQ_KEY_HEADER]: result.data }
      : {};
  } catch {
    return {};
  }
}
