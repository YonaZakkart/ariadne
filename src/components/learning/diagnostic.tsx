"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { learningBank } from "@/content/learning-bank";
import { unitTitles } from "@/content/progression";
import {
  type Evaluation,
  type Question,
  sampleQuestions,
} from "@/domain/learning";
import { startFromZero, useLearning } from "@/lib/learning-store";
import { usePreferences } from "@/lib/preferences";
import { field, LearningFrame, panel } from "./frame";
import { LearningQuiz } from "./quiz";
export function LearningDiagnostic() {
  const t = useTranslations("learning"),
    data = useLearning(),
    { locale } = usePreferences();
  const [unit, setUnit] = useState(1),
    [count, setCount] = useState(20),
    [mode, setMode] = useState<"diagnostic" | "practice">(
      data.baseline ? "practice" : "diagnostic",
    ),
    [questions, setQuestions] = useState<Question[]>(),
    [result, setResult] = useState<Evaluation>(),
    [history, setHistory] = useState(false);
  const shown = result ?? data.baseline;
  function start(newMap = false) {
    if (newMap && data.started && !window.confirm(t("warning"))) return;
    setMode(newMap || !data.started ? "diagnostic" : "practice");
    setQuestions(sampleQuestions(learningBank, unit, count));
    setResult(undefined);
  }
  return (
    <LearningFrame>
      {!data.name ? (
        <Link href="/">{t("name")}</Link>
      ) : questions ? (
        <LearningQuiz
          questions={questions}
          unit={unit}
          mode={mode}
          onDone={(e) => {
            setResult(e);
            setQuestions(undefined);
          }}
        />
      ) : (
        <>
          <h1 className="text-4xl">{t("diagnostic")}</h1>
          {shown && (
            <section className={`${panel} space-y-4`}>
              <h2 className="text-2xl">
                {t("results")} · {shown.score}%
              </h2>
              <p>
                {t("baseline")}: {data.baseline?.score ?? "—"}%
              </p>
              <p>
                {shown.answers.filter((a) => a.correct).length} /{" "}
                {shown.answers.length}
              </p>
              <details>
                <summary className="cursor-pointer py-3">{t("how")}</summary>
                <p>{t("rules")}</p>
              </details>
              <Link className={buttonVariants()} href="/mapa">
                {t("map")}
              </Link>
              <details>
                <summary className="cursor-pointer py-3">
                  {t("results")}
                </summary>
                {shown.answers.map((a) => (
                  <p key={a.questionId}>
                    {a.lessonId} ·{" "}
                    {t(
                      a.correct
                        ? a.confidence === "sure"
                          ? "handled"
                          : "suggested"
                        : "necessary",
                    )}{" "}
                    · {t(a.confidence)}
                  </p>
                ))}
              </details>
            </section>
          )}
          <section className={`${panel} space-y-5`}>
            <label htmlFor="unit" className="block">
              {t(data.started ? "unit" : "level")}
            </label>
            <select
              id="unit"
              className={field}
              value={unit}
              onChange={(e) => setUnit(Number(e.target.value))}
            >
              {unitTitles[locale].map((title, i) => (
                <option key={title} value={i + 1}>
                  {data.started ? title : t(`levels.${i}`)}
                </option>
              ))}
            </select>
            {unit === 1 && !data.started && (
              <div className="space-y-3">
                <p>{t("newHint")}</p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (startFromZero()) window.location.assign("/progreso");
                  }}
                >
                  {t("zero")}
                </Button>
              </div>
            )}
            <fieldset>
              <legend className="mb-3">{t("count")}</legend>
              <div className="flex gap-3">
                {[10, 15, 20].map((n) => (
                  <Button
                    key={n}
                    variant={count === n ? "primary" : "secondary"}
                    aria-pressed={count === n}
                    onClick={() => setCount(n)}
                  >
                    {n}
                  </Button>
                ))}
              </div>
            </fieldset>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => start(!data.started)}>
                {t(data.started ? "practice" : "start")}
              </Button>
              {data.started && (
                <Button variant="secondary" onClick={() => start(true)}>
                  {t("new")}
                </Button>
              )}
              <Button variant="ghost" onClick={() => setHistory(!history)}>
                {t("history")}
              </Button>
            </div>
          </section>
          {history && (
            <section className={`${panel} space-y-3`}>
              <h2 className="text-2xl">{t("history")}</h2>
              {data.history
                .filter((e) => e.mode !== "lesson")
                .map((e) => (
                  <p key={e.id}>
                    {new Date(e.date).toLocaleString(locale)} ·{" "}
                    {unitTitles[locale][e.unit - 1]} · {e.score}% ·{" "}
                    {e.score - (data.baseline?.score ?? 0) >= 0 ? "+" : ""}
                    {Math.round(10 * (e.score - (data.baseline?.score ?? 0))) /
                      10}
                  </p>
                ))}
            </section>
          )}
        </>
      )}
    </LearningFrame>
  );
}
