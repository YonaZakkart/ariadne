"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { SpeakButton } from "@/components/a11y/speak-button";
import { FocusBar } from "@/components/layout/focus-bar";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import {
  CONFIDENCE_LABELS,
  CONFIDENCE_LABELS_EN,
  type Confidence,
  type DiagnosticAnswer,
  getDiagnosticQuestions,
} from "@/content/diagnostic";
import { saveDiagnosticAnswers } from "@/lib/diagnostic-storage";
import { usePreferences } from "@/lib/preferences";
import { useUiCopy } from "@/lib/ui-copy";
import { cn, scrollToTop } from "@/lib/utils";

const CONFIDENCE_ORDER: Confidence[] = ["guessing", "somewhat", "sure"];

export function DiagnosticQuiz() {
  const router = useRouter();
  const preferences = usePreferences();
  const copy = useUiCopy();
  const questions = useMemo(
    () => getDiagnosticQuestions(preferences.locale),
    [preferences.locale],
  );
  const labels =
    preferences.locale === "en" ? CONFIDENCE_LABELS_EN : CONFIDENCE_LABELS;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>([]);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<Confidence>("somewhat");

  const question = questions[index];
  if (!question) return null;
  const currentQuestion = question;

  const progress = Math.round(((index + 1) / questions.length) * 100);
  const isLast = index === questions.length - 1;

  function selectOption(optionId: string) {
    setSelectedOptionId(optionId);
  }

  function confirm() {
    if (!selectedOptionId) return;

    const answer: DiagnosticAnswer = {
      questionId: currentQuestion.id,
      optionId: selectedOptionId,
      confidence,
    };
    const nextAnswers = [
      ...answers.filter((item) => item.questionId !== currentQuestion.id),
      answer,
    ];
    setAnswers(nextAnswers);

    if (isLast) {
      saveDiagnosticAnswers(nextAnswers);
      router.push("/diagnostico/informe");
      return;
    }

    setIndex(index + 1);
    setSelectedOptionId(null);
    setConfidence("somewhat");
    scrollToTop();
  }

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FocusBar
        label={`${copy.lesson.item} ${index + 1} ${copy.lesson.of} ${questions.length}`}
        progress={progress}
        right={
          <span className="hidden font-mono text-mono-sm text-on-surface-variant sm:inline">
            {copy.nav.diagnostic}
          </span>
        }
      />

      <main
        id="main"
        tabIndex={-1}
        className="flex flex-1 flex-col items-center px-5 py-10 sm:px-8"
      >
        <div className="flex w-full max-w-[760px] flex-col gap-6">
          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-sm border border-outline bg-surface-elevated px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant">
                {question.module}
              </span>
              <SpeakButton text={`${question.title}. ${question.context}`} />
            </div>
            <h1 className="text-balance font-headline text-headline-lg text-on-surface">
              {question.title}
            </h1>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              {question.context}
            </p>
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
              const selected = selectedOptionId === option.id;

              return (
                <div
                  key={option.id}
                  className={cn(
                    "overflow-hidden rounded-md border",
                    selected
                      ? "border-primary bg-surface-card"
                      : "border-outline bg-surface-card",
                  )}
                >
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectOption(option.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors",
                      selected
                        ? "border-b border-primary/35 bg-surface-elevated"
                        : "hover:bg-surface-elevated",
                    )}
                  >
                    <span className="font-mono text-mono-md text-on-surface">
                      {option.text}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 rounded-sm border px-2.5 py-1 font-mono text-mono-sm",
                        selected
                          ? "border-primary/35 bg-primary-container text-on-primary-container"
                          : "border-outline bg-surface-elevated text-on-surface-variant",
                      )}
                    >
                      {selected
                        ? `${option.id} · ${copy.lesson.selected}`
                        : option.id}
                    </span>
                  </button>

                  {selected ? (
                    <div className="flex flex-col gap-4 bg-primary/10 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-title text-title-md text-on-surface">
                          {copy.lesson.confidence}
                        </h2>
                        <span className="font-mono text-mono-sm text-on-primary-container">
                          {copy.lesson.calibration}
                        </span>
                      </div>

                      <fieldset className="flex flex-wrap items-center gap-2.5">
                        <legend className="sr-only">
                          {copy.lesson.confidenceLegend}
                        </legend>
                        {CONFIDENCE_ORDER.map((level) => {
                          const active = confidence === level;
                          return (
                            <label
                              key={level}
                              className={cn(
                                "cursor-pointer rounded-full border px-4 py-2 font-label text-label-sm transition-colors",
                                active
                                  ? "border-primary bg-primary/20 text-on-primary-container"
                                  : "border-outline bg-surface-card text-on-surface-variant hover:bg-surface-elevated",
                              )}
                            >
                              <input
                                type="radio"
                                name="confidence"
                                value={level}
                                checked={active}
                                onChange={() => setConfidence(level)}
                                className="sr-only"
                              />
                              {labels[level]}
                            </label>
                          );
                        })}
                      </fieldset>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-primary/20 pt-2">
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {copy.lesson.confidenceHint}
                        </p>
                        <Button onClick={confirm}>
                          {isLast
                            ? copy.lesson.confirmReport
                            : copy.lesson.confirmContinue}
                        </Button>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </section>

          <footer className="pt-2 text-center">
            <p className="font-body text-body-sm text-on-surface-variant">
              {copy.lesson.diagnosticNote}
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
