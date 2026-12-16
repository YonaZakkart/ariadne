"use client";

import { BookOpen, Check } from "lucide-react";
import Link from "next/link";

import { SpeakButton } from "@/frontend/components/a11y/speak-button";
import { Badge } from "@/frontend/components/ui/badge";
import { Button, buttonVariants } from "@/frontend/components/ui/button";
import { CodeBlock } from "@/frontend/components/ui/code-block";
import { RichText } from "@/frontend/components/ui/rich-text";
import { FocusBar } from "@/frontend/layout/focus-bar";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import {
  setPreferences,
  usePreferences,
} from "@/frontend/shared/stores/preferences";
import { useCompletedLessons } from "@/frontend/shared/stores/progress-storage";
import { findLessonBySlug } from "@/shared/content/curriculum";
import type { LessonContent } from "@/shared/content/lessons";

export function LessonTheory({ lesson }: { lesson: LessonContent }) {
  const preferences = usePreferences();
  const copy = useUiCopy();
  const completed = useCompletedLessons();
  const lessonCode = findLessonBySlug(lesson.slug)?.code;
  const isCompleted = lessonCode ? completed.includes(lessonCode) : false;

  const speechText = [
    lesson.title,
    lesson.intro,
    ...lesson.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
    ]),
  ].join(". ");

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FocusBar
        label={copy.lesson.part1}
        progress={50}
        right={
          <>
            <SpeakButton text={speechText} />
            <Button
              variant={preferences.readingMode ? "secondary" : "subtle"}
              size="sm"
              aria-pressed={preferences.readingMode}
              onClick={() =>
                setPreferences({ readingMode: !preferences.readingMode })
              }
            >
              <BookOpen className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">{copy.settings.reading}</span>
            </Button>
          </>
        }
      />

      <main
        id="main"
        tabIndex={-1}
        className="flex flex-1 flex-col items-center px-5 py-12 sm:px-8"
      >
        <article className="flex w-full max-w-[760px] flex-col gap-8">
          <header className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-mono-sm text-primary">
                {lesson.moduleLabel}
              </span>
              {isCompleted ? (
                <Badge variant="success">
                  <Check className="size-3.5" aria-hidden="true" />
                  {copy.lesson.completed}
                </Badge>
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
              {copy.lesson.verifyHint}
            </span>
            <Link
              href={`/lecciones/${lesson.slug}/quiz`}
              className={buttonVariants({ size: "lg", className: "shrink-0" })}
            >
              {isCompleted ? copy.lesson.reviewQuiz : copy.lesson.startQuiz}
            </Link>
          </footer>
        </article>
      </main>
    </div>
  );
}
