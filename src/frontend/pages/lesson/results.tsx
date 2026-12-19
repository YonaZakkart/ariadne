"use client";

import { ArrowRight, ArrowUpRight, Check, ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { progression, unitTitles } from "@/shared/content/progression";
import {
  currentLearningUnit,
  type Evaluation,
  evaluationScore,
  evidenceScore,
  learningMap,
} from "@/shared/domain/learning";

const tones = {
  green: { text: "text-green-300", color: "var(--color-green-300)" },
  orange: { text: "text-orange-300", color: "var(--color-orange-300)" },
  red: { text: "text-red-400", color: "var(--color-red-400)" },
};
function scoreTone(score: number) {
  return score >= 80 ? tones.green : score >= 50 ? tones.orange : tones.red;
}
const mapButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink-700 px-4 text-sm font-semibold text-txt-primary transition-colors hover:border-accent/60 hover:bg-accent/5 sm:px-5";

export function LearningResults({
  result,
  nextHref,
}: {
  result: Evaluation;
  nextHref?: string;
}) {
  const t = useTranslations("learning");
  const copy = useTranslations("resultsView");
  const { locale } = usePreferences();
  const data = useLearning();
  const states = learningMap(progression, data);
  const reviewPending = progression.some(
    (l) => l.unit === result.unit && states[l.id] !== "handled",
  );
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  const correct = result.answers.filter((answer) => answer.correct).length;
  const total = result.answers.length;
  const score = evaluationScore(result.answers);
  const tone = scoreTone(score);
  const format = (value: number) =>
    new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);
  const groups = [...new Set(result.answers.map((answer) => answer.lessonId))]
    .sort((a, b) => a.localeCompare(b, locale, { numeric: true }))
    .map((id) => ({
      id,
      answers: result.answers.filter((answer) => answer.lessonId === id),
    }));
  return (
    <section
      className="rounded-2xl border border-ink-800 bg-bg-secondary p-6 text-txt-primary sm:p-8"
      aria-label={t("results")}
    >
      <header className="space-y-2">
        <p className="text-sm text-accent">
          {unitTitles[locale][result.unit - 1]}
        </p>
        <h2
          ref={heading}
          tabIndex={-1}
          className="font-display text-4xl font-semibold"
        >
          {t("results")}
        </h2>
        <p className="text-sm leading-7 text-txt-tertiary">
          {t("resultIntro")}
        </p>
      </header>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-6 border-b border-ink-800 py-7">
        <div
          role="img"
          aria-label={`${t("scoreLabel")}: ${format(score)}%`}
          className="grid size-[170px] shrink-0 place-items-center rounded-full"
          style={{
            background: `conic-gradient(${tone.color} ${score}%, var(--color-ink-800) 0)`,
          }}
        >
          <div className="flex size-[148px] flex-col items-center justify-center rounded-full bg-bg-secondary px-3 text-center">
            <strong
              className={`font-display text-5xl font-semibold ${tone.text}`}
            >
              {format(score)}%
            </strong>
            <span className="text-xs text-txt-tertiary">{t("scoreLabel")}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-8">
          <div className="space-y-1">
            <strong className="block text-3xl text-green-300">{correct}</strong>
            <p className="flex items-center gap-1.5 text-sm text-txt-secondary">
              <Check aria-hidden="true" className="size-4 text-green-300" />
              {t("correct")}
            </p>
          </div>
          <div className="space-y-1">
            <strong className="block text-3xl text-red-400">
              {total - correct}
            </strong>
            <p className="flex items-center gap-1.5 text-sm text-txt-secondary">
              <X aria-hidden="true" className="size-4 text-red-400" />
              {t("incorrect")}
            </p>
          </div>
        </div>
        <p className="w-full text-sm leading-6 text-txt-tertiary">
          {t("confidentErrors")}:{" "}
          <strong className="text-red-400">
            {
              result.answers.filter(
                (answer) => !answer.correct && answer.confidence === "sure",
              ).length
            }
          </strong>{" "}
          {copy("outOf", { count: total })}
        </p>
      </div>
      {result.mode === "final" && (
        <div
          aria-live="polite"
          className="mt-5 space-y-2 rounded-xl border border-ink-700 p-4 text-sm leading-7"
        >
          <p className={result.score >= 70 ? "text-green-300" : "text-red-400"}>
            {locale === "es"
              ? result.score >= 70
                ? "Prueba final aprobada."
                : "Prueba final no aprobada. Necesitas al menos 70%."
              : result.score >= 70
                ? "Final test passed."
                : "Final test not passed. You need at least 70%."}
          </p>
          <p>
            {locale === "es"
              ? reviewPending
                ? "Completa las Lecciones sugeridas antes de avanzar. Aprobar otro intento no elimina los repasos pendientes."
                : currentLearningUnit(progression, data) > result.unit
                  ? result.unit === 4
                    ? "¡Completaste tu ruta!"
                    : "Siguiente unidad desbloqueada."
                  : "Vuelve al mapa para continuar."
              : reviewPending
                ? "Complete suggested lessons before advancing. Passing another attempt does not clear pending reviews."
                : currentLearningUnit(progression, data) > result.unit
                  ? result.unit === 4
                    ? "You completed your route!"
                    : "Next unit unlocked."
                  : "Return to the map to continue."}
          </p>
        </div>
      )}
      <h3 className="mb-3 mt-6 font-medium">{t("details")}</h3>
      <div className="space-y-3">
        {groups.map((group) => {
          const percent = evaluationScore(group.answers);
          const groupTone = scoreTone(percent);
          return (
            <article
              key={group.id}
              className="rounded-xl border border-ink-800 border-l-[5px] p-4"
              style={{ borderLeftColor: groupTone.color }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 text-sm font-medium">
                <h4 className="min-w-0 flex-1">
                  {group.id} ·{" "}
                  {progression.find((lesson) => lesson.id === group.id)?.title[
                    locale
                  ] ?? copy("unknownTopic")}
                </h4>
                <span className={`shrink-0 ${groupTone.text}`}>
                  {format(percent)}% ·{" "}
                  {group.answers.filter((answer) => answer.correct).length}/
                  {group.answers.length}
                </span>
              </div>
              <ul
                className="mt-3 flex flex-wrap gap-2"
                aria-label={copy("questionsFor", { topic: group.id })}
              >
                {group.answers.map((answer, index) => (
                  <li
                    key={answer.questionId}
                    className={`inline-flex items-center gap-1.5 rounded-full border border-current px-2.5 py-1 text-xs ${scoreTone(evidenceScore(answer) * 100).text}`}
                  >
                    {answer.correct ? (
                      <Check aria-hidden="true" className="size-3.5" />
                    ) : (
                      <X aria-hidden="true" className="size-3.5" />
                    )}
                    <span className="sr-only">
                      {copy(
                        answer.correct ? "correctAnswer" : "incorrectAnswer",
                      )}
                    </span>
                    {index + 1} · {t(answer.confidence)}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <details className="group mt-6 text-sm leading-7 text-txt-tertiary">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-txt-primary">
          {t("how")}
          <ChevronDown
            aria-hidden="true"
            className="size-4 group-open:rotate-180"
          />
        </summary>
        <div className="space-y-2 pt-2">
          <p>{copy("formula")}</p>
          <p>{copy("legend")}</p>
          {result.mode === "lesson" && <p>{copy("lessonRule")}</p>}
        </div>
      </details>
      <footer className="mt-4 flex flex-wrap justify-end gap-3">
        {nextHref && (
          <Link
            href={nextHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-on-accent transition-colors hover:bg-gold-400"
          >
            {t("next")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}
        <Link
          href="/mapa"
          className={
            nextHref
              ? mapButton
              : "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-on-accent transition-colors hover:bg-gold-400"
          }
        >
          {copy(result.mode === "lesson" ? "backToMap" : "goToMap")}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </footer>
    </section>
  );
}
