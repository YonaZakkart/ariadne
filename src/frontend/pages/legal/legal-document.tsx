"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { BackLink } from "@/frontend/components/ui/back-link";
import { RichText } from "@/frontend/components/ui/rich-text";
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
        className="mx-auto w-full max-w-6xl px-page-x pt-8 sm:px-8 lg:px-10 lg:pb-20 lg:pt-14"
      >
        <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
          <nav
            aria-label={t("navigation")}
            className="flex flex-col gap-4 lg:pt-2"
          >
            <div>
              <BackLink href="/" label={locale === "en" ? "Back" : "Volver"} />
            </div>
            <ul className="-mx-1 flex flex-wrap gap-x-4 gap-y-1 lg:flex-col lg:gap-1">
              {LEGAL_ORDER.map((item) => {
                const active = item === slug;
                return (
                  <li key={item}>
                    <Link
                      href={legalPages[item].href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-10 items-center rounded-md px-3 font-label text-label-lg transition-colors",
                        active
                          ? "bg-ink-800 text-txt-primary"
                          : "text-txt-secondary hover:bg-ink-800 hover:text-txt-primary",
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
            <header className="flex flex-col gap-3 border-b border-ink-800 pb-6">
              <h1 className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-on-surface sm:text-6xl">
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
                <h2 className="font-headline text-xl font-bold tracking-tight text-on-surface sm:text-2xl">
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
                  <ul className="flex flex-col gap-2 border-l border-ink-800 pl-5">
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

            <p className="border-t border-ink-800 pt-6 font-body text-body-md">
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
    </div>
  );
}
