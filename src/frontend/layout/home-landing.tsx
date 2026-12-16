"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/frontend/components/ui/button";
import { MobileBottomNav } from "@/frontend/layout/sidebar";
import { SiteFooter, SiteHeader } from "@/frontend/layout/site-chrome";
import { ThreadMotif } from "@/frontend/layout/thread-motif";
import { createSession, setGoal } from "@/frontend/services/api/client";
import type { Locale } from "@/frontend/shared/lib/locale";
import { getUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import { usePreferences } from "@/frontend/shared/stores/preferences";

export function HomeLanding({ initialLocale }: { initialLocale: Locale }) {
  const router = useRouter();
  const preferences = usePreferences();
  const [hydrated, setHydrated] = useState(false);
  const [goalText, setGoalText] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  useEffect(() => {
    setHydrated(true);
  }, []);

  const copy = getUiCopy(
    hydrated ? preferences.locale : initialLocale,
    preferences.plainLanguage,
  );

  async function startDiagnostic(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!goalText.trim()) return;

    setStatus("loading");
    try {
      await createSession();
      await setGoal(
        goalText.trim(),
        hydrated ? preferences.locale : initialLocale,
      );
      router.push("/diagnostico");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-dvh bg-surface">
      <SiteHeader />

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
            <form
              onSubmit={startDiagnostic}
              className="mt-8 flex w-full max-w-xl flex-col gap-3"
            >
              <label
                htmlFor="goal"
                className="font-label text-label-lg text-on-surface"
              >
                {copy.flow.goalLabel}
              </label>
              <textarea
                id="goal"
                value={goalText}
                onChange={(event) => setGoalText(event.target.value)}
                placeholder={copy.flow.goalPlaceholder}
                maxLength={500}
                rows={3}
                disabled={status === "loading"}
                className="resize-y rounded-md border border-outline bg-surface-card px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <p className="font-body text-body-sm text-on-surface-muted">
                {copy.flow.goalHint}
              </p>
              <div className="flex w-full flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={!goalText.trim() || status === "loading"}
                  className={buttonVariants({ size: "lg" })}
                >
                  {status === "loading"
                    ? copy.flow.goalLoading
                    : copy.home.primaryCta}
                </button>
                <Link
                  href="/mapa"
                  className={buttonVariants({
                    variant: "secondary",
                    size: "lg",
                  })}
                >
                  {copy.home.secondaryCta}
                </Link>
              </div>
              {status === "error" ? (
                <p role="alert" className="font-body text-body-sm text-error">
                  {copy.flow.goalError} {copy.flow.retry}
                </p>
              ) : null}
            </form>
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

      <SiteFooter />

      <MobileBottomNav />
    </div>
  );
}
