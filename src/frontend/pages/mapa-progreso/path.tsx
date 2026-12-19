"use client";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  CircleCheck,
  PencilLine,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { LearningFrame, panel } from "@/frontend/components/learning/frame";
import { LessonCard } from "@/frontend/components/learning/lesson-card";
import styles from "@/frontend/components/learning/page-layout.module.css";
import { Button, buttonVariants } from "@/frontend/components/ui/button";
import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import {
  saveLearning,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { lessonPages } from "@/shared/content/lesson-pages";
import { progression, unitTitle } from "@/shared/content/progression";
import {
  canTakeFinal,
  currentLearningUnit,
  learningMap,
  learningRoute,
  unitPassed,
} from "@/shared/domain/learning";

export function LearningPath({
  progress = false,
  designPreview = false,
  lessonId,
}: {
  progress?: boolean;
  designPreview?: boolean;
  lessonId?: string;
}) {
  const reader = useTranslations("lessonReader");
  const t = useTranslations("learning"),
    data = useLearning(),
    { locale } = usePreferences();
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [previewError, setPreviewError] = useState(false);
  const states = learningMap(progression, data),
    next =
      (lessonId ? progression.find((l) => l.id === lessonId) : undefined) ??
      learningRoute(progression, data).find(
        (l) => l.unit === currentLearningUnit(progression, data),
      ),
    currentUnit = Math.min(4, currentLearningUnit(progression, data));
  const reading = next ? lessonPages[next.id] : undefined;
  function unitMap(unit: number) {
    const unitLessons = progression.filter((l) => l.unit === unit);
    const completedCount = unitLessons.filter(
      (l) => states[l.id] === "handled",
    ).length;
    const priority = {
      necessary: 0,
      suggested: 1,
      available: 2,
      locked: 3,
      handled: 4,
    };
    const sorted = [...unitLessons].sort(
      (a, b) =>
        priority[states[a.id] ?? "locked"] -
          priority[states[b.id] ?? "locked"] ||
        a.id.localeCompare(b.id, undefined, { numeric: true }),
    );
    const card = (l: (typeof unitLessons)[number]) => (
      <LessonCard
        key={l.id}
        lessonId={l.id}
        title={l.title[locale]}
        indexInUnit={unitLessons.findIndex((item) => item.id === l.id) + 1}
        totalInUnit={unitLessons.length}
        status={
          unit > currentLearningUnit(progression, data)
            ? "locked"
            : (states[l.id] ?? "locked")
        }
        ready={l.ready}
      />
    );
    const open = expanded[unit] ?? unit === currentUnit;
    const pad = (n: number) => String(n).padStart(2, "0");

    return (
      <section key={unit} className="space-y-4">
        <h2>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`unit-${unit}-content`}
            onClick={() =>
              setExpanded((current) => ({ ...current, [unit]: !open }))
            }
            className="flex min-h-14 w-full items-center justify-between gap-3 border-b border-ink-800 py-3 text-left"
          >
            <span className="font-label text-lg font-semibold text-txt-primary sm:text-xl">
              {unitTitle(locale, unit)}
            </span>
            <span className="flex shrink-0 items-center gap-3">
              <span className="font-mono text-sm tracking-wider text-amber-400">
                {pad(completedCount)} / {pad(unitLessons.length)}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`size-4 text-txt-tertiary transition-transform ${open ? "rotate-180" : ""}`}
              />
            </span>
          </button>
        </h2>
        <div id={`unit-${unit}-content`} hidden={!open} className="space-y-4">
          {unit > currentLearningUnit(progression, data) && (
            <p className="text-sm text-orange-400">
              {locale === "es"
                ? "Completa las Lecciones sugeridas antes de avanzar y aprueba la prueba final de la unidad anterior."
                : "Complete suggested lessons and pass the previous unit’s final test before advancing."}
            </p>
          )}
          <div className="grid gap-3">
            {unit === 0 && (
              <div
                className={`${panel} flex flex-wrap items-center justify-between gap-4`}
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-semibold text-amber-400">
                    {locale === "es" ? "Glosario" : "Glossary"}
                  </span>
                  <span className="text-xs text-txt-secondary">
                    {locale === "es"
                      ? "Consulta cuando lo necesites"
                      : "Available whenever you need it"}
                  </span>
                </div>
                <Link
                  prefetch={true}
                  href="/glosario"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-accent px-4 text-sm font-semibold text-on-accent"
                >
                  {locale === "es" ? "Ver glosario" : "View glossary"}
                </Link>
              </div>
            )}
            {sorted.filter((l) => states[l.id] !== "handled").map(card)}
            {sorted.some((l) => states[l.id] === "handled") && (
              <details className="rounded-xl border border-ink-800 p-4">
                <summary className="cursor-pointer py-2">
                  {locale === "es"
                    ? "Ver el resto de temas"
                    : "Show completed topics"}
                </summary>
                <div className="mt-3 grid gap-3">
                  {sorted.filter((l) => states[l.id] === "handled").map(card)}
                </div>
              </details>
            )}
            {unit > 0 && (
              <div
                className={`${panel} space-y-3 ${unitPassed(data, unit) && completedCount === unitLessons.length ? "border-green-500/50" : ""}`}
              >
                <h3
                  className={`text-lg font-semibold ${unitPassed(data, unit) && completedCount === unitLessons.length ? "text-green-400" : ""}`}
                >
                  {locale === "es"
                    ? "Prueba Final — Unidad"
                    : "Final Test — Unit"}{" "}
                  {unit} {unitPassed(data, unit) ? "✓" : ""}
                </h3>
                <p className="text-sm text-txt-secondary">
                  {locale === "es"
                    ? "20 preguntas · Aprueba con 70%. Completa las lecciones sugeridas antes de avanzar."
                    : "20 questions · Pass with 70%. Complete suggested lessons before advancing."}
                </p>
                {canTakeFinal(progression, data, unit) ? (
                  <Link
                    prefetch={true}
                    className={buttonVariants()}
                    href={`/diagnostico?prueba=${unit}`}
                  >
                    {locale === "es" ? "Hacer prueba final" : "Take final test"}
                  </Link>
                ) : (
                  <p className="text-sm text-orange-400">
                    {locale === "es"
                      ? "Completa las Lecciones sugeridas antes de avanzar"
                      : "Complete suggested lessons before advancing"}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
  const content = (
    <LearningFrame>
      {
        <div className="flex items-center justify-between gap-3">
          <Link
            prefetch={true}
            href="/home"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-txt-tertiary"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {locale === "es" ? "Volver a inicio" : "Back home"}
          </Link>
          <AccessibilityMenu variant="compact" />
        </div>
      }
      <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h1 className="font-display text-4xl sm:text-5xl">
          {t(progress ? "progress" : "map")}
        </h1>
        <p className="max-w-2xl leading-7 text-on-surface-variant">
          {progress ? reader("progressSubtitle") : t("pathIntro")}
        </p>
      </header>
      {!data.started ? (
        progress &&
        designPreview &&
        !data.baseline &&
        !data.history.length &&
        !data.completed.length &&
        !data.viewed.length ? (
          <section className={`${panel} space-y-4`}>
            <p className="max-w-2xl text-sm leading-7 text-txt-secondary">
              {reader("previewHint")}
            </p>
            <Button
              onClick={() =>
                setPreviewError(
                  !saveLearning({
                    ...data,
                    name: data.name || "Preview",
                    started: true,
                    completed: ["0.1", "0.2", "0.3", "0.4", "1.1"],
                  }),
                )
              }
              className="min-h-12 rounded-xl bg-accent px-6 font-semibold text-on-accent hover:bg-gold-400"
            >
              {reader("loadPreview")}
            </Button>
            {previewError && (
              <p role="alert" className="text-sm text-rose-300">
                {t("storageError")}
              </p>
            )}
          </section>
        ) : (
          <Link prefetch={true} className={buttonVariants()} href="/">
            {t("zero")}
          </Link>
        )
      ) : progress ? (
        next ? (
          <section className={`${panel} relative overflow-hidden`}>
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-5 border-b border-ink-800 pb-6">
                <div className="min-w-0 space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-container px-3 py-2 text-sm text-on-primary-container">
                    <BookOpen className="size-4" aria-hidden="true" />
                    {unitTitle(locale, next.unit)}
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl">
                    {next.title[locale]}
                  </h2>
                  <p className="text-lg leading-8 text-on-surface-variant">
                    {next.description[locale]}
                  </p>
                </div>
                <span className="shrink-0 font-display text-5xl font-semibold leading-none text-accent sm:text-7xl">
                  <span className="sr-only">
                    {reader("lessonNumber", { number: next.id })}
                  </span>
                  <span aria-hidden="true">{next.id}</span>
                </span>
              </div>
              {reading && (
                <section
                  aria-labelledby="lesson-goal"
                  className="space-y-5 rounded-2xl border border-ink-800 bg-bg-secondary p-6"
                >
                  <div className="grid gap-7 md:grid-cols-2">
                    <div className="space-y-4">
                      <h3
                        id="lesson-goal"
                        className="font-mono text-xs uppercase tracking-widest text-accent"
                      >
                        {reader("yourGoal")}
                      </h3>
                      <p className="font-display text-2xl font-semibold leading-snug text-txt-primary">
                        {reading.goal[locale]}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                        {reader("outcomes")}
                      </h3>
                      <ul className="space-y-4">
                        {reading.outcomes.map((outcome) => (
                          <li
                            key={outcome.en}
                            className="flex items-start gap-2.5 text-sm leading-6 text-txt-secondary"
                          >
                            <CircleCheck
                              aria-hidden="true"
                              className="mt-0.5 size-4 shrink-0 text-accent"
                            />
                            {outcome[locale]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              )}
              {next.ready ? (
                <div className="flex flex-wrap justify-end gap-3 sm:pr-6">
                  <Link
                    prefetch={true}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-gold-400"
                    href={`/lecciones/${next.id}`}
                  >
                    <BookOpen className="size-4" aria-hidden="true" />
                    {t("read")}
                  </Link>
                  <Link
                    prefetch={true}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink-700 px-6 text-txt-primary transition-colors hover:border-accent/60 hover:bg-accent/5"
                    href={`/lecciones/${next.id}/quiz`}
                  >
                    <PencilLine className="size-4" aria-hidden="true" />
                    {t("test")}
                  </Link>
                </div>
              ) : (
                <p className="rounded-lg border border-outline p-4">
                  {t("soon")}
                </p>
              )}
            </div>
          </section>
        ) : (
          <section className={panel}>
            <Check className="mb-4 size-8 text-success" aria-hidden="true" />
            <h2 className="text-2xl">{t("allDone")}</h2>
            <p className="mt-3 text-on-surface-variant">{t("done")}</p>
          </section>
        )
      ) : (
        <div className="space-y-8">{[0, 1, 2, 3, 4].map(unitMap)}</div>
      )}
    </LearningFrame>
  );
  return (
    <div className={progress ? styles.screen : styles.mapScreen}>{content}</div>
  );
}
