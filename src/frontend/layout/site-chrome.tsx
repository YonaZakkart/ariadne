"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { Brand } from "@/frontend/layout/brand";
import { LocaleSwitch } from "@/frontend/layout/locale-switch";
import { ThemeToggle } from "@/frontend/layout/theme-toggle";
import { LEGAL_ORDER, legalPages } from "@/shared/content/legal";

const SKIP_LINK =
  "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-on-primary";

export function SiteHeader({ landing = false }: { landing?: boolean } = {}) {
  const nav = useTranslations("ui.nav");
  const common = useTranslations("ui.common");
  const links = [
    { href: "/diagnostico", label: nav("diagnostic") },
    { href: "/mapa", label: nav("map") },
    { href: "/progreso", label: nav("progress") },
  ];

  return (
    <>
      <a href="#main" className={SKIP_LINK}>
        {common("skipToContent")}
      </a>
      <header className={landing ? "border-b border-ink-800" : undefined}>
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-page-x py-4 sm:px-8 lg:px-10">
          <Brand />
          {!landing ? (
            <nav
              aria-label={nav("primaryNavigation")}
              className="hidden items-center gap-1 lg:flex"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-2 font-label text-label-lg text-txt-secondary transition-colors hover:bg-ink-900 hover:text-txt-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ) : null}
          <div className="flex items-center gap-1.5">
            <LocaleSwitch compact />
            <ThemeToggle />
            <AccessibilityMenu variant="compact" />
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  const t = useTranslations("ui.legal");

  return (
    <footer className="border-t border-ink-800">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-page-x py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p className="font-body text-body-sm text-txt-tertiary">
          Ariadne · {new Date().getFullYear()}
        </p>
        <nav
          aria-label={t("navigation")}
          className="-my-2 flex flex-wrap items-center gap-x-5"
        >
          {LEGAL_ORDER.map((slug) => (
            <Link
              key={slug}
              href={legalPages[slug].href}
              className="inline-flex min-h-11 items-center font-label text-label-sm text-txt-tertiary transition-colors hover:text-txt-primary"
            >
              {t(slug)}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
