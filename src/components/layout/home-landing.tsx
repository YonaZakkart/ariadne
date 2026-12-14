"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { AccessibilityMenu } from "@/components/layout/accessibility-menu";
import { Brand } from "@/components/layout/brand";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { MobileBottomNav } from "@/components/layout/sidebar";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ThreadMotif } from "@/components/layout/thread-motif";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/lib/locale";
import { usePreferences } from "@/lib/preferences";
import { getUiCopy } from "@/lib/ui-copy";
import { cn } from "@/lib/utils";

export function HomeLanding({ initialLocale }: { initialLocale: Locale }) {
  const preferences = usePreferences();
  const t = useTranslations("ui.nav");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const copy = getUiCopy(
    hydrated ? preferences.locale : initialLocale,
    preferences.plainLanguage,
  );

  const links = [
    { href: "/diagnostico", label: copy.nav.diagnostic },
    { href: "/mapa", label: copy.nav.map },
    { href: "/progreso", label: copy.nav.progress },
  ];

  return (
    <div className="min-h-dvh bg-surface">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-label focus:text-label-lg focus:text-on-primary"
      >
        {copy.common.skipToContent}
      </a>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-page-x py-4 sm:px-8 lg:px-10">
        <Brand />
        <nav
          aria-label={t("primaryNavigation")}
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 font-label text-label-lg text-on-surface-variant transition-colors hover:bg-surface-elevated hover:text-on-surface"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <LocaleSwitch compact />
          <ThemeToggle />
          <AccessibilityMenu variant="compact" />
        </div>
      </header>

      <main
        id="main"
        className="mx-auto w-full max-w-6xl px-page-x pb-28 pt-10 sm:px-8 lg:px-10 lg:pb-24 lg:pt-20"
      >
        <section className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col items-start">
            <p className="font-mono text-mono-sm uppercase tracking-[0.18em] text-primary">
              {copy.home.eyebrow}
            </p>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-tight text-on-surface">
              {copy.home.titleLead}{" "}
              <span className="text-primary">{copy.home.titleThread}</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-[18px] leading-8 text-on-surface-variant">
              {copy.home.lede}
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/diagnostico"
                className={buttonVariants({ size: "lg" })}
              >
                {copy.home.primaryCta}
              </Link>
              <Link
                href="/mapa"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                {copy.home.secondaryCta}
              </Link>
            </div>
            <p className="mt-4 font-mono text-mono-sm text-on-surface-muted">
              {copy.home.hint}
            </p>
          </div>

          <figure className="flex flex-col items-center gap-4">
            <ThreadMotif className="w-full max-w-[240px] sm:max-w-[360px] lg:max-w-[420px]" />
            <figcaption className="max-w-sm text-balance text-center font-body text-body-sm text-on-surface-muted">
              {copy.home.motifCaption}
            </figcaption>
          </figure>
        </section>

        <section className="mt-16 border-t border-outline pt-10 lg:mt-24">
          <h2 className="font-headline text-headline-md text-on-surface">
            {copy.home.stepsTitle}
          </h2>
          <ol className="mt-8 grid sm:grid-cols-3">
            {copy.home.steps.map((step, index) => (
              <li
                key={step.title}
                className="relative flex flex-col gap-2 border-l border-primary/40 pb-8 pl-6 last:pb-0 sm:border-l-0 sm:border-t sm:pb-0 sm:pl-0 sm:pr-8 sm:pt-6"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[5px] top-1 size-2.5 rounded-full sm:-top-[5px] sm:left-0",
                    index === copy.home.steps.length - 1
                      ? "bg-primary"
                      : "border border-primary bg-surface",
                  )}
                />
                <h3 className="font-title text-title-md text-on-surface">
                  {step.title}
                </h3>
                <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-outline">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-page-x py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p className="font-body text-body-sm text-on-surface-muted">
            Ariadne · PySistemas · {new Date().getFullYear()}
          </p>
          <nav
            aria-label={t("footerNavigation")}
            className="-my-2 flex flex-wrap items-center gap-x-5"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center font-label text-label-sm text-on-surface-muted transition-colors hover:text-on-surface"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>

      <MobileBottomNav />
    </div>
  );
}
