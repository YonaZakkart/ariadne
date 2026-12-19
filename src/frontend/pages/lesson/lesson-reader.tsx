"use client";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Lightbulb,
  Terminal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { SpeakButton } from "@/frontend/components/a11y/speak-button";
import { Button } from "@/frontend/components/ui/button";
import { highlightPython } from "@/frontend/components/ui/code-block";
import { markViewed } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { lessonPages } from "@/shared/content/lesson-pages";
import type { Lesson } from "@/shared/domain/learning";
import { LessonChat } from "./lesson-chat";
import styles from "./lesson-reader.module.css";
import { Yoro } from "./yoro";

export function LessonReader({ lesson }: { lesson: Lesson }) {
  const t = useTranslations("lessonReader");
  const { locale, readingMode } = usePreferences();
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [error, setError] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const chatId = useId();
  const chatToggle = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  const reading = lessonPages[lesson.id];
  const page = reading?.pages[index];

  useEffect(() => {
    if (mounted.current || index > 0) heading.current?.focus();
    mounted.current = true;
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window)
        window.speechSynthesis.cancel();
    };
  }, [index]);

  if (!reading || !page) return <p>{t("comingSoon")}</p>;
  const labels = [t("definition"), t("example"), t("walkthrough")];
  function go(next: number) {
    setIndex(next);
    setFurthest((current) => Math.max(current, next));
  }
  function startTest() {
    if (!markViewed(lesson.id)) {
      setError(true);
      return;
    }
    router.push(`/lecciones/${lesson.id}/quiz`);
  }
  return (
    <div className="space-y-7">
      <nav
        aria-label={t("steps")}
        className="grid grid-cols-[repeat(3,minmax(0,1fr))_3.5rem] gap-2 sm:gap-4"
      >
        {labels.map((label, step) => (
          <button
            key={label}
            type="button"
            aria-label={`${String(step + 1).padStart(2, "0")} ${label}`}
            aria-current={step === index ? "step" : undefined}
            disabled={step > furthest}
            onClick={() => go(step)}
            className={`flex min-h-12 flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center text-xs transition-colors sm:flex-row sm:justify-start sm:gap-3 sm:px-4 sm:text-left sm:text-sm disabled:cursor-not-allowed disabled:opacity-50 ${step === index ? "border-accent/60 bg-accent/10 text-txt-primary" : "border-ink-800 bg-bg-secondary text-txt-tertiary hover:border-ink-600"}`}
          >
            <span
              className={`flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-xs ${step === index ? "bg-accent text-on-accent" : "bg-ink-800 text-txt-secondary"}`}
            >
              {step < index ? (
                <Check aria-hidden="true" className="size-3.5" />
              ) : (
                String(step + 1).padStart(2, "0")
              )}
            </span>
            <span>{label}</span>
          </button>
        ))}
        <button
          ref={chatToggle}
          type="button"
          aria-label={t("openChat")}
          title={t("openChat")}
          aria-expanded={chatOpen}
          aria-controls={chatOpen ? chatId : undefined}
          onClick={() => setChatOpen((open) => !open)}
          className={`flex min-h-12 items-center justify-center rounded-xl border transition-colors hover:bg-blue-300/10 ${chatOpen ? "border-blue-300/60 bg-blue-300/10 text-blue-300" : "border-ink-800 bg-bg-secondary text-accent"}`}
        >
          <Yoro className="size-9" />
        </button>
      </nav>
      <div
        className={`grid items-start gap-6 ${chatOpen ? "xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.7fr)]" : "grid-cols-1"}`}
      >
        <article className="min-w-0 overflow-hidden rounded-2xl border border-ink-800 bg-bg-secondary">
          <div className="flex items-center justify-between gap-4 border-b border-ink-800 px-6 py-4 sm:px-9">
            <p className="font-mono text-xs tracking-wide text-accent">
              {t("stepCount", {
                current: index + 1,
                total: reading.pages.length,
              })}
            </p>
            <SpeakButton
              text={[
                page.title[locale],
                ...page.paragraphs.map((part) => part[locale]),
                page.takeaway[locale],
              ].join(". ")}
              className="text-txt-secondary"
            />
          </div>
          <div
            className={`min-h-80 space-y-6 px-6 py-8 sm:px-9 sm:py-10 ${readingMode ? "font-reading" : ""}`}
          >
            <h2
              ref={heading}
              tabIndex={-1}
              className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight text-txt-primary sm:text-4xl"
            >
              {page.title[locale]}
            </h2>
            {page.paragraphs.map((part) => (
              <p
                key={part.en}
                className="max-w-prose text-base leading-8 text-txt-secondary sm:text-lg"
              >
                {part[locale]}
              </p>
            ))}
            {page.code && (
              <div className="overflow-hidden rounded-xl border border-ink-800 bg-ink-950">
                <div className="flex items-center gap-2 border-b border-ink-800 px-4 py-3 font-mono text-xs text-txt-tertiary">
                  <Terminal aria-hidden="true" className="size-3.5" /> Python
                </div>
                <pre
                  className={`${styles.code} overflow-x-auto p-5 font-mono text-sm leading-8 text-txt-primary`}
                >
                  <code>{highlightPython(page.code)}</code>
                </pre>
                <div className="border-t border-ink-800 px-5 py-4">
                  <p className="mb-2 text-xs text-txt-tertiary">
                    {t("output")}
                  </p>
                  <output
                    aria-label={t("exampleOutput")}
                    className="block whitespace-pre-wrap font-mono text-sm leading-7 text-txt-primary"
                  >
                    {page.output}
                  </output>
                </div>
              </div>
            )}
            {page.steps && (
              <ol aria-label={t("explanation")} className="space-y-4">
                {page.steps.map((step, position) => (
                  <li key={step.code} className="flex gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-ink-700 font-mono text-xs text-accent">
                      {position + 1}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <code className="break-words font-mono text-sm text-txt-primary">
                        {step.code}
                      </code>
                      <p className="text-sm leading-6 text-txt-secondary">
                        {step.description[locale]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            <div className="flex gap-3 rounded-xl border border-accent/15 bg-accent/5 px-4 py-4">
              <Lightbulb
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-accent"
              />
              <p className="text-sm leading-7 text-txt-secondary">
                {page.takeaway[locale]}
              </p>
            </div>
          </div>
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-800 px-6 py-5 sm:px-9">
            <Button
              variant="ghost"
              disabled={index === 0}
              onClick={() => go(index - 1)}
              className="min-h-12 px-0 text-txt-secondary hover:text-txt-primary"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              {t("previous")}
            </Button>
            <Button
              onClick={() =>
                index === reading.pages.length - 1 ? startTest() : go(index + 1)
              }
              className="min-h-12 rounded-xl bg-accent px-5 font-semibold text-on-accent hover:bg-gold-400"
            >
              {index === reading.pages.length - 1 ? t("takeTest") : t("next")}
              {index === reading.pages.length - 1 ? (
                <BookOpen aria-hidden="true" className="size-4" />
              ) : (
                <ArrowRight aria-hidden="true" className="size-4" />
              )}
            </Button>
            {error && (
              <p role="alert" className="basis-full text-sm text-red-300">
                {t("storageError")}
              </p>
            )}
          </footer>
        </article>
        {chatOpen && (
          <LessonChat
            id={chatId}
            lessonId={lesson.id}
            page={index}
            context={page.title[locale]}
            suggestion={page.suggestion[locale]}
            onClose={() => {
              setChatOpen(false);
              chatToggle.current?.focus();
            }}
          />
        )}
      </div>
    </div>
  );
}
