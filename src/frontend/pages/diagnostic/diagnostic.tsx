"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { z } from "zod";
import { LearningFrame } from "@/frontend/components/learning/frame";
import layout from "@/frontend/components/learning/page-layout.module.css";
import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { LearningQuiz } from "@/frontend/pages/lesson/quiz";
import { LearningResults } from "@/frontend/pages/lesson/results";
import {
  startFromZero,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import {
  clearStudy,
  readStudy,
  writeStudy,
} from "@/frontend/shared/stores/study-storage";
import { diagnosticPool } from "@/shared/content/diagnostic-exercises";
import { progression, unitTitles } from "@/shared/content/progression";
import {
  canTakeFinal,
  currentLearningUnit,
  type Evaluation,
  type Question,
  routeComplete,
  sampleQuestions,
} from "@/shared/domain/learning";

const sessionSchema = z.object({
  unit: z.number().int().min(1).max(4),
  mode: z.enum(["diagnostic", "practice", "final"]),
  ids: z.array(z.string()).min(1).max(20),
});
const difficulties = ["easy", "medium", "hard"] as const;
const questionCounts = [10, 15, 20] as const;
const difficultyColors = [
  "accent-green-500",
  "accent-accent",
  "accent-red-500",
] as const;
const descriptionColors = [
  "text-success",
  "text-accent",
  "text-danger",
] as const;

export function LearningDiagnostic() {
  const t = useTranslations("learning");
  const copy = useTranslations("diagnosticView");
  const data = useLearning();
  const router = useRouter();
  const { locale } = usePreferences();
  const [unit, setUnit] = useState(1);
  const [difficulty, setDifficulty] = useState(1);
  const [mode, setMode] = useState<Evaluation["mode"]>(
    data.baseline ? "practice" : "diagnostic",
  );
  const [questions, setQuestions] = useState<Question[]>();
  const [result, setResult] = useState<Evaluation>();
  const [showAllHistory, setShowAllHistory] = useState(false);
  const diagnosticHistory = data.history
    .filter((evaluation) => evaluation.mode !== "lesson")
    .sort((a, b) => b.date.localeCompare(a.date));
  const visibleHistory = showAllHistory
    ? diagnosticHistory
    : diagnosticHistory.slice(0, 3);
  const searchParams = useSearchParams();
  const autoStarted = useRef(false);
  const [restored, setRestored] = useState(false);
  const sessionKey = `diagnostic.${searchParams.toString()}`;
  useEffect(() => {
    const saved = readStudy(sessionKey, sessionSchema);
    if (saved) {
      const pool = saved.ids.map((id) =>
        diagnosticPool.find((q) => q.id === id),
      );
      if (
        pool.every(
          (q): q is Question => !!q && q.unit > 0 && q.unit <= saved.unit,
        ) &&
        new Set(saved.ids).size === saved.ids.length &&
        (saved.mode !== "final" || canTakeFinal(progression, data, saved.unit))
      ) {
        setUnit(saved.unit);
        setMode(saved.mode);
        setQuestions(pool);
        autoStarted.current = true;
      } else clearStudy(sessionKey);
    }
    setRestored(true);
  }, [sessionKey, data]);
  // Once the map exists the diagnostic is only a unit test — never a new map.
  const currentUnit = Math.max(
    1,
    Math.min(4, currentLearningUnit(progression, data)),
  );
  const startTest = useCallback(
    (testUnit: number, count: number, testMode: Evaluation["mode"]) => {
      setUnit(testUnit);
      setMode(testMode);
      const selected = sampleQuestions(
        testMode === "final"
          ? diagnosticPool.filter((q) => q.unit === testUnit)
          : diagnosticPool,
        testUnit,
        count,
      );
      clearStudy(`quiz.${testMode}.${testUnit}.unit`);
      writeStudy(sessionKey, {
        unit: testUnit,
        mode: testMode,
        ids: selected.map((q) => q.id),
      });
      setQuestions(selected);
      setResult(undefined);
    },
    [sessionKey],
  );
  function start() {
    const newMap =
      !data.started ||
      (searchParams.get("nuevo") === "1" && routeComplete(progression, data));
    startTest(
      unit,
      questionCounts[difficulty] ?? 15,
      newMap ? "diagnostic" : "practice",
    );
  }
  useEffect(() => {
    if (
      restored &&
      (searchParams.get("iniciar") === "1" || searchParams.has("prueba")) &&
      data.started &&
      !autoStarted.current
    ) {
      const finalUnit = Number(searchParams.get("prueba"));
      if (
        searchParams.has("prueba") &&
        !canTakeFinal(progression, data, finalUnit)
      )
        return;
      autoStarted.current = true;
      startTest(
        searchParams.has("prueba") ? finalUnit : currentUnit,
        20,
        searchParams.has("prueba") ? "final" : "practice",
      );
    }
  }, [searchParams, data, currentUnit, startTest, restored]);
  const inTest = !!questions || !!result;
  const finalBlocked =
    searchParams.has("prueba") &&
    !canTakeFinal(progression, data, Number(searchParams.get("prueba")));
  return (
    <div
      className={`${layout.screen} ${layout.diagnostic} ${inTest ? layout.test : ""}`}
    >
      <LearningFrame>
        {inTest ? (
          <>
            <header className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  data-abandon-test={questions ? "true" : undefined}
                  onClick={() => {
                    clearStudy("diagnostic");
                    setQuestions(undefined);
                    setResult(undefined);
                  }}
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-txt-tertiary transition-colors hover:text-txt-primary"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  {copy("back")}
                </button>
                <div className="lg:hidden">
                  <AccessibilityMenu variant="compact" />
                </div>
              </div>
              <h1 className="font-mono text-xs uppercase tracking-widest text-accent">
                {unitTitles[locale][(result?.unit ?? unit) - 1]}
              </h1>
              {(result?.mode ?? mode) === "final" && (
                <p className="text-lg font-semibold text-accent">
                  {locale === "es"
                    ? "Prueba Final · 20 preguntas · Mínimo 70%"
                    : "Final Test · 20 questions · Pass with 70%"}
                </p>
              )}
            </header>
            {questions ? (
              <LearningQuiz
                key={questions.map((q) => q.id).join(",")}
                questions={questions}
                unit={unit}
                mode={mode}
                onDone={(evaluation) => {
                  setResult(evaluation);
                  setQuestions(undefined);
                }}
              />
            ) : (
              result && <LearningResults result={result} />
            )}
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3">
              <Link
                href="/home"
                className="inline-flex min-h-11 items-center gap-2 text-sm text-txt-tertiary"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                {locale === "es" ? "Volver a inicio" : "Back home"}
              </Link>
              <AccessibilityMenu variant="compact" />
            </div>
            {finalBlocked && (
              <p
                role="alert"
                className="rounded-xl border border-orange-400/50 p-4 text-sm text-orange-400"
              >
                {locale === "es"
                  ? "Completa las Lecciones sugeridas antes de avanzar y aprueba las pruebas finales anteriores."
                  : "Complete suggested lessons and pass previous final tests before advancing."}
              </p>
            )}
            <h1 className="font-display text-5xl text-txt-primary">
              {t("diagnostic")}
            </h1>
            <section className="space-y-5 rounded-2xl bg-ink-900 p-6">
              <div className="space-y-2">
                <label
                  htmlFor="diagnostic-unit"
                  className="block text-sm font-semibold text-txt-primary"
                >
                  {copy("unit")}
                </label>
                <select
                  id="diagnostic-unit"
                  value={unit}
                  onChange={(event) => setUnit(Number(event.target.value))}
                  className="min-h-12 w-full rounded-xl border border-ink-950 bg-ink-950 px-3 text-sm text-txt-secondary"
                >
                  {unitTitles[locale].map((title, index) => (
                    <option key={title} value={index + 1}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="diagnostic-difficulty"
                  className="block text-sm font-semibold text-txt-primary"
                >
                  {copy("difficulty")}
                </label>
                <div className="px-4 sm:px-6">
                  <div className="mx-auto max-w-md">
                    <input
                      id="diagnostic-difficulty"
                      type="range"
                      min={0}
                      max={2}
                      step={1}
                      value={difficulty}
                      aria-valuetext={copy(
                        difficulties[difficulty] ?? "medium",
                      )}
                      onChange={(event) =>
                        setDifficulty(Number(event.target.value))
                      }
                      className={`min-h-11 w-full cursor-pointer ${difficultyColors[difficulty]}`}
                    />
                    <div
                      className="flex justify-between gap-3 text-xs text-txt-tertiary"
                      aria-hidden="true"
                    >
                      {difficulties.map((level, index) => (
                        <span
                          key={level}
                          className={
                            index === difficulty
                              ? `${descriptionColors[index]} font-semibold`
                              : undefined
                          }
                        >
                          {copy(level)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <ul
                  className={`list-inside list-disc text-xs leading-5 ${descriptionColors[difficulty]}`}
                  aria-live="polite"
                >
                  <li>
                    {copy(`${difficulties[difficulty] ?? "medium"}Description`)}
                  </li>
                  <li>
                    {copy("questionCount", {
                      count: questionCounts[difficulty] ?? 15,
                    })}
                  </li>
                </ul>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={start}
                    className="inline-flex min-h-11 items-center justify-center gap-3 rounded-2xl bg-green-500 px-5 text-sm font-semibold text-on-success transition-colors hover:bg-green-400"
                  >
                    {copy("start")}
                    <ArrowRight aria-hidden="true" className="size-5" />
                  </button>
                  {!data.started && (
                    <button
                      type="button"
                      onClick={() => {
                        if (startFromZero()) router.push("/mapa");
                      }}
                      className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-txt-tertiary/40 px-5 text-sm font-semibold text-txt-primary transition-colors hover:bg-ink-800"
                    >
                      {copy("startZero")}
                    </button>
                  )}
                </div>
              </div>
            </section>
            <section className="space-y-4">
              <h2 className="mb-8 font-display text-4xl text-txt-primary">
                {copy("history")}
              </h2>
              {visibleHistory.map((evaluation, index) => (
                <article
                  key={evaluation.id}
                  className={`flex flex-wrap items-end justify-between gap-x-4 gap-y-2 rounded-2xl p-4 ${index === 0 ? "border-2 border-blue-300 bg-ink-900 text-blue-300" : "bg-ink-900 text-txt-primary"}`}
                >
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-semibold">
                      {index === 0
                        ? copy("latest")
                        : unitTitles[locale][evaluation.unit - 1]}
                    </h3>
                    <time
                      dateTime={evaluation.date}
                      className="block text-sm font-semibold text-txt-tertiary"
                    >
                      {new Date(evaluation.date).toLocaleString(locale, {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </time>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResult(evaluation)}
                    aria-label={copy("viewResultFor", {
                      unit:
                        unitTitles[locale][evaluation.unit - 1] ??
                        t("diagnostic"),
                      date: new Date(evaluation.date).toLocaleString(locale),
                    })}
                    className="inline-flex min-h-11 shrink-0 items-end gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
                  >
                    {copy("viewResult")}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </article>
              ))}
              {diagnosticHistory.length > 3 && (
                <button
                  type="button"
                  aria-expanded={showAllHistory}
                  onClick={() => setShowAllHistory((current) => !current)}
                  className="min-h-11 text-sm font-semibold text-blue-300 hover:text-blue-200"
                >
                  {copy(showAllHistory ? "less" : "more")}
                </button>
              )}
              {!diagnosticHistory.length && (
                <p className="rounded-2xl bg-ink-900 p-5 text-sm text-txt-tertiary">
                  {copy("empty")}
                </p>
              )}
            </section>
          </>
        )}
      </LearningFrame>
    </div>
  );
}
