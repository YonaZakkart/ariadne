"use client";

import { FileText } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { FocusBar } from "@/components/layout/focus-bar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { RichText } from "@/components/ui/rich-text";
import { findLessonBySlug } from "@/content/curriculum";
import type { LessonContent } from "@/content/lessons";
import { completeLesson } from "@/lib/progress-storage";
import { cn } from "@/lib/utils";

export function LessonQuiz({ lesson }: { lesson: LessonContent }) {
  const router = useRouter();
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function restart() {
    setIndex(0);
    setSelectedOptionId(null);
    setAnswers({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function finish() {
    if (lessonCode) completeLesson(lessonCode);
    router.push("/mapa");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FocusBar
        label={`Parte 2: Quiz de Comprobación · ${index + 1} de ${lesson.quiz.length}`}
        progress={progress}
        tone={isCorrect ? "success" : "primary"}
        labelTone={isCorrect ? "success" : "muted"}
        right={
          <Link
            href={`/lecciones/${lesson.slug}`}
            className={buttonVariants({ variant: "subtle", size: "sm" })}
          >
            <FileText className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Ver teoría</span>
          </Link>
        }
      />

      <main className="flex flex-1 flex-col items-center px-5 py-10 sm:px-8">
        <div className="flex w-full max-w-[760px] flex-col gap-6">
          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Badge variant="warning">{question.badge}</Badge>
              <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                Pregunta {index + 1} / {lesson.quiz.length}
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
            aria-label="Opciones evaluadas"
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
                    <span className="shrink-0 rounded-full border border-success/40 bg-surface-code/60 px-3 py-1 font-label text-label-sm text-on-success-container">
                      ✓ ¡Correcto!
                    </span>
                  ) : showIncorrect ? (
                    <span className="shrink-0 rounded-full border border-error/40 bg-surface-code/60 px-3 py-1 font-label text-label-sm text-on-error-container">
                      ✕ Incorrecto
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
              aria-label="Retroalimentación técnica"
              className="flex flex-col gap-4 rounded-lg border border-outline bg-surface-card p-6"
            >
              <div>
                <Badge
                  variant={isCorrect ? "success" : "error"}
                  className="font-mono text-mono-sm"
                >
                  {isCorrect
                    ? "Concepto verificado"
                    : `Malentendido detectado: ${question.misconception.replace(/^malentendido:\s*/, "")}`}
                </Badge>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="font-title text-title-md text-on-surface">
                  ¿Por qué ocurre esto en Python?
                </h2>
                <p className="text-pretty font-body text-body-md text-on-surface-variant">
                  <RichText text={question.explanation} />
                </p>
              </div>
            </section>
          ) : null}

          {isLast && answered ? (
            <section
              aria-label="Resumen del quiz"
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
                    ? "Quiz perfecto"
                    : `Aciertos: ${correctCount} de ${lesson.quiz.length}`}
                </Badge>
                <Button variant="subtle" size="sm" onClick={restart}>
                  Repetir quiz
                </Button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {allCorrect
                  ? "Dominas los conceptos de esta lección. Al finalizar se desbloqueará la siguiente."
                  : "Puedes repetir el quiz para consolidar los conceptos fallados. Si finalizas ahora, la lección quedará completada igualmente."}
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
                  Repasar teoría
                </Link>
                <Button size="lg" onClick={finish} disabled={!answered}>
                  Finalizar y desbloquear siguiente lección
                </Button>
              </>
            ) : (
              <Button size="lg" onClick={next} disabled={!answered}>
                Siguiente pregunta →
              </Button>
            )}
          </footer>
        </div>
      </main>
    </div>
  );
}
