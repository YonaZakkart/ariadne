import type { MentorCopy } from "@/domain/types";
import type { Locale } from "@/lib/locale";

import en from "./en.json";
import es from "./es.json";

export function getMentorCopy(locale: Locale): MentorCopy {
  return locale === "en" ? en.mentor : es.mentor;
}
