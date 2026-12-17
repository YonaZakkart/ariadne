"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  field,
  LearningFrame,
  panel,
} from "@/frontend/components/learning/frame";
import { Button } from "@/frontend/components/ui/button";
import { LearningQuiz } from "@/frontend/pages/lesson/quiz";
import { LearningResults } from "@/frontend/pages/lesson/results";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { learningBank } from "@/shared/content/learning-bank";
import { unitTitles } from "@/shared/content/progression";
import {
  type Evaluation,
  type Question,
  sampleQuestions,
} from "@/shared/domain/learning";

type Difficulty = "easy" | "medium" | "hard";

const difficultyConfig: Record<
  Difficulty,
  {
    label: string;
    count: number;
    description: string;
    className: string;
    textClassName: string;
  }
> = {
  easy: {
    label: "Fácil",
    count: 10,
    description: "Preguntas más fáciles para repasar los fundamentos.",
    className: "border-green-500 bg-green-500 text-ink-950",
    textClassName: "text-green-500",
  },
  medium: {
    label: "Regular",
    count: 15,
    description: "Preguntas normales para comprobar tu nivel actual.",
    className: "border-gold-500 bg-gold-500 text-ink-950",
    textClassName: "text-gold-500",
  },
  hard: {
    label: "Difícil",
    count: 20,
    description: "Preguntas más complejas sobre temas avanzados.",
    className: "border-red-500 bg-red-500 text-ink-950",
    textClassName: "text-red-500",
  },
};

export function LearningDiagnostic() {
  const t = useTranslations("learning"),
    data = useLearning(),
    { locale } = usePreferences();
  const [unit, setUnit] = useState(1),
    [difficulty, setDifficulty] = useState<Difficulty>("medium"),
    [mode, setMode] = useState<"diagnostic" | "practice">(
      data.baseline ? "practice" : "diagnostic",
    ),
    [questions, setQuestions] = useState<Question[]>(),
    [result, setResult] = useState<Evaluation>(),
    [showAllHistory, setShowAllHistory] = useState(false);
  const shown = result ?? data.baseline;
  const selectedDifficulty = difficultyConfig[difficulty];
  const diagnosticHistory = data.history
    .filter((evaluation) => evaluation.mode !== "lesson")
    .sort((a, b) => b.date.localeCompare(a.date));
  const visibleHistory = showAllHistory
    ? diagnosticHistory
    : diagnosticHistory.slice(0, 3);
  function start(newMap = false) {
    if (newMap && data.started && !window.confirm(t("warning"))) return;
    setMode(newMap || !data.started ? "diagnostic" : "practice");
    setQuestions(sampleQuestions(learningBank, unit, selectedDifficulty.count));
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
          <h1 className="font-display text-5xl text-txt-primary">
            {t("diagnostic")}
          </h1>
          {shown && <LearningResults result={shown} baseline={data.baseline} />}
          <section className={`${panel} space-y-6`}>
            <label
              htmlFor="unit"
              className="block font-label text-label-lg font-semibold"
            >
              {t(data.started ? "unit" : "level")}
            </label>
            <select
              id="unit"
              className={`${field} font-label text-label-lg`}
              value={unit}
              onChange={(e) => setUnit(Number(e.target.value))}
            >
              {unitTitles[locale].map((title, i) => (
                <option key={title} value={i + 1}>
                  {data.started ? title : t(`levels.${i}`)}
                </option>
              ))}
            </select>
            <fieldset>
              <legend className="mb-3 font-label text-label-lg font-semibold">
                Dificultad del test
              </legend>
              <div className="flex gap-3">
                {(Object.keys(difficultyConfig) as Difficulty[]).map(
                  (level) => (
                    <button
                      key={level}
                      type="button"
                      aria-pressed={difficulty === level}
                      onClick={() => setDifficulty(level)}
                      className={`rounded-lg border-2 px-5 py-2.5 font-label text-label-lg font-semibold transition-colors ${difficulty === level ? difficultyConfig[level].className : "border-txt-secondary bg-transparent text-txt-primary hover:bg-ink-800"}`}
                    >
                      {difficultyConfig[level].label}
                    </button>
                  ),
                )}
              </div>
            </fieldset>
            <div className="space-y-4">
              <p
                className={`font-body text-body-md ${selectedDifficulty.textClassName}`}
              >
                • {selectedDifficulty.description}
                <br />• Serán {selectedDifficulty.count} preguntas.
              </p>
              <Button
                className="border-green-500 bg-green-500 text-ink-950 hover:bg-green-400"
                onClick={() => start(!data.started)}
              >
                {data.started ? "Empezar el test" : "Empezar el test"} →
              </Button>
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-4xl text-txt-primary">
              Historial de tests
            </h2>
            {visibleHistory.map((evaluation, index) => (
              <article
                key={evaluation.id}
                className={`rounded-xl p-4 ${index === 0 ? "border-2 border-blue-300 text-blue-300" : "bg-ink-900 text-txt-primary"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-label text-label-lg font-semibold">
                      {unitTitles[locale][evaluation.unit - 1]}
                    </h3>
                    <p className="mt-1 font-label text-label-md text-txt-secondary">
                      {new Date(evaluation.date).toLocaleString(locale)}
                    </p>
                  </div>
                  <Link
                    href="/diagnostico/informe"
                    className="font-label text-label-lg font-semibold text-blue-300 hover:text-blue-200"
                  >
                    Ver resultados →
                  </Link>
                </div>
              </article>
            ))}
            {diagnosticHistory.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllHistory((current) => !current)}
                className="font-label text-label-lg font-semibold text-blue-300 hover:text-blue-200"
              >
                {showAllHistory ? "Ver menos" : "Ver más"}
              </button>
            )}
            {!diagnosticHistory.length && (
              <p className="text-txt-tertiary">
                Todavía no hay tests realizados.
              </p>
            )}
          </section>
        </>
      )}
    </LearningFrame>
  );
}
