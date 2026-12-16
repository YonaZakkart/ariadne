"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { SpeakButton } from "@/frontend/components/a11y/speak-button";
import { Button } from "@/frontend/components/ui/button";
import { CodeBlock } from "@/frontend/components/ui/code-block";
import { FocusBar } from "@/frontend/layout/focus-bar";
import {
  answerDiagnostic,
  type DiagnosticItem,
} from "@/frontend/services/api/client";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn, scrollToTop } from "@/frontend/shared/lib/utils";
import {
  saveDiagnosticAnswers,
  saveDiagnosticProfile,
} from "@/frontend/shared/stores/diagnostic-storage";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import {
  CONFIDENCE_LABELS,
  CONFIDENCE_LABELS_EN,
  type Confidence,
} from "@/shared/content/diagnostic";

const CONFIDENCE_ORDER: Confidence[] = ["guessing", "somewhat", "sure"];
const DIAGNOSTIC_DRAFT_KEY = "ariadne.diagnostic.draft.v1";

type StoredAnswer = {
  questionId: string;
  optionId: string;
  confidence: Confidence;
};

type Draft = { item: DiagnosticItem; answers: StoredAnswer[] };

function readDraft(): Draft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(DIAGNOSTIC_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as Draft) : null;
  } catch {
    return null;
  }
}

function saveDraft(draft: Draft) {
  try {
    window.sessionStorage.setItem(DIAGNOSTIC_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Server state remains authoritative when browser storage is unavailable.
  }
}

function clearDraft() {
  try {
    window.sessionStorage.removeItem(DIAGNOSTIC_DRAFT_KEY);
  } catch {
    return;
  }
}

export function DiagnosticQuiz() {
  const router = useRouter();
  const preferences = usePreferences();
  const copy = useUiCopy();
  const [item, setItem] = useState<DiagnosticItem | null>(null);
  const [answers, setAnswers] = useState<StoredAnswer[]>([]);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<Confidence>("somewhat");
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    const draft = readDraft();
    if (draft) {
      setItem(draft.item);
      setAnswers(draft.answers);
      setStatus("ready");
      return;
    }

    answerDiagnostic()
      .then((response) => {
        if ("done" in response) {
          saveDiagnosticProfile(response.profile);
          router.replace("/diagnostico/informe");
          return;
        }
        setItem(response.item);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-surface p-6">
        <output className="font-body text-body-md text-on-surface-variant">
          {copy.flow.pathLoading}
        </output>
      </div>
    );
  }

  if (status === "error" || !item) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-surface p-6">
        <div className="flex max-w-md flex-col gap-4 rounded-lg border border-error/40 bg-error-container p-6">
          <p
            role="alert"
            className="font-body text-body-md text-on-error-container"
          >
            {copy.flow.goalError}
          </p>
          <Button onClick={() => window.location.reload()}>
            {copy.flow.retry}
          </Button>
        </div>
      </div>
    );
  }

  const currentItem = item;

  const labels =
    preferences.locale === "en" ? CONFIDENCE_LABELS_EN : CONFIDENCE_LABELS;
  const progress = Math.min(100, Math.round(((answers.length + 1) / 5) * 100));

  async function confirm() {
    if (!selectedOptionId) return;
    const answer: StoredAnswer = {
      questionId: currentItem.id,
      optionId: selectedOptionId,
      confidence,
    };
    const nextAnswers = [
      ...answers.filter((entry) => entry.questionId !== currentItem.id),
      answer,
    ];

    setStatus("loading");
    try {
      const response = await answerDiagnostic({
        itemId: answer.questionId,
        value: answer.optionId,
        confidence: answer.confidence,
      });
      saveDiagnosticAnswers(nextAnswers);

      if ("done" in response) {
        saveDiagnosticProfile(response.profile);
        clearDraft();
        router.push("/diagnostico/informe");
        return;
      }

      setAnswers(nextAnswers);
      setItem(response.item);
      setSelectedOptionId(null);
      setConfidence("somewhat");
      saveDraft({ item: response.item, answers: nextAnswers });
      setStatus("ready");
      scrollToTop();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FocusBar
        label={`${copy.lesson.item} ${answers.length + 1} ${copy.lesson.of} 5`}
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
                {currentItem.module}
              </span>
              <SpeakButton
                text={`${currentItem.title}. ${currentItem.context}`}
              />
            </div>
            <h1 className="text-balance font-headline text-headline-lg text-on-surface">
              {currentItem.title}
            </h1>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              {currentItem.context}
            </p>
          </section>
          <CodeBlock
            filename={currentItem.code.filename}
            meta={currentItem.code.language ?? "Python 3.12"}
            source={currentItem.code.source}
          />
          <section
            aria-label={copy.lesson.optionsLabel}
            className="flex flex-col gap-3"
          >
            {currentItem.options.map((option) => {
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
                    onClick={() => setSelectedOptionId(option.id)}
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
                        {CONFIDENCE_ORDER.map((level) => (
                          <label
                            key={level}
                            className={cn(
                              "cursor-pointer rounded-full border px-4 py-2 font-label text-label-sm transition-colors",
                              confidence === level
                                ? "border-primary bg-primary/20 text-on-primary-container"
                                : "border-outline bg-surface-card text-on-surface-variant hover:bg-surface-elevated",
                            )}
                          >
                            <input
                              type="radio"
                              name="confidence"
                              value={level}
                              checked={confidence === level}
                              onChange={() => setConfidence(level)}
                              className="sr-only"
                            />
                            {labels[level]}
                          </label>
                        ))}
                      </fieldset>
                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-primary/20 pt-2">
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {copy.lesson.confidenceHint}
                        </p>
                        <Button onClick={confirm}>
                          {copy.lesson.confirmContinue}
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
