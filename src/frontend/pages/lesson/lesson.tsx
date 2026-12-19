"use client";

import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { LearningFrame } from "@/frontend/components/learning/frame";
import { AccessibilityMenu } from "@/frontend/layout/accessibility-menu";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { enterLessonChat } from "@/frontend/shared/stores/lesson-chat-storage";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { lessonQuestions } from "@/shared/content/learning-bank";
import { lessonPages } from "@/shared/content/lesson-pages";
import { progression, unitTitle } from "@/shared/content/progression";
import {
  canTakeLesson,
  currentLearningUnit,
  type Evaluation,
  learningMap,
  learningRoute,
} from "@/shared/domain/learning";
import { LessonQuiz } from "./lesson-quiz";
import { LessonReader } from "./lesson-reader";
import styles from "./lesson-reader.module.css";
import { LearningResults } from "./results";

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
  const accessible =
    !!lesson &&
    data.started &&
    (learningMap(progression, data)[id] === "handled" ||
      (lesson.unit === currentLearningUnit(progression, data) &&
        learningRoute(progression, data)[0]?.id === id));
  useEffect(() => {
    if (accessible) enterLessonChat(id);
  }, [id, accessible]);
  if (!lesson) return null;
  const pending = learningRoute(progression, data)[0];
  const nextHref =
    pending?.ready && pending.unit === currentLearningUnit(progression, data)
      ? `/lecciones/${pending.id}`
      : "/mapa";
  const section =
    "rounded-2xl border border-ink-800 bg-bg-secondary p-6 sm:p-9";
  return (
    <div className={styles.shell}>
      <LearningFrame>
        <div className="space-y-7 text-txt-primary">
          <div className="flex items-center justify-between gap-3">
            <Link
              prefetch={true}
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
          <Link
            prefetch={true}
            href="/glosario"
            className="inline-flex min-h-11 items-center text-sm text-blue-300"
          >
            {locale === "es" ? "Consultar glosario" : "Open glossary"}
          </Link>
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono uppercase tracking-widest text-accent">
                {unitTitle(locale, lesson.unit)}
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
                prefetch={true}
                href="/mapa"
                className="inline-flex min-h-11 items-center gap-2 text-blue-300"
              >
                {reader("backToMap")}
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </section>
          ) : quiz ? (
            result ? (
              <LearningResults result={result} nextHref={nextHref} />
            ) : canTakeLesson(lesson, progression, data) ? (
              <LessonQuiz
                key={id}
                questions={lessonQuestions(id)}
                unit={lesson.unit}
                lessonId={id}
                onDone={setResult}
              />
            ) : (
              <section className={`${section} space-y-4`}>
                <p>{t("gate")}</p>
                <Link
                  prefetch={true}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-5 text-on-accent"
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
