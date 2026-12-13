"use client";

import { ArrowRight, Compass, Map as MapIcon, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { LocaleSelector } from "@/components/layout/locale-selector";
import { buttonVariants } from "@/components/ui/button";
import {
  LOCALE_COOKIE,
  LOCALE_STORAGE_KEY,
  type Locale,
  normalizeLocale,
} from "@/lib/locale";
import { cn } from "@/lib/utils";

interface LandingCopy {
  kicker: string;
  motto: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  otherMottoLabel: string;
  features: { title: string; description: string; icon: typeof Compass }[];
}

const COPY: Record<Locale, LandingCopy> = {
  es: {
    kicker: "Aprende Python con un mapa, no con una lista",
    motto: "Sigue el hilo de vuelta a lo que todavía no entiendes.",
    description:
      "Un diagnóstico breve detecta tus puntos ciegos, el mapa ordena los prerrequisitos y cada lección vuelve sobre la idea exacta que necesitas reforzar.",
    primaryCta: "Empezar diagnóstico",
    secondaryCta: "Explorar el mapa",
    otherMottoLabel: "English version",
    features: [
      {
        title: "Diagnóstico con calibración",
        description:
          "No solo mide aciertos: distingue lo que sabes con seguridad de lo que aciertas por intuición.",
        icon: Compass,
      },
      {
        title: "Ruta con prerrequisitos",
        description:
          "Las lecciones se desbloquean en orden para que nunca estudies una idea antes de su base.",
        icon: MapIcon,
      },
      {
        title: "Progreso real",
        description:
          "Tu avance se guarda en este navegador y actualiza el mapa, el informe y las recomendaciones.",
        icon: Sparkles,
      },
    ],
  },
  en: {
    kicker: "Learn Python with a map, not a list",
    motto: "Follow the thread back to what you don't understand yet.",
    description:
      "A short diagnostic finds your blind spots, the map orders prerequisites, and every lesson returns to the exact idea you need to reinforce.",
    primaryCta: "Start diagnostic",
    secondaryCta: "Explore the map",
    otherMottoLabel: "Versión en español",
    features: [
      {
        title: "Calibrated diagnostic",
        description:
          "It does more than count correct answers: it separates what you know for sure from lucky guesses.",
        icon: Compass,
      },
      {
        title: "Prerequisite path",
        description:
          "Lessons unlock in order so you never study an idea before its foundation.",
        icon: MapIcon,
      },
      {
        title: "Real progress",
        description:
          "Your progress is saved in this browser and updates the map, report and recommendations.",
        icon: Sparkles,
      },
    ],
  },
};

function persistLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Storage can be unavailable in private contexts; the UI still works.
  }

  // biome-ignore lint/suspicious/noDocumentCookie: the cookie lets the server render the correct lang attribute.
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;SameSite=Lax`;
  document.documentElement.lang = locale;
  document.documentElement.dataset.locale = locale;
}

export function HomeLanding({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      stored = null;
    }
    const next = normalizeLocale(stored ?? initialLocale);
    setLocale(next);
    document.documentElement.lang = next;
    document.documentElement.dataset.locale = next;
  }, [initialLocale]);

  function chooseLocale(next: Locale) {
    setLocale(next);
    persistLocale(next);
  }

  const copy = COPY[locale];
  const otherLocale: Locale = locale === "es" ? "en" : "es";
  const other = COPY[otherLocale];

  return (
    <div className="min-h-dvh bg-surface">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-page-x py-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md border border-primary/40 bg-primary/15 text-primary">
            <Compass className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-title text-title-md text-on-surface">
              Ariadne
            </span>
            <span className="font-mono text-mono-xs uppercase tracking-widest text-on-surface-variant">
              PySistemas
            </span>
          </span>
        </Link>
        <LocaleSelector value={locale} onChange={chooseLocale} />
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-page-x pb-16 pt-10 sm:px-8 lg:gap-24 lg:px-10 lg:pb-24 lg:pt-20">
        <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full border border-primary/35 bg-primary/10 px-3 py-1 font-mono text-mono-sm text-on-primary-container">
              {copy.kicker}
            </span>
            <div className="flex flex-col gap-4">
              <h1 className="font-display text-[clamp(3.25rem,10vw,6.5rem)] font-bold leading-[0.95] tracking-tight text-on-surface">
                Ariadne
              </h1>
              <p className="max-w-2xl text-balance font-headline text-headline-lg text-on-surface sm:text-[28px] sm:leading-9">
                {copy.motto}
              </p>
              <p
                lang={otherLocale}
                className="max-w-2xl text-pretty font-body text-body-md text-on-surface-muted"
              >
                {other.motto}
              </p>
            </div>
            <p className="max-w-2xl text-pretty font-body text-body-md text-on-surface-variant">
              {copy.description}
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/diagnostico"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                {copy.primaryCta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/mapa"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                {copy.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-outline bg-surface-card p-6 shadow-card sm:p-8">
            <div
              className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-primary/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-5">
              <span className="font-mono text-mono-xs uppercase tracking-[0.2em] text-primary">
                Ruta sugerida · 9 lecciones
              </span>
              <ol className="flex flex-col gap-3">
                {[
                  ["01.1", "Objetos, identidad y tipo"],
                  ["01.2", "Mutabilidad y referencias"],
                  ["01.3", "Tuplas y contratos hashables"],
                  ["02.1", "Comprensiones y pereza"],
                  ["02.2", "Ámbitos y cierres"],
                  ["02.3", "Decoradores y contexto"],
                  ["03.1", "Descriptores y metaclases"],
                  ["03.2", "asyncio, hilos y GIL"],
                  ["03.3", "Protocol y TypeVar"],
                ].map(([code, title], index) => (
                  <li key={code} className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-mono-xs",
                        index === 0
                          ? "border-map-available/50 bg-map-available-container text-on-map-available-container"
                          : "border-outline bg-surface-elevated text-on-surface-muted",
                      )}
                    >
                      {index + 1}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-muted">
                      {code}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {title}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="border-t border-outline pt-4 font-body text-body-sm text-on-surface-muted">
                Empiezas en <strong className="text-on-surface">0 / 9</strong>.
                Completa el quiz de cada lección para desbloquear la siguiente.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {copy.features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="flex flex-col gap-3 rounded-lg border border-outline bg-surface-card p-5"
              >
                <span className="flex size-9 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <h2 className="font-title text-title-md text-on-surface">
                  {feature.title}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </section>
      </main>

      <footer className="border-t border-outline">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-page-x py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p className="font-body text-body-sm text-on-surface-muted">
            Ariadne · PySistemas · {new Date().getFullYear()}
          </p>
          <p className="font-mono text-mono-xs uppercase tracking-widest text-on-surface-muted">
            {copy.otherMottoLabel}: {other.motto}
          </p>
        </div>
      </footer>
    </div>
  );
}
