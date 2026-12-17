"use client";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  CircleCheck,
  FlaskConical,
  LockKeyhole,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { LearningFrame, panel } from "@/frontend/components/learning/frame";
import { Button, buttonVariants } from "@/frontend/components/ui/button";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { lessonPages } from "@/shared/content/lesson-pages";
import { progression, unitTitles } from "@/shared/content/progression";
import { learningMap, learningRoute } from "@/shared/domain/learning";

const treatments = {
  handled: "border-success/40 bg-success-container text-on-success-container",
  necessary: "border-error/40 bg-error-container text-on-error-container",
  suggested: "border-primary/40 bg-primary-container text-on-primary-container",
  available: "border-outline bg-surface-elevated text-on-surface",
  locked: "border-outline bg-surface text-on-surface-muted",
};
const icons = {
  handled: Check,
  necessary: CircleAlert,
  suggested: RotateCcw,
  available: BookOpen,
  locked: LockKeyhole,
};
export function LearningPath({ progress = false }: { progress?: boolean }) {
  const reader = useTranslations("lessonReader");
  const t = useTranslations("learning"),
    data = useLearning(),
    { locale } = usePreferences(),
    [showNext, setShowNext] = useState(false);
  const states = learningMap(progression, data),
    next = learningRoute(progression, data)[0],
    currentUnit = next?.unit ?? data.baseline?.unit ?? 1;
  const reading = next ? lessonPages[next.id] : undefined;
  function unitMap(unit: number) {
    return (
      <section key={unit} className={`${panel} space-y-8`}>
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
              {t("units")} / 0{unit}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl">
              {unitTitles[locale][unit - 1]}
            </h2>
          </div>
          <span className="rounded-full border border-outline px-4 py-2 text-sm text-on-surface-variant">
            {
              progression.filter(
                (l) => l.unit === unit && states[l.id] === "handled",
              ).length
            }{" "}
            / {progression.filter((l) => l.unit === unit).length} {t("handled")}
          </span>
        </header>
        <ol className="relative grid gap-3">
          {progression
            .filter((l) => l.unit === unit)
            .map((l) => {
              const state = states[l.id] ?? "locked",
                Icon = icons[state];
              return (
                <li key={l.id} className="relative flex items-start gap-4">
                  <div
                    className="absolute bottom-0 left-[23px] top-12 w-px bg-outline"
                    aria-hidden="true"
                  />
                  <span
                    className={`relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border ${treatments[state]}`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div
                    className={`min-w-0 flex-1 rounded-xl border p-4 sm:p-5 ${l.id === next?.id ? "border-primary bg-primary-container/20" : "border-outline bg-surface"}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-on-surface-variant">
                        {l.id}
                      </p>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs ${treatments[state]}`}
                      >
                        {t(state)}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-medium">
                      {l.title[locale]}
                    </h3>
                    {l.id === next?.id && (
                      <Link
                        className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline-offset-4 hover:underline"
                        href="/progreso"
                      >
                        {t("currentLesson")}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
        </ol>
      </section>
    );
  }
  return (
    <LearningFrame>
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          {t(progress ? "currentLesson" : "currentUnit")}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl">
          {t(progress ? "progress" : "map")}
        </h1>
        <p className="max-w-2xl leading-7 text-on-surface-variant">
          {t(progress ? "progressIntro" : "pathIntro")}
        </p>
      </header>
      {!data.started ? (
        <Link className={buttonVariants()} href="/">
          {t("zero")}
        </Link>
      ) : progress ? (
        next ? (
          <section className={`${panel} relative overflow-hidden`}>
            <span
              className="pointer-events-none absolute -right-3 -top-6 font-display text-[140px] text-primary/10"
              aria-hidden="true"
            >
              {next.id}
            </span>
            <div className="relative max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-container px-3 py-2 text-sm text-on-primary-container">
                <BookOpen className="size-4" aria-hidden="true" />
                {unitTitles[locale][next.unit - 1]}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl">
                {next.id} · {next.title[locale]}
              </h2>
              <p className="text-lg leading-8 text-on-surface-variant">
                {next.description[locale]}
              </p>
              {reading && (
                <section
                  aria-labelledby="lesson-goal"
                  className="space-y-5 rounded-2xl border border-ink-800 bg-bg-secondary p-6"
                >
                  <h3
                    id="lesson-goal"
                    className="font-mono text-xs uppercase tracking-widest text-accent"
                  >
                    {reader("yourGoal")}
                  </h3>
                  <p className="font-display text-2xl font-semibold leading-snug text-txt-primary">
                    {reading.goal[locale]}
                  </p>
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
                </section>
              )}
              {next.ready ? (
                <div className="flex flex-wrap gap-3">
                  <Link
                    className={buttonVariants({ size: "lg" })}
                    href={`/lecciones/${next.id}`}
                  >
                    <BookOpen className="size-4" aria-hidden="true" />
                    {t("read")}
                  </Link>
                  <Link
                    className={buttonVariants({
                      variant: "secondary",
                      size: "lg",
                    })}
                    href={`/lecciones/${next.id}/quiz`}
                  >
                    <FlaskConical className="size-4" aria-hidden="true" />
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
        <>
          <div className="flex flex-wrap gap-3">
            {(["handled", "necessary", "suggested"] as const).map((state) => {
              const Icon = icons[state];
              return (
                <span
                  key={state}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${treatments[state]}`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {t(state)}
                </span>
              );
            })}
          </div>
          {unitMap(currentUnit)}
          {currentUnit < 4 && (
            <>
              <Button
                variant="secondary"
                aria-expanded={showNext}
                aria-controls="upcoming-units"
                onClick={() => setShowNext(!showNext)}
              >
                {t(showNext ? "hideNext" : "showNext")}
                {showNext ? (
                  <ChevronUp className="size-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="size-4" aria-hidden="true" />
                )}
              </Button>
              {showNext && (
                <div id="upcoming-units" className="space-y-6">
                  {[1, 2, 3, 4].filter((u) => u > currentUnit).map(unitMap)}
                </div>
              )}
            </>
          )}
        </>
      )}
    </LearningFrame>
  );
}
