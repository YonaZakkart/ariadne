"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { RichText } from "@/frontend/components/ui/rich-text";
import { MobileBottomNav } from "@/frontend/layout/sidebar";
import { SiteFooter, SiteHeader } from "@/frontend/layout/site-chrome";
import { normalizeLocale } from "@/frontend/shared/lib/locale";
import { cn } from "@/frontend/shared/lib/utils";
import {
  LEGAL_CONTACT_URL,
  LEGAL_ORDER,
  type LegalSlug,
  legalPages,
} from "@/shared/content/legal";

export function LegalDocument({ slug }: { slug: LegalSlug }) {
  const locale = normalizeLocale(useLocale());
  const t = useTranslations("ui.legal");
  const page = legalPages[slug];
  const updated = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${page.updated}T00:00:00Z`));

  return (
    <div className="min-h-dvh bg-surface">
      <SiteHeader />

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl px-page-x pb-28 pt-8 sm:px-8 lg:px-10 lg:pb-20 lg:pt-14"
      >
        <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label={t("navigation")} className="lg:pt-2">
            <ul className="-mx-1 flex flex-wrap gap-x-4 gap-y-1 lg:flex-col lg:gap-1">
              {LEGAL_ORDER.map((item) => {
                const active = item === slug;
                return (
                  <li key={item}>
                    <Link
                      href={legalPages[item].href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-11 items-center rounded-md px-1 font-label text-label-lg transition-colors lg:px-3",
                        active
                          ? "text-primary lg:bg-primary-container lg:text-on-primary-container"
                          : "text-on-surface-variant hover:text-on-surface",
                      )}
                    >
                      {t(item)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <article className="flex max-w-[68ch] flex-col gap-8">
            <header className="flex flex-col gap-3 border-b border-outline pb-6">
              <h1 className="text-balance font-display text-display-md-mobile text-on-surface sm:text-display-md">
                {page.title[locale]}
              </h1>
              <p className="font-mono text-mono-sm text-on-surface-muted">
                {t("updated")}: <time dateTime={page.updated}>{updated}</time>
              </p>
              <p className="text-pretty font-body text-body-md text-on-surface-variant">
                {page.intro[locale]}
              </p>
            </header>

            {page.sections.map((section) => (
              <section key={section.heading.en} className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {section.heading[locale]}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph.en}
                    className="text-pretty font-body text-body-md text-on-surface-variant"
                  >
                    <RichText text={paragraph[locale]} />
                  </p>
                ))}
                {section.items ? (
                  <ul className="flex flex-col gap-2 border-l border-outline pl-5">
                    {section.items.map((item) => (
                      <li
                        key={item.en}
                        className="text-pretty font-body text-body-md text-on-surface-variant"
                      >
                        <RichText text={item[locale]} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <p className="border-t border-outline pt-6 font-body text-body-md">
              <a
                href={LEGAL_CONTACT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                {t("contact")}
              </a>
            </p>
          </article>
        </div>
      </main>

      <SiteFooter />
      <MobileBottomNav />
    </div>
  );
}
