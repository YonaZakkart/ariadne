import { cookies } from "next/headers";
import { HomeLanding } from "@/frontend/layout/home-landing";
import { LOCALE_COOKIE, normalizeLocale } from "@/frontend/shared/lib/locale";

export default async function Page() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE)?.value);

  return <HomeLanding initialLocale={locale} />;
}
