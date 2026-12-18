import {
  OWN_GROQ_KEY_HEADER,
  ownGroqKeySchema,
} from "@/shared/contracts/own-key";

export const OWN_KEY_CHANGED = "ariadne-own-key-changed";
const KEY = "ariadne.groq-key";

export function saveOwnKey(value: string): boolean {
  const key = value.trim();
  if (key && !ownGroqKeySchema.safeParse(key).success) return false;
  try {
    if (key) sessionStorage.setItem(KEY, key);
    else sessionStorage.removeItem(KEY);
    window.dispatchEvent(new Event(OWN_KEY_CHANGED));
    return true;
  } catch {
    return false;
  }
}

/** Asks the server to check a candidate key against Groq (no session needed). */
export async function validateOwnKey(key: string): Promise<boolean> {
  try {
    const response = await fetch("/api/yoro/validate-key", {
      method: "POST",
      headers: { [OWN_GROQ_KEY_HEADER]: key },
    });
    if (!response.ok) return false;
    const body: unknown = await response.json();
    return (
      typeof body === "object" &&
      body !== null &&
      "ok" in body &&
      body.ok === true
    );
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
