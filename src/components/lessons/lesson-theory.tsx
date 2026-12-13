"use client";

import { BookOpen, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { FocusBar } from "@/components/layout/focus-bar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { RichText } from "@/components/ui/rich-text";
import { findLessonBySlug } from "@/content/curriculum";
import type { LessonContent } from "@/content/lessons";
import { useCompletedLessons } from "@/lib/progress-storage";
import { cn } from "@/lib/utils";

export function LessonTheory({ lesson }: { lesson: LessonContent }) {
  const [speaking, setSpeaking] = useState(false);
  const [readingMode, setReadingMode] = useState(false);
  const completed = useCompletedLessons();
  const lessonCode = findLessonBySlug(lesson.slug)?.code;
  const isCompleted = lessonCode ? completed.includes(lessonCode) : false;

  function speak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const text = [
      lesson.title,
      lesson.intro,
      ...lesson.sections.flatMap((section) => [
        section.title,
        ...section.paragraphs,
      ]),
    ]
      .join(". ")
      .replaceAll("`", "");

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  }

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FocusBar
        label="Parte 1: Teoría"
        progress={50}
        right={
          <>
            <button
              type="button"
              onClick={speak}
              className={buttonVariants({ variant: "subtle", size: "sm" })}
            >
              {speaking ? (
                <VolumeX className="size-4" aria-hidden="true" />
              ) : (
                <Volume2 className="size-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {speaking ? "Detener" : "Escuchar"}
              </span>
            </button>
            <button
              type="button"
              aria-pressed={readingMode}
              onClick={() => setReadingMode((value) => !value)}
              className={cn(
                buttonVariants({
                  variant: readingMode ? "secondary" : "subtle",
                  size: "sm",
                }),
                readingMode ? "border-primary/35 text-primary" : undefined,
              )}
            >
              <BookOpen className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Modo lectura</span>
            </button>
          </>
        }
      />

      <main className="flex flex-1 flex-col items-center px-5 py-12 sm:px-8">
        <article
          className={cn(
            "flex w-full max-w-[760px] flex-col gap-8",
            readingMode ? "text-[17px] leading-8" : undefined,
          )}
        >
          <header className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-mono-sm text-primary">
                {lesson.moduleLabel}
              </span>
              {isCompleted ? (
                <Badge variant="success">✓ Completada</Badge>
              ) : null}
            </div>
            <h1 className="text-balance font-display text-display-md-mobile text-on-surface sm:text-display-md">
              {lesson.title}
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant">
              <RichText text={lesson.intro} />
            </p>
          </header>

          {lesson.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant"
                >
                  <RichText text={paragraph} />
                </p>
              ))}
              {section.code ? (
                <CodeBlock
                  filename={section.code.filename}
                  meta={
                    section.code.language ? (
                      <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-on-primary-container">
                        {section.code.language}
                      </span>
                    ) : (
                      "Python 3.12"
                    )
                  }
                  source={section.code.source}
                />
              ) : null}
            </section>
          ))}

          <footer className="flex flex-col items-start justify-between gap-4 border-t border-outline pt-6 sm:flex-row sm:items-center">
            <span className="font-body text-body-sm text-on-surface-variant">
              Verifica este concepto con {lesson.quiz.length} preguntas rápidas
              antes de avanzar.
            </span>
            <Link
              href={`/lecciones/${lesson.slug}/quiz`}
              className={cn(buttonVariants({ size: "lg" }), "shrink-0")}
            >
              {isCompleted
                ? "Repasar Quiz de Comprobación →"
                : "Iniciar Quiz de Comprobación →"}
            </Link>
          </footer>
        </article>
      </main>
    </div>
  );
}
