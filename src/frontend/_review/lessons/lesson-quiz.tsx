"use client";

import { Check, FileText, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { SpeakButton } from "@/frontend/components/a11y/speak-button";
import { Badge } from "@/frontend/components/ui/badge";
import { Button, buttonVariants } from "@/frontend/components/ui/button";
import { CodeBlock } from "@/frontend/components/ui/code-block";
import { RichText } from "@/frontend/components/ui/rich-text";
import { FocusBar } from "@/frontend/layout/focus-bar";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn, scrollToTop } from "@/frontend/shared/lib/utils";
import { completeLesson } from "@/frontend/shared/stores/progress-storage";
import { findLessonBySlug } from "@/shared/content/curriculum";
import type { LessonContent } from "@/shared/content/lessons";

export function LessonQuiz({ lesson }: { lesson: LessonContent }) {
  const router = useRouter();
  const copy = useUiCopy();
  const [index, setIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const question = lesson.quiz[index];
  if (!question) return null;
  const activeQuestion = question;

  const lessonCode = findLessonBySlug(lesson.slug)?.code;
  const selected = activeQuestion.options.find(
    (option) => option.id === selectedOptionId,
  );
  const answered = selected !== undefined;
  const isCorrect = selected?.correct ?? false;
  const isLast = index === lesson.quiz.length - 1;
  const progress = Math.round(((index + 1) / lesson.quiz.length) * 100);
  const correctCount = Object.values(answers).filter(Boolean).length;
  const allCorrect = correctCount === lesson.quiz.length;

  function choose(optionId: string, correct: boolean) {
    if (answered) return;
    setSelectedOptionId(optionId);
    setAnswers((previous) => ({ ...previous, [activeQuestion.id]: correct }));
  }

  function next() {
    if (!answered || isLast) return;
    setIndex(index + 1);
    setSelectedOptionId(null);
    scrollToTop();
  }

  function restart() {
    setIndex(0);
    setSelectedOptionId(null);
    setAnswers({});
    scrollToTop();
  }

  function finish() {
    if (lessonCode) completeLesson(lessonCode);
    router.push("/mapa");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FocusBar
        label={`${copy.lesson.quiz} · ${index + 1}/${lesson.quiz.length}`}
        progress={progress}
        tone={isCorrect ? "success" : "primary"}
        labelTone={isCorrect ? "success" : "muted"}
        right={
          <Link
            href={`/lecciones/${lesson.slug}`}
            className={buttonVariants({ variant: "subtle", size: "sm" })}
          >
            <FileText className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{copy.lesson.viewTheory}</span>
          </Link>
        }
      />

      <main
        id="main"
        tabIndex={-1}
        className="flex flex-1 flex-col items-center px-5 py-10 sm:px-8"
      >
        <div className="flex w-full max-w-[760px] flex-col gap-6">
          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Badge variant="warning">{question.badge}</Badge>
              <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                {copy.lesson.question} {index + 1} {copy.lesson.of}{" "}
                {lesson.quiz.length}
              </span>
            </div>
            <h1 className="text-balance font-headline text-headline-lg text-on-surface">
              {question.prompt}
            </h1>
          </section>

          <CodeBlock
            filename={question.code.filename}
            meta={question.code.language ?? "Python 3.12"}
            source={question.code.source}
          />

          <section
            aria-label={copy.lesson.optionsLabel}
            className="flex flex-col gap-3"
          >
            {question.options.map((option) => {
              const chosen = option.id === selectedOptionId;
              const showCorrect = answered && option.correct;
              const showIncorrect = answered && chosen && !option.correct;

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={answered}
                  aria-pressed={chosen}
                  onClick={() => choose(option.id, option.correct)}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 rounded-md border px-5 py-4 text-left transition-colors",
                    showCorrect
                      ? "border-success/50 bg-success-container"
                      : showIncorrect
                        ? "border-error/50 bg-error-container"
                        : "border-outline bg-surface-card",
                    !answered ? "hover:bg-surface-elevated" : undefined,
                  )}
                >
                  <span
                    className={cn(
                      "font-body text-body-md",
                      answered && !chosen && !showCorrect
                        ? "text-on-surface-variant"
                        : "text-on-surface",
                    )}
                  >
                    <RichText text={option.text} />
                  </span>
                  {showCorrect ? (
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-success/40 bg-surface-code/60 px-3 py-1 font-label text-label-sm text-on-success-container">
                      <Check className="size-3.5" aria-hidden="true" />
                      {copy.lesson.correct}
                    </span>
                  ) : showIncorrect ? (
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-error/40 bg-surface-code/60 px-3 py-1 font-label text-label-sm text-on-error-container">
                      <X className="size-3.5" aria-hidden="true" />
                      {copy.lesson.incorrect}
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-sm border border-outline bg-surface-elevated px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant">
                      {option.id}
                    </span>
                  )}
                </button>
              );
            })}
          </section>

          {answered ? (
            <section
              aria-label={copy.lesson.feedbackLabel}
              aria-live="polite"
              className="flex flex-col gap-4 rounded-lg border border-outline bg-surface-card p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge
                  variant={isCorrect ? "success" : "error"}
                  className="font-mono text-mono-sm"
                >
                  {isCorrect
                    ? copy.lesson.conceptVerified
                    : `${copy.lesson.misconception}: ${question.misconception.replace(/^malentendido:\s*/, "")}`}
                </Badge>
                <SpeakButton
                  text={`${activeQuestion.prompt}. ${activeQuestion.explanation}`}
                />
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="font-title text-title-md text-on-surface">
                  {copy.lesson.why}
                </h2>
                <p className="text-pretty font-body text-body-md text-on-surface-variant">
                  <RichText text={question.explanation} />
                </p>
              </div>
            </section>
          ) : null}

          {isLast && answered ? (
            <section
              aria-label={copy.lesson.quiz}
              className={cn(
                "flex flex-col gap-3 rounded-lg border p-6",
                allCorrect
                  ? "border-success/35 bg-success-container"
                  : "border-primary/35 bg-primary-container",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge variant={allCorrect ? "success" : "warning"}>
                  {allCorrect
                    ? copy.lesson.perfect
                    : `${copy.lesson.score}: ${correctCount} ${copy.lesson.of} ${lesson.quiz.length}`}
                </Badge>
                <Button variant="subtle" size="sm" onClick={restart}>
                  {copy.lesson.repeat}
                </Button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {allCorrect ? copy.lesson.perfectText : copy.lesson.retryText}
              </p>
            </section>
          ) : null}

          <footer className="flex flex-wrap items-center justify-end gap-3 pt-2">
            {isLast ? (
              <>
                <Link
                  href={`/lecciones/${lesson.slug}`}
                  className={buttonVariants({ variant: "subtle", size: "lg" })}
                >
                  {copy.lesson.reviewTheory}
                </Link>
                <Button size="lg" onClick={finish} disabled={!answered}>
                  {copy.lesson.finish}
                </Button>
              </>
            ) : (
              <Button size="lg" onClick={next} disabled={!answered}>
                {copy.lesson.next}
              </Button>
            )}
          </footer>
        </div>
      </main>
    </div>
  );
}
