"use client";

import { BookOpen, Compass, Sparkles } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/frontend/components/ui/button";
import { SiteFooter, SiteHeader } from "@/frontend/layout/site-chrome";
import type { Locale } from "@/frontend/shared/lib/locale";
import { getUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";
import {
  updateProfile,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { progression, unitTitles } from "@/shared/content/progression";

const stepIcons = [Compass, BookOpen, Sparkles];

export function HomeLanding({ initialLocale }: { initialLocale: Locale }) {
  const router = useRouter();
  const preferences = usePreferences();
  const learning = useLearning();
  const nameRef = useRef<HTMLInputElement>(null);
  const [hydrated, setHydrated] = useState(false);
  const [nameText, setNameText] = useState("");
  const [showName, setShowName] = useState(false);
  const [status, setStatus] = useState<"idle" | "error">("idle");

  useEffect(() => {
    setHydrated(true);
  }, []);

  // Registered users skip the landing and go straight home.
  useEffect(() => {
    if (hydrated && learning.name) router.replace("/home");
  }, [hydrated, learning.name, router]);

  useEffect(() => {
    if (!showName) return;
    nameRef.current?.focus();
    nameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [showName]);

  const locale = hydrated ? preferences.locale : initialLocale;
  const copy = getUiCopy(locale, preferences.plainLanguage);
  const home = copy.home;

  function openName() {
    setShowName(true);
  }

  function enter(name: string) {
    if (!updateProfile(name)) {
      setStatus("error");
      return;
    }
    // Home is the hub: from there the visitor picks Desde 0 or the diagnostic.
    router.push("/home");
  }

  function startDiagnostic(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    enter(nameText.trim() || "Invitado");
  }

  return (
    <div className="min-h-dvh bg-bg">
      <SiteHeader />

      <main
        id="main"
        className="mx-auto w-full max-w-6xl px-page-x sm:px-8 lg:px-10"
      >
        <section className="grid items-center gap-10 border-b border-bg-secondary py-14 sm:py-16 lg:min-h-[500px] lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:py-20">
          <div className="flex flex-col items-start">
            <p className="font-mono text-mono-sm font-semibold uppercase tracking-[0.16em] text-accent">
              {home.eyebrow}
            </p>
            <h1 className="mt-6 max-w-3xl text-balance font-display text-[clamp(3rem,7vw,5.25rem)] font-semibold leading-[0.98] tracking-tight text-txt-primary">
              {home.titleLead}{" "}
              <span className="text-accent">{home.titleThread}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-[17px] leading-7 text-txt-secondary sm:text-lg sm:leading-8">
              {home.lede}
            </p>
            <button
              type="button"
              onClick={openName}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-7 bg-accent text-bg hover:bg-gold-400",
              )}
            >
              {home.primaryCta}
              <span aria-hidden="true" className="ml-2 text-lg">
                →
              </span>
            </button>
            <p className="mt-3 font-body text-body-sm text-txt-tertiary">
              {home.hint}
            </p>
          </div>

          <div className="hidden lg:flex lg:justify-end">
            <Image
              src="/brand/logo.svg"
              alt=""
              width={320}
              height={320}
              priority
              className="h-auto w-52 sm:w-64 lg:w-full lg:max-w-[320px]"
              aria-hidden="true"
            />
          </div>

          {showName ? (
            <form
              onSubmit={startDiagnostic}
              className="scroll-mt-8 rounded-xl border border-bg-secondary bg-bg-secondary p-5 sm:p-6 lg:col-span-2"
            >
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="name"
                  className="font-label text-label-lg font-semibold text-txt-primary"
                >
                  {home.nameTitle}
                </label>
                <button
                  type="button"
                  onClick={() => enter("Invitado")}
                  className="min-h-11 rounded-md px-3 font-label text-label-lg text-txt-secondary transition-colors hover:bg-bg hover:text-txt-primary"
                >
                  {home.nameSkip}
                </button>
              </div>
              <input
                ref={nameRef}
                id="name"
                type="text"
                value={nameText}
                onChange={(event) => setNameText(event.target.value)}
                placeholder={home.namePlaceholder}
                maxLength={20}
                autoComplete="name"
                className="mt-3 w-full rounded-md border border-bg-secondary bg-bg px-4 py-3 font-body text-body-md text-txt-primary placeholder:text-txt-tertiary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              <p className="mt-2 font-body text-body-sm text-txt-tertiary">
                {home.nameHint}
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={!nameText.trim()}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-accent text-bg hover:bg-gold-400",
                  )}
                >
                  {home.nameSubmit}
                  <span aria-hidden="true" className="ml-2 text-lg">
                    →
                  </span>
                </button>
              </div>
              {status === "error" ? (
                <p
                  role="alert"
                  className="mt-3 font-body text-body-sm text-red-400"
                >
                  {home.nameError}
                </p>
              ) : null}
            </form>
          ) : null}
        </section>

        <section className="border-b border-bg-secondary py-12 sm:py-14 lg:py-16">
          <h2 className="font-headline text-headline-md text-txt-primary sm:text-2xl">
            {home.stepsTitle}
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {home.steps.map((step, index) => {
              const Icon = stepIcons[index] ?? Sparkles;
              return (
                <li
                  key={step.title}
                  className="rounded-lg bg-bg-secondary p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="font-mono text-label-lg font-semibold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-title text-title-md font-semibold text-txt-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-pretty font-body text-body-sm leading-6 text-txt-secondary">
                    {step.text}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="border-b border-bg-secondary py-12 sm:py-14 lg:py-16">
          <p className="font-mono text-mono-sm font-semibold uppercase tracking-[0.16em] text-accent">
            {home.progressEyebrow}
          </p>
          <h2 className="mt-4 max-w-xl text-balance font-display text-3xl font-semibold leading-tight text-txt-primary sm:text-4xl">
            {home.progressTitle}
          </h2>
          <p className="mt-4 max-w-lg text-pretty font-body text-body-md leading-7 text-txt-secondary">
            {home.progressDescription}
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {unitTitles[locale].map((title, index) => {
              const lessons = progression.filter(
                (lesson) => lesson.unit === index + 1,
              );
              return (
                <article
                  key={title}
                  className="rounded-xl bg-bg-secondary p-5 sm:p-6"
                >
                  <p className="font-mono text-mono-sm font-semibold text-accent">
                    {lessons.length} {home.lessonCount}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-txt-primary">
                    {title}
                  </h3>
                  <ul className="mt-4 space-y-1 border-t border-bg-secondary pt-4 font-body text-body-sm leading-6 text-txt-secondary">
                    {lessons.slice(0, 3).map((lesson) => (
                      <li key={lesson.id}>
                        {lesson.id} {lesson.title[locale]}
                      </li>
                    ))}
                    {lessons.length > 3 ? (
                      <li aria-label={home.lessonCount}>…</li>
                    ) : null}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className="my-8 rounded-xl bg-green-950 px-5 py-10 text-center text-green-50 sm:my-10 sm:px-8 sm:py-12">
          <h2 className="text-balance font-display text-3xl font-semibold text-txt-primary sm:text-4xl">
            {home.nextTitle}
          </h2>
          <p className="mt-3 font-body text-body-md text-txt-secondary">
            {home.nextDescription}
          </p>
          <button
            type="button"
            onClick={openName}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 bg-accent text-bg hover:bg-gold-400",
            )}
          >
            {home.primaryCta}
            <span aria-hidden="true" className="ml-2 text-lg">
              →
            </span>
          </button>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
