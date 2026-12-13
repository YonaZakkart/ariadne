"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { FocusBar } from "@/components/layout/focus-bar";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import {
  CONFIDENCE_LABELS,
  type Confidence,
  type DiagnosticAnswer,
  diagnosticQuestions,
} from "@/content/diagnostic";
import { saveDiagnosticAnswers } from "@/lib/diagnostic-storage";
import { cn } from "@/lib/utils";

const CONFIDENCE_ORDER: Confidence[] = ["guessing", "somewhat", "sure"];

export function DiagnosticQuiz() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>([]);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<Confidence>("somewhat");

  const question = diagnosticQuestions[index];
  if (!question) return null;
  const currentQuestion = question;

  const progress = Math.round(((index + 1) / diagnosticQuestions.length) * 100);
  const isLast = index === diagnosticQuestions.length - 1;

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FocusBar
        label={`Ítem ${index + 1} de ${diagnosticQuestions.length}`}
        progress={progress}
        right={
          <span className="hidden font-mono text-mono-sm text-on-surface-variant sm:inline">
            Diagnóstico técnico
          </span>
        }
      />

      <main className="flex flex-1 flex-col items-center px-5 py-10 sm:px-8">
        <div className="flex w-full max-w-[760px] flex-col gap-6">
          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded-sm border border-outline bg-surface-elevated px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant">
                {question.module}
              </span>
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
            aria-label="Opciones de respuesta"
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
                      ? "border-primary bg-surface-card shadow-[0_0_24px_rgba(245,158,11,0.08)]"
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
                          ? "border-primary/35 bg-primary/10 text-primary"
                          : "border-outline bg-surface-elevated text-on-surface-variant",
                      )}
                    >
                      {selected ? `${option.id} · Seleccionada` : option.id}
                    </span>
                  </button>

                  {selected ? (
                    <div className="flex flex-col gap-4 bg-primary/10 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-title text-title-md text-on-surface">
                          ¿Qué tan seguro estás de tu respuesta?
                        </h2>
                        <span className="font-mono text-mono-sm text-on-primary-container">
                          Calibración diagnóstica
                        </span>
                      </div>

                      <fieldset className="flex flex-wrap items-center gap-2.5">
                        <legend className="sr-only">Nivel de certeza</legend>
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
                              {CONFIDENCE_LABELS[level]}
                            </label>
                          );
                        })}
                      </fieldset>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-primary/20 pt-2">
                        <p className="font-body text-body-sm text-on-surface-variant">
                          Tu nivel de certeza ajusta las recomendaciones de
                          repaso
                        </p>
                        <Button onClick={confirm}>
                          {isLast
                            ? "Confirmar y ver informe"
                            : "Confirmar y seguir"}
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
              No verás si acertaste hasta el final para mantener la precisión
              del diagnóstico.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
