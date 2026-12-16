import type { Locale } from "@/frontend/shared/lib/locale";
import type { MentorCopy } from "@/shared/domain/types";

import en from "./en.json";
import es from "./es.json";

export function getMentorCopy(locale: Locale): MentorCopy {
  return locale === "en" ? en.mentor : es.mentor;
}
