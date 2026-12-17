"use client";

import { ArrowRight, Check, Play, RotateCcw, Square } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { highlightPython } from "@/frontend/components/ui/code-block";
import {
  type PythonResult,
  runPython,
} from "@/frontend/services/python-runner";
import { submitEvaluation } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { optionFeedback } from "@/shared/content/lesson-feedback";
import type {
  Confidence,
  Evaluation,
  Question,
} from "@/shared/domain/learning";
import styles from "./lesson-reader.module.css";
import { Yoro } from "./yoro";

type Answer = { value: string; confidence: Confidence };
const levels: Confidence[] = ["guessing", "somewhat", "sure"];
const action =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";
const normalize = (value: string) => value.trim().replace(/\r\n/g, "\n");

export function LessonQuiz({
  questions,
  unit,
  lessonId,
  onDone,
}: {
  questions: Question[];
  unit: number;
  lessonId: string;
  onDone: (result: Evaluation) => void;
}) {
  const t = useTranslations("learning");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [error, setError] = useState(false);
  const q = questions[answers.length];
  if (!q) return null;
  function next(answer: Answer) {
    const all = [...answers, answer];
    if (all.length === questions.length) {
      const result = submitEvaluation(questions, all, unit, "lesson", lessonId);
      if (result) onDone(result);
      else setError(true);
    } else {
      setAnswers(all);
      setError(false);
    }
  }
  return (
    <QuestionCard
      key={q.id}
      q={q}
      position={answers.length}
      total={questions.length}
      onNext={next}
      error={error ? t("storageError") : undefined}
    />
  );
}

function Feedback({ correct, text }: { correct: boolean; text: string }) {
  const t = useTranslations("lessonQuiz");
  return (
    <output className="flex items-start gap-4 rounded-2xl border border-ink-800 bg-ink-950 p-5">
      <Yoro className="size-12" />
      <span className="block min-w-0 space-y-2">
        <span className="block text-xs font-semibold text-txt-tertiary">
          Yoro
        </span>
        <span
          className={`block font-semibold ${correct ? "text-green-300" : "text-gold-300"}`}
        >
          {t(correct ? "correct" : "review")}
        </span>
        {!correct && (
          <span className="block text-sm leading-7 text-txt-secondary">
            {text}
          </span>
        )}
      </span>
    </output>
  );
}

function QuestionCard({
  q,
  position,
  total,
  onNext,
  error,
}: {
  q: Question;
  position: number;
  total: number;
  onNext: (answer: Answer) => void;
  error?: string;
}) {
  const t = useTranslations("lessonQuiz");
  const learning = useTranslations("learning");
  const { locale } = usePreferences();
  const id = useId();
  const [value, setValue] = useState(q.kind === "C" ? (q.code ?? "") : "");
  const [confidence, setConfidence] = useState<Confidence>();
  const [correct, setCorrect] = useState<boolean>();
  const [execution, setExecution] = useState<PythonResult>();
  const [runtimeError, setRuntimeError] = useState("");
  const [running, setRunning] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const verified = correct !== undefined;
  useEffect(() => {
    heading.current?.focus();
    return () => controller.current?.abort();
  }, []);
  const feedback =
    correct === false
      ? (optionFeedback[q.id]?.[value]?.[locale] ?? q.explanation[locale])
      : "";
  function verify() {
    setCorrect(normalize(value) === normalize(q.answer));
  }
  async function execute() {
    const pending = new AbortController();
    controller.current = pending;
    setRunning(true);
    setRuntimeError("");
    try {
      const result = await runPython(
        value,
        (q.code ?? "").replaceAll("___", q.answer),
        pending.signal,
      );
      if (pending.signal.aborted) return;
      setExecution(result);
      setCorrect(
        !result.failed &&
          !result.stderr &&
          normalize(result.stdout) === normalize(result.expected),
      );
    } catch (error) {
      if (!pending.signal.aborted) {
        const message = error instanceof Error ? error.message : "unavailable";
        setRuntimeError(
          t(
            message === "executionTimeout"
              ? "executionTimeout"
              : message === "loadTimeout"
                ? "loadTimeout"
                : "unavailable",
          ),
        );
      }
    } finally {
      if (!pending.signal.aborted) setRunning(false);
    }
  }
  function stop() {
    controller.current?.abort();
    setRunning(false);
    setRuntimeError(t("cancelled"));
  }
  function next() {
    if (!confidence || correct === undefined) return;
    // The existing store grades symbolic answers; execution verifies full source here.
    onNext({
      value: q.kind === "C" ? (correct ? q.answer : "") : value,
      confidence,
    });
  }
  return (
    <section className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-ink-800 bg-bg-secondary text-txt-primary">
      <header className="space-y-4 border-b border-ink-800 px-6 py-6 sm:px-8">
        <div className="flex flex-wrap justify-between gap-2 text-sm text-txt-tertiary">
          <span>{t(q.kind)}</span>
          <span>{t("questionCount", { current: position + 1, total })}</span>
        </div>
        <progress
          className="sr-only"
          value={position}
          max={total}
          aria-label={t("progress")}
        />
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: total }, (_, index) => (
            <span
              key={`${q.id}-${index}`}
              className={`h-2 min-w-0 flex-1 rounded-full ${index < position ? "bg-accent" : index === position ? "border-2 border-accent" : "bg-ink-800"}`}
            />
          ))}
        </div>
      </header>
      <div className="space-y-6 px-6 py-7 sm:px-8">
        <h2
          ref={heading}
          tabIndex={-1}
          className="border-l-4 border-accent pl-4 text-xl font-medium leading-8"
        >
          {q.prompt[locale]}
        </h2>
        {q.kind === "C" && (
          <p className="text-sm leading-6 text-txt-tertiary">
            {t("replaceHint")}
          </p>
        )}
        {q.code && (
          <div className="overflow-hidden rounded-xl border border-ink-800 bg-ink-950">
            <div className="flex items-center justify-between gap-3 border-b border-ink-800 px-4 py-2">
              <span className="font-mono text-xs text-txt-tertiary">
                main.py
              </span>
              {q.kind === "C" && (
                <button
                  type="button"
                  disabled={running || verified}
                  onClick={() => {
                    setValue(q.code ?? "");
                    setRuntimeError("");
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-xs text-txt-secondary hover:bg-ink-800 disabled:opacity-40"
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  {t("reset")}
                </button>
              )}
            </div>
            <div className="flex gap-4 px-4 py-4 font-mono text-sm leading-7">
              <div
                aria-hidden="true"
                className="select-none whitespace-pre text-right text-txt-tertiary"
              >
                {Array.from(
                  {
                    length: (q.kind === "C" ? value : q.code).split("\n")
                      .length,
                  },
                  (_, index) => index + 1,
                ).join("\n")}
              </div>
              {q.kind === "C" ? (
                <textarea
                  aria-label={t("editor")}
                  spellCheck={false}
                  wrap="off"
                  disabled={running || verified}
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  rows={Math.min(16, Math.max(4, value.split("\n").length))}
                  maxLength={10000}
                  className="min-w-0 flex-1 resize-y bg-transparent font-mono text-sm leading-7 text-txt-primary"
                />
              ) : (
                <pre
                  className={`${styles.code} min-w-0 overflow-x-auto font-mono text-sm leading-7`}
                >
                  <code>{highlightPython(q.code)}</code>
                </pre>
              )}
            </div>
          </div>
        )}
        {q.options ? (
          <fieldset disabled={verified} className="space-y-3">
            <legend className="sr-only">{learning("answer")}</legend>
            {q.options.map((option, index) => (
              <label
                key={option}
                className={`flex min-h-16 cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors focus-within:outline-2 focus-within:outline-accent ${value === option ? "border-accent/70 bg-accent/10" : "border-ink-800 bg-ink-950 hover:border-ink-600"}`}
              >
                <input
                  type="radio"
                  name={id}
                  value={option}
                  checked={value === option}
                  onChange={() => setValue(option)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg border font-mono text-sm ${value === option ? "border-accent bg-accent text-ink-950" : "border-ink-700 text-txt-tertiary"}`}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-sm leading-6">
                  {locale === "en"
                    ? ((q as Question & { optionsEn?: string[] }).optionsEn?.[
                        index
                      ] ?? option)
                    : option}
                </span>
              </label>
            ))}
          </fieldset>
        ) : q.kind !== "C" ? (
          <div className="overflow-hidden rounded-xl border border-ink-800 bg-ink-950">
            <div className="border-b border-ink-800 px-4 py-3 text-xs text-txt-tertiary">
              {t("terminal")}
            </div>
            <div className="space-y-3 p-4 font-mono text-sm">
              <p>
                <span className="text-green-300">Ariadne$</span> python main.py
              </p>
              <textarea
                aria-label={learning("answer")}
                placeholder={t("outputPlaceholder")}
                spellCheck={false}
                disabled={verified}
                rows={3}
                maxLength={10000}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                className="w-full resize-y bg-transparent font-mono text-sm leading-7 text-txt-primary placeholder:text-txt-tertiary"
              />
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-hidden rounded-xl border border-ink-800 bg-ink-950">
              <div className="flex items-center justify-between gap-3 border-b border-ink-800 px-4 py-2">
                <span className="text-xs text-txt-tertiary">
                  {t("terminal")}
                </span>
                {running ? (
                  <button
                    type="button"
                    onClick={stop}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-txt-secondary hover:bg-ink-800"
                  >
                    <Square aria-hidden="true" className="size-3.5" />
                    {t("stop")}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={verified || !value.trim() || !confidence}
                    onClick={execute}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-accent hover:bg-accent/10 disabled:opacity-40"
                  >
                    <Play aria-hidden="true" className="size-3.5" />
                    Run Code
                  </button>
                )}
              </div>
              <div className="space-y-3 p-4 font-mono text-sm leading-7">
                <p>
                  <span className="text-green-300">Ariadne$</span> python
                  main.py
                </p>
                <div
                  role="log"
                  aria-label={t("executionOutput")}
                  className="max-h-64 overflow-auto whitespace-pre-wrap break-words"
                >
                  {running ? (
                    t("running")
                  ) : execution ? (
                    <>
                      {execution.stdout}
                      <span className="text-rose-300">{execution.stderr}</span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
            {runtimeError && (
              <p role="alert" className="text-sm leading-6 text-gold-300">
                {runtimeError}
              </p>
            )}
            {correct === false && execution && (
              <p className="text-sm text-txt-secondary">
                {t("expectedOutput")}{" "}
                <code className="whitespace-pre-wrap rounded-lg bg-ink-950 px-2 py-1 font-mono">
                  {JSON.stringify(execution.expected.trimEnd())}
                </code>
              </p>
            )}
            {verified && <Feedback correct={correct} text={feedback} />}
          </>
        )}
        <div className="space-y-3">
          <label
            htmlFor={`${id}-confidence`}
            className="text-sm text-txt-secondary"
          >
            {learning("confidence")}
          </label>
          <input
            id={`${id}-confidence`}
            type="range"
            min={0}
            max={2}
            step={1}
            value={Math.max(0, levels.indexOf(confidence ?? "somewhat"))}
            disabled={running || verified}
            aria-valuetext={
              confidence ? learning(confidence) : t("chooseConfidence")
            }
            onChange={(event) =>
              setConfidence(levels[Number(event.target.value)])
            }
            onPointerUp={(event) =>
              setConfidence(levels[Number(event.currentTarget.value)])
            }
            onKeyUp={(event) => {
              if (
                [
                  "ArrowLeft",
                  "ArrowRight",
                  "ArrowUp",
                  "ArrowDown",
                  "Home",
                  "End",
                  "PageUp",
                  "PageDown",
                ].includes(event.key)
              )
                setConfidence(levels[Number(event.currentTarget.value)]);
            }}
            className="min-h-11 w-full cursor-pointer accent-accent disabled:opacity-60"
          />
          <div
            className="flex justify-between gap-3 text-xs text-txt-tertiary"
            aria-hidden="true"
          >
            {levels.map((level) => (
              <span key={level}>{learning(level)}</span>
            ))}
          </div>
          <p className="text-xs text-txt-tertiary" aria-live="polite">
            {confidence ? learning(confidence) : t("chooseConfidence")}
          </p>
        </div>
      </div>
      <footer className="space-y-5 border-t border-ink-800 px-6 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {q.kind !== "C" ? (
            <button
              type="button"
              disabled={!value.trim() || !confidence || verified}
              onClick={verify}
              className={`${action} border border-ink-700 text-txt-primary hover:border-accent/60`}
            >
              <Check aria-hidden="true" className="size-4" />
              {t("verify")}
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            disabled={!verified || !confidence}
            onClick={next}
            className={`${action} bg-accent text-ink-950 hover:bg-gold-400`}
          >
            {learning(position + 1 === total ? "finish" : "next")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
        {verified && q.kind !== "C" && (
          <Feedback correct={correct} text={feedback} />
        )}
        {error && (
          <p role="alert" className="text-sm text-rose-300">
            {error}
          </p>
        )}
      </footer>
    </section>
  );
}
