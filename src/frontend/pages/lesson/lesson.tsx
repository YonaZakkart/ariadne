"use client";

import { ArrowLeft, BookOpen, CheckCircle2, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { LearningFrame } from "@/frontend/components/learning/frame";
import { Button } from "@/frontend/components/ui/button";
import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { lessonQuestions } from "@/shared/content/learning-bank";
import { lessonPages } from "@/shared/content/lesson-pages";
import { progression, unitTitles } from "@/shared/content/progression";
import {
  canTakeLesson,
  type Evaluation,
  learningMap,
  learningRoute,
} from "@/shared/domain/learning";
import { LessonReader } from "./lesson-reader";
import styles from "./lesson-reader.module.css";
import { LearningQuiz } from "./quiz";

export function LearningLesson({
  id,
  quiz = false,
}: {
  id: string;
  quiz?: boolean;
}) {
  const t = useTranslations("learning");
  const reader = useTranslations("lessonReader");
  const { locale } = usePreferences();
  const data = useLearning();
  const [result, setResult] = useState<Evaluation>();
  const lesson = progression.find((item) => item.id === id);
  if (!lesson) return null;
  const accessible =
    data.started &&
    (learningMap(progression, data)[id] === "handled" ||
      learningRoute(progression, data)[0]?.id === id);
  const section =
    "rounded-2xl border border-ink-800 bg-bg-secondary p-6 sm:p-9";
  return (
    <div className={styles.shell}>
      <LearningFrame>
        <div className="space-y-7 text-txt-primary">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/mapa"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-txt-tertiary transition-colors hover:text-txt-primary"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              {reader("backToMap")}
            </Link>
            <div className="lg:hidden">
              <AccessibilityMenu variant="compact" />
            </div>
          </div>
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono uppercase tracking-widest text-accent">
                {unitTitles[locale][lesson.unit - 1]}
              </span>
              <span aria-hidden="true" className="text-ink-600">
                /
              </span>
              <span className="text-txt-tertiary">
                {reader("lessonNumber", { number: id.split(".")[1] ?? id })}
              </span>
            </div>
            <h1 className="max-w-4xl text-balance font-display text-4xl font-semibold leading-tight text-txt-primary sm:text-5xl">
              {quiz ? reader("testHeading") : lesson.title[locale]}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-txt-secondary">
              {quiz
                ? lesson.title[locale]
                : (lessonPages[id]?.intro[locale] ?? reader("comingSoon"))}
            </p>
          </header>
          {!lesson.ready ? (
            <section className={`${section} space-y-4`}>
              <BookOpen aria-hidden="true" className="size-6 text-accent" />
              <h2 className="font-display text-3xl">{reader("comingSoon")}</h2>
              <p className="text-txt-secondary">{t("soon")}</p>
            </section>
          ) : !accessible ? (
            <section className={`${section} space-y-4`}>
              <h2 className="font-display text-3xl">{reader("lockedTitle")}</h2>
              <p className="text-txt-secondary">{t("gate")}</p>
              <Link
                href="/mapa"
                className="inline-flex min-h-11 items-center gap-2 text-blue-300"
              >
                {reader("backToMap")}
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </section>
          ) : quiz ? (
            result ? (
              <section className={`${section} space-y-6`}>
                <CheckCircle2
                  aria-hidden="true"
                  className={`size-8 ${result.score >= 70 ? "text-green-400" : "text-accent"}`}
                />
                <h2 className="font-display text-3xl">
                  {result.score}% ·{" "}
                  {t(result.score >= 70 ? "passed" : "failed")}
                </h2>
                <ul className="space-y-2 text-sm text-txt-secondary">
                  {result.answers.map((answer) => (
                    <li key={answer.questionId}>
                      {answer.questionId} ·{" "}
                      {t(answer.correct ? "handled" : "necessary")} ·{" "}
                      {t(answer.confidence)}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/mapa"
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-5 font-semibold text-ink-950"
                  >
                    {reader("backToMap")}
                  </Link>
                  <Link
                    href={`/lecciones/${id}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-ink-700 px-5 text-txt-primary"
                  >
                    <BookOpen aria-hidden="true" className="size-4" />
                    {reader("reviewLesson")}
                  </Link>
                  {canTakeLesson(lesson, progression, data) && (
                    <Button
                      variant="ghost"
                      onClick={() => setResult(undefined)}
                      className="min-h-12 text-txt-secondary"
                    >
                      <RotateCcw aria-hidden="true" className="size-4" />
                      {reader("repeatTest")}
                    </Button>
                  )}
                </div>
              </section>
            ) : canTakeLesson(lesson, progression, data) ? (
              <LearningQuiz
                key={id}
                questions={lessonQuestions(id)}
                unit={lesson.unit}
                mode="lesson"
                lessonId={id}
                onDone={setResult}
              />
            ) : (
              <section className={`${section} space-y-4`}>
                <p>{t("gate")}</p>
                <Link
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-5 text-ink-950"
                  href={`/lecciones/${id}`}
                >
                  {reader("reviewLesson")}
                </Link>
              </section>
            )
          ) : (
            <LessonReader key={id} lesson={lesson} />
          )}
        </div>
      </LearningFrame>
    </div>
  );
}
