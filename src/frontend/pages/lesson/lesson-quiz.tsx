"use client";

import { ArrowRight, Check, Play, RotateCcw, Square } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { SpeakButton } from "@/frontend/components/a11y/speak-button";
import { highlightPython } from "@/frontend/components/ui/code-block";
import {
  type PythonResult,
  runPython,
} from "@/frontend/services/python-runner";
import { reviewCode } from "@/frontend/services/yoro";
import { submitEvaluation } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import {
  answersSchema,
  clearStudy,
  readStudy,
  writeStudy,
} from "@/frontend/shared/stores/study-storage";
import {
  lessonCodeOutput,
  optionFeedback,
} from "@/shared/content/lesson-feedback";
import { yoroCopy } from "@/shared/content/yoro-copy";
import type {
  Confidence,
  Evaluation,
  Question,
} from "@/shared/domain/learning";
import { Ariadne } from "./ariadne";
import styles from "./lesson-reader.module.css";
import { TestGuard } from "./test-guard";
import { Yoro } from "./yoro";

type Answer = { value: string; confidence: Confidence };
const quizDraftSchema = z.object({
  signature: z.string(),
  answers: answersSchema,
});
const cardDraftSchema = z.object({
  value: z.string(),
  confidence: z.enum(["sure", "somewhat", "guessing"]).optional(),
  correct: z.boolean().optional(),
  aiFeedback: z.string().optional(),
  execution: z
    .object({
      source: z.string(),
      stdout: z.string(),
      stderr: z.string(),
      expected: z.string(),
      failed: z.boolean(),
      meetsTask: z.boolean().optional(),
    })
    .optional(),
  runtimeError: z.string().optional(),
});
const levels: Confidence[] = ["guessing", "somewhat", "sure"];
const action =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";
const normalize = (value: string) => value.trim().replace(/\r\n/g, "\n");

export function LessonQuiz({
  questions,
  unit,
  lessonId,
  mode = "lesson",
  onDone,
}: {
  questions: Question[];
  unit: number;
  lessonId?: string;
  mode?: Evaluation["mode"];
  onDone: (result: Evaluation) => void;
}) {
  const t = useTranslations("learning");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);
  const draftKey = `quiz.${mode}.${unit}.${lessonId ?? "unit"}`;
  const signature = JSON.stringify(questions);
  useEffect(() => {
    const draft = readStudy(draftKey, quizDraftSchema);
    if (
      draft?.signature === signature &&
      draft.answers.length < questions.length
    )
      setAnswers(draft.answers);
    else {
      clearStudy(draftKey);
      writeStudy(draftKey, { signature, answers: [] });
    }
    setReady(true);
  }, [draftKey, signature, questions.length]);
  const q = questions[answers.length];
  if (!q || !ready) return null;
  function next(answer: Answer) {
    const all = [...answers, answer];
    if (all.length === questions.length) {
      const result = submitEvaluation(questions, all, unit, mode, lessonId);
      if (result) {
        clearStudy(draftKey);
        if (mode !== "lesson") clearStudy("diagnostic");
        onDone(result);
      } else setError(true);
    } else {
      setError(!writeStudy(draftKey, { signature, answers: all }));
      clearStudy(`${draftKey}.card.${q?.id}`);
      setAnswers(all);
    }
  }
  return (
    <>
      <TestGuard
        onAbandon={() => {
          clearStudy(draftKey);
          if (mode !== "lesson") clearStudy("diagnostic");
        }}
      />
      <QuestionCard
        key={q.id}
        draftKey={`${draftKey}.card.${q.id}`}
        q={q}
        mode={mode}
        position={answers.length}
        total={questions.length}
        onNext={next}
        error={error ? t("storageError") : undefined}
      />
    </>
  );
}

function Feedback({
  correct,
  text,
  label,
  onNext,
  guide,
}: {
  correct: boolean;
  guide: "Yoro" | "Ariadne";
  text: string;
  label: string;
  onNext: () => void;
}) {
  const t = useTranslations("lessonQuiz");
  const Character = guide === "Ariadne" ? Ariadne : Yoro;
  const card = useRef<HTMLElement>(null);
  useEffect(() => {
    card.current?.focus();
  }, []);
  const long = !correct && text.length > 32;
  return (
    <section
      ref={card}
      tabIndex={-1}
      aria-label={t("feedbackLabel", { name: guide })}
      className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-ink-800 bg-ink-950 p-4 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-4 sm:p-5"
    >
      <Character className="col-start-1 row-start-1 size-10 sm:size-12" />
      <output
        className={`min-w-0 space-y-2 ${long ? "col-span-3 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1" : "col-start-2 row-start-1"}`}
      >
        <span className="sr-only">{guide}</span>
        <span
          className={`block text-sm font-semibold ${correct ? "text-green-300" : "text-gold-300"}`}
        >
          {t(correct ? "correct" : "review")}
        </span>
        {text && (
          <span className="block whitespace-pre-wrap text-sm leading-7 text-txt-secondary">
            {text}
          </span>
        )}
      </output>
      <button
        type="button"
        onClick={onNext}
        className="col-start-3 row-start-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-3 text-sm font-semibold text-on-accent transition-colors hover:bg-gold-400 sm:px-4"
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </button>
    </section>
  );
}

function QuestionCard({
  draftKey,
  q,
  mode,
  position,
  total,
  onNext,
  error,
}: {
  draftKey: string;
  q: Question;
  mode: Evaluation["mode"];
  position: number;
  total: number;
  onNext: (answer: Answer) => void;
  error?: string;
}) {
  const t = useTranslations("lessonQuiz");
  const learning = useTranslations("learning");
  const { locale, plainLanguage } = usePreferences();
  const id = useId();
  // Unit 1 corrections run in the sandbox; from Unit 2 the bank's C items are
  // fill-the-blank fragments (imports, classes, files…) graded symbolically,
  // so no code outside the closed AST policy is ever executed or sent for review.
  const codeExercise =
    q.kind === "C" && !q.options && mode === "lesson" && q.unit === 1;
  const outputExercise = q.kind === "R" && !q.options;
  const [value, setValue] = useState(codeExercise ? (q.code ?? "") : "");
  const [confidence, setConfidence] = useState<Confidence>();
  const [correct, setCorrect] = useState<boolean>();
  const [execution, setExecution] = useState<
    PythonResult & { source: string }
  >();
  const [runtimeError, setRuntimeError] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string>();
  const [running, setRunning] = useState(false);
  const [draftReady, setDraftReady] = useState(false);
  const [draftSaved, setDraftSaved] = useState(true);
  useEffect(() => {
    const draft = readStudy(draftKey, cardDraftSchema);
    if (draft) {
      setValue(draft.value);
      setConfidence(draft.confidence);
      setCorrect(draft.correct);
      setAiFeedback(draft.aiFeedback);
      setExecution(draft.execution);
      setRuntimeError(draft.runtimeError ?? "");
    }
    setDraftReady(true);
  }, [draftKey]);
  useEffect(() => {
    if (draftReady)
      setDraftSaved(
        writeStudy(draftKey, {
          value,
          confidence,
          correct,
          aiFeedback,
          execution,
          runtimeError,
        }),
      );
  }, [
    draftKey,
    draftReady,
    value,
    confidence,
    correct,
    aiFeedback,
    execution,
    runtimeError,
  ]);
  const controller = useRef<AbortController | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(true);
  const verified = correct !== undefined;
  const hasAnswer =
    verified || (codeExercise ? execution?.source === value : !!value.trim());
  const needsConfidence = hasAnswer && !confidence && !verified && !running;
  const expectedOutput =
    lessonCodeOutput[q.id] ?? execution?.expected.trimEnd();
  // The bank lists the correct option first most of the time; shuffle the
  // display order per question (stable for a given id) so position tells nothing.
  const options = useMemo(() => {
    const pairs = (q.options ?? []).map((option, index) => ({
      option,
      en: (q as Question & { optionsEn?: string[] }).optionsEn?.[index],
    }));
    let seed = 0;
    for (const ch of q.id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    for (let i = pairs.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [pairs[i], pairs[j]] = [
        pairs[j] as (typeof pairs)[number],
        pairs[i] as (typeof pairs)[number],
      ];
    }
    return pairs;
  }, [q.id, q.options, q]);
  function changeValue(next: string) {
    setValue(next);
    setConfidence(undefined);
    setRuntimeError("");
  }

  useEffect(() => {
    mounted.current = true;
    if (draftReady) heading.current?.focus();
    return () => {
      mounted.current = false;
      controller.current?.abort();
    };
  }, [draftReady]);
  const feedback =
    aiFeedback ??
    (correct === false
      ? (optionFeedback[q.id]?.[value]?.[locale] ?? q.explanation[locale])
      : "");
  async function verify() {
    if (!hasAnswer || !confidence || running || reviewing) return;
    if (!codeExercise && !outputExercise) {
      setCorrect(normalize(value) === normalize(q.answer));
      return;
    }
    const outputMatches =
      !!execution &&
      !execution.failed &&
      !execution.stderr &&
      normalize(execution.stdout) === normalize(execution.expected);
    // AI judges intent; actual execution must still succeed. On outages use the
    // conservative AST task check, never output equivalence alone.
    const fallback = outputExercise
      ? normalize(value) === normalize(q.answer)
      : outputMatches && execution?.meetsTask === true;
    const pending = new AbortController();
    controller.current = pending;
    setReviewing(true);
    const timer = setTimeout(() => pending.abort(), 35000);
    try {
      const verdict = await reviewCode(
        {
          lessonId: q.lessonId,
          questionId: q.id,
          code: value,
          guide: mode === "lesson" ? "Yoro" : "Ariadne",
          locale,
          plainLanguage: !!plainLanguage,
        },
        pending.signal,
      );
      if (mounted.current) {
        setCorrect(
          verdict.correct === null
            ? fallback
            : (outputExercise || outputMatches) && verdict.correct,
        );
        setAiFeedback(
          (verdict.correct === null ||
          (!outputExercise && !outputMatches && verdict.correct)
            ? q.explanation[locale]
            : verdict.feedback) +
            (verdict.status === "limit" ? ` ${yoroCopy[locale].limit}` : ""),
        );
      }
    } catch {
      if (mounted.current) {
        setCorrect(fallback);
        setAiFeedback(q.explanation[locale]);
      }
    } finally {
      clearTimeout(timer);
      if (controller.current === pending) {
        controller.current = null;
        if (mounted.current) setReviewing(false);
      }
    }
  }
  async function execute() {
    const pending = new AbortController();
    controller.current = pending;
    setRunning(true);
    setRuntimeError("");
    setExecution(undefined);
    try {
      const result = await runPython(
        value,
        (q.code ?? "").replaceAll("___", q.answer),
        pending.signal,
      );
      if (pending.signal.aborted) return;
      setExecution({ ...result, source: value });
      setConfidence(undefined);
    } catch (error) {
      if (!pending.signal.aborted) {
        const message = error instanceof Error ? error.message : "unavailable";
        setRuntimeError(
          t(
            message === "executionTimeout"
              ? "executionTimeout"
              : message === "loadTimeout"
                ? "loadTimeout"
                : message === "restricted"
                  ? "restricted"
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
    // Persist the reviewed verdict using the canonical answer so grading agrees
    // with the feedback, including output accepted with formatting differences.
    onNext({
      value: codeExercise || outputExercise ? (correct ? q.answer : "") : value,
      confidence,
    });
  }
  if (!draftReady) return null;
  return (
    <section className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-ink-800 bg-bg-secondary text-txt-primary">
      {!draftSaved && !error && (
        <p role="alert" className="p-4 text-orange-300">
          {learning("storageError")}
        </p>
      )}
      <header className="space-y-4 border-b border-ink-800 px-6 py-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-txt-tertiary">
          <span>{t(q.kind)}</span>
          <span>{t("questionCount", { current: position + 1, total })}</span>
          <SpeakButton
            text={`${q.prompt[locale]} ${q.code ?? ""}`}
            className="text-txt-secondary"
          />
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
        {codeExercise && (
          <p className="text-sm leading-6 text-txt-tertiary">
            {t("replaceHint")}
          </p>
        )}
        {q.code && (
          <div
            className={`overflow-hidden rounded-xl border border-ink-800 bg-ink-950 ${codeExercise && value === q.code && !verified ? styles.attention : ""}`}
          >
            <div className="flex items-center justify-between gap-3 border-b border-ink-800 px-4 py-2">
              <span className="font-mono text-xs text-txt-tertiary">
                main.py
              </span>
              {codeExercise && (
                <button
                  type="button"
                  disabled={running || reviewing || verified}
                  onClick={() => {
                    changeValue(q.code ?? "");
                    setExecution(undefined);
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
                    length: (codeExercise ? value : q.code).split("\n").length,
                  },
                  (_, index) => index + 1,
                ).join("\n")}
              </div>
              {codeExercise ? (
                <textarea
                  aria-label={t("editor")}
                  spellCheck={false}
                  wrap="off"
                  disabled={running || reviewing || verified}
                  value={value}
                  onChange={(event) => changeValue(event.target.value)}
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
          <fieldset disabled={verified || reviewing} className="space-y-3">
            <legend className="sr-only">{learning("answer")}</legend>
            {options.map(({ option, en }, index) => (
              <label
                key={option}
                className={`flex min-h-16 cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors focus-within:outline-2 focus-within:outline-accent ${value === option ? "border-accent/70 bg-accent/10" : "border-ink-800 bg-ink-950 hover:border-ink-600"}`}
              >
                <input
                  type="radio"
                  name={id}
                  value={option}
                  checked={value === option}
                  onChange={() => changeValue(option)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg border font-mono text-sm ${value === option ? "border-accent bg-accent text-on-accent" : "border-ink-700 text-txt-tertiary"}`}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-sm leading-6">
                  {locale === "en" ? (en ?? option) : option}
                </span>
              </label>
            ))}
          </fieldset>
        ) : !codeExercise ? (
          <div
            className={`overflow-hidden rounded-xl border border-ink-800 bg-ink-950 ${!value.trim() && !verified ? styles.attention : ""}`}
          >
            <div className="border-b border-ink-800 px-4 py-3 text-xs text-txt-tertiary">
              {t(q.kind === "C" ? "fillBlank" : "terminal")}
            </div>
            <div className="space-y-3 p-4 font-mono text-sm">
              <p>
                {q.kind === "C" ? (
                  t("blankPrompt")
                ) : (
                  <>
                    <span className="text-green-300">Ariadne$</span> python
                    main.py
                  </>
                )}
              </p>
              <textarea
                aria-label={learning("answer")}
                placeholder={t(
                  q.kind === "C" ? "blankPlaceholder" : "outputPlaceholder",
                )}
                spellCheck={false}
                disabled={verified || reviewing}
                rows={3}
                maxLength={10000}
                value={value}
                onChange={(event) => changeValue(event.target.value)}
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
                    disabled={
                      reviewing || verified || !value.trim() || value === q.code
                    }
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
            {expectedOutput !== undefined && (
              <div className="space-y-2 text-sm text-txt-secondary">
                <p>{t("expectedOutput")}</p>
                <pre className="whitespace-pre-wrap rounded-xl border border-ink-800 bg-ink-950 px-4 py-3 font-mono text-txt-primary">
                  <code>{expectedOutput}</code>
                </pre>
              </div>
            )}
            {execution && execution.source !== value && (
              <p className="text-xs text-txt-tertiary">{t("runAgain")}</p>
            )}
          </>
        )}
        <div
          className={`space-y-3 rounded-xl p-3 ${needsConfidence ? styles.attention : ""}`}
        >
          <label
            htmlFor={`${id}-confidence`}
            className="text-sm text-txt-secondary"
          >
            {learning("confidence")}
          </label>
          <p className="text-sm leading-6 text-txt-tertiary">
            {t("confidenceHint")}
          </p>
          <input
            id={`${id}-confidence`}
            type="range"
            min={0}
            max={2}
            step={1}
            value={Math.max(0, levels.indexOf(confidence ?? "somewhat"))}
            disabled={running || reviewing || verified || !hasAnswer}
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
          {!confidence && (
            <p className="text-xs text-txt-tertiary" aria-live="polite">
              {t("chooseConfidence")}
            </p>
          )}
        </div>
      </div>
      <footer className="space-y-4 border-t border-ink-800 px-4 py-5 sm:px-8">
        {verified ? (
          <Feedback
            correct={correct}
            guide={mode === "lesson" ? "Yoro" : "Ariadne"}
            text={feedback}
            onNext={next}
            label={position + 1 === total ? learning("finish") : t("continue")}
          />
        ) : (
          <button
            type="button"
            disabled={!hasAnswer || !confidence || running || reviewing}
            onClick={verify}
            className={`${action} border border-ink-700 text-txt-primary hover:border-accent/60`}
          >
            <Check aria-hidden="true" className="size-4" />
            {reviewing
              ? t("reviewingBy", {
                  name: mode === "lesson" ? "Yoro" : "Ariadne",
                })
              : t("verify")}
          </button>
        )}
        {verified && outputExercise && (
          <div className="space-y-2 text-sm text-txt-secondary">
            <p>{t("expectedOutput")}</p>
            <pre className="overflow-x-auto whitespace-pre rounded-xl border border-ink-800 bg-ink-950 p-4 font-mono text-sm">
              <code>{q.answer}</code>
            </pre>
          </div>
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
