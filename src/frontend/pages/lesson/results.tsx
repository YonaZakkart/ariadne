"use client";
import { ArrowUpRight, Check, ChevronDown, ShieldAlert, X } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { panel } from "@/frontend/components/learning/frame";
import { buttonVariants } from "@/frontend/components/ui/button";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { progression } from "@/shared/content/progression";
import type { Evaluation } from "@/shared/domain/learning";
export function LearningResults({
  result,
  baseline,
}: {
  result: Evaluation;
  baseline?: Evaluation;
}) {
  const t = useTranslations("learning"),
    { locale } = usePreferences();
  const correct = result.answers.filter((a) => a.correct).length,
    total = result.answers.length;
  const groups = [...new Set(result.answers.map((a) => a.lessonId))].map(
    (id) => ({ id, answers: result.answers.filter((a) => a.lessonId === id) }),
  );
  return (
    <section className={`${panel} space-y-8`}>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl">{t("results")}</h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-on-surface-variant">
            {t("resultIntro")}
          </p>
        </div>
        <span className="rounded-full border border-outline px-3 py-2 font-mono text-xs">
          {total} {t("questions")}
        </span>
      </header>
      <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
        <div className="flex size-44 flex-col items-center justify-center rounded-full border-8 border-primary/25 bg-primary-container text-on-primary-container">
          <strong className="font-display text-5xl">{result.score}%</strong>
          <span className="mt-1 text-xs">{t("scoreLabel")}</span>
        </div>
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                key: "correct",
                count: correct,
                Icon: Check,
                color: "text-on-success-container bg-success-container",
              },
              {
                key: "incorrect",
                count: total - correct,
                Icon: X,
                color: "text-on-error-container bg-error-container",
              },
            ].map(({ key, count, Icon, color }) => (
              <div className={`rounded-xl p-4 ${color}`} key={key}>
                <Icon className="mb-2 size-5" aria-hidden="true" />
                <strong className="text-3xl">{count}</strong>
                <p className="mt-1 text-sm">{t(key)}</p>
              </div>
            ))}
          </div>
          <div
            role="img"
            aria-label={`${t("correct")}: ${correct} / ${total}`}
            className="flex h-3 overflow-hidden rounded-full bg-error-container"
          >
            <div
              style={{ width: `${total ? (100 * correct) / total : 0}%` }}
              className="h-full bg-success"
            />
          </div>
          <p className="flex items-center gap-2 text-sm text-on-surface-variant">
            <ShieldAlert
              className="size-4 shrink-0 text-error"
              aria-hidden="true"
            />
            {t("confidentErrors")}:{" "}
            <strong className="text-on-surface">
              {
                result.answers.filter(
                  (a) => !a.correct && a.confidence === "sure",
                ).length
              }
            </strong>
          </p>
          {baseline && (
            <p className="text-sm text-on-surface-variant">
              {t("baseline")}: {baseline.score}%
            </p>
          )}
        </div>
      </div>
      <details className="group border-t border-outline pt-3">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 font-medium">
          {t("details")}
          <ChevronDown
            className="size-4 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-3 space-y-3">
          {groups.map((g) => (
            <div
              key={g.id}
              className="rounded-xl border border-outline bg-surface p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-medium">
                  {g.id} ·{" "}
                  {progression.find((l) => l.id === g.id)?.title[locale]}
                </h3>
                <span className="font-mono text-sm">
                  {g.answers.filter((a) => a.correct).length}/{g.answers.length}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.answers.map((a, i) => (
                  <span
                    key={a.questionId}
                    className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs ${a.correct ? "bg-success-container text-on-success-container" : "bg-error-container text-on-error-container"}`}
                  >
                    {a.correct ? (
                      <Check className="size-3" aria-hidden="true" />
                    ) : (
                      <X className="size-3" aria-hidden="true" />
                    )}
                    {i + 1} · {t(a.confidence)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </details>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline pt-5">
        <details className="max-w-xl">
          <summary className="min-h-11 cursor-pointer py-3 text-sm text-on-surface-variant">
            {t("how")}
          </summary>
          <p className="text-sm leading-7 text-on-surface-variant">
            {t("rules")}
          </p>
        </details>
        <Link className={buttonVariants()} href="/mapa">
          {t("map")}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
