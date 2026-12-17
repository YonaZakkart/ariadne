"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { ExerciseCard } from "@/frontend/_review/units/exercise-card";
import { SpeakButton } from "@/frontend/components/a11y/speak-button";
import { Badge } from "@/frontend/components/ui/badge";
import { buttonVariants } from "@/frontend/components/ui/button";
import { Card } from "@/frontend/components/ui/card";
import { ErrorState } from "@/frontend/components/ui/error-state";
import { RichText } from "@/frontend/components/ui/rich-text";
import { Skeleton } from "@/frontend/components/ui/skeleton";
import { ConnectionNotice } from "@/frontend/layout/degradation-status";
import { FocusBar } from "@/frontend/layout/focus-bar";
import {
  ApiError,
  getUnitExercises,
  streamUnitLesson,
  submitAttempt,
} from "@/frontend/services/api/client";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { conceptById } from "@/shared/content/concepts";
import type {
  AttemptResponse,
  PublicExercise,
} from "@/shared/contracts/api-contract";

type LoadState = "loading" | "streaming" | "ready" | "error";

function errorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError || error instanceof Error) return error.message;
  return fallback;
}

export function UnitScreen({ conceptId }: { conceptId: number }) {
  const degradation = useTranslations("degradation");
  const [notice, setNotice] = useState<
    "saved" | "limitSession" | "limitDaily" | null
  >(null);
  const copy = useUiCopy();
  const preferences = usePreferences();
  const conceptTitle =
    conceptById.get(conceptId)?.title[preferences.locale] ?? copy.unit.title;
  const [lesson, setLesson] = useState("");
  const [lessonState, setLessonState] = useState<LoadState>("loading");
  const [lessonError, setLessonError] = useState<string | null>(null);
  const [exercises, setExercises] = useState<PublicExercise[] | null>(null);
  const [exerciseState, setExerciseState] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [exerciseError, setExerciseError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: changing reloadKey intentionally restarts both requests on retry.
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLesson("");
    setNotice(null);
    setLessonState("loading");
    setLessonError(null);
    setExercises(null);
    setExerciseState("loading");
    setExerciseError(null);
    setCurrentIndex(0);
    setResult(null);
    setSubmitError(null);

    async function loadLesson() {
      try {
        const response = await streamUnitLesson(
          conceptId,
          {
            locale: preferences.locale,
            readingMode: preferences.readingMode,
            plainLanguage: preferences.plainLanguage,
          },
          controller.signal,
        );
        if (!response.body) throw new Error(copy.unit.lessonError);
        const limit = response.headers.get("X-AI-Limit");
        const source = response.headers.get("X-Content-Source");
        if (active)
          setNotice(
            limit === "session"
              ? "limitSession"
              : limit === "daily"
                ? "limitDaily"
                : source === "cache" || source === "static"
                  ? "saved"
                  : null,
          );
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        if (active) setLessonState("streaming");

        while (active) {
          const { done, value } = await reader.read();
          if (done) {
            const remaining = decoder.decode();
            if (remaining) setLesson((current) => current + remaining);
            break;
          }
          const chunk = decoder.decode(value, { stream: true });
          if (chunk) setLesson((current) => current + chunk);
        }
        if (active) setLessonState("ready");
      } catch (error) {
        if (!active || controller.signal.aborted) return;
        setLessonError(errorMessage(error, copy.unit.lessonError));
        setLessonState("error");
      }
    }

    async function loadExercises() {
      try {
        const response = await getUnitExercises(conceptId, {
          locale: preferences.locale,
          readingMode: preferences.readingMode,
          plainLanguage: preferences.plainLanguage,
        });
        if (!active) return;
        setExercises([response.exerciseA, response.exerciseB]);
        setExerciseState("ready");
      } catch (error) {
        if (!active || controller.signal.aborted) return;
        setExerciseError(errorMessage(error, copy.unit.exerciseError));
        setExerciseState("error");
      }
    }

    void loadLesson();
    void loadExercises();

    return () => {
      active = false;
      controller.abort();
    };
  }, [
    conceptId,
    copy.unit.exerciseError,
    copy.unit.lessonError,
    preferences.locale,
    preferences.plainLanguage,
    preferences.readingMode,
    reloadKey,
  ]);

  const currentExercise = exercises?.[currentIndex];
  const progress = exercises
    ? Math.round(((currentIndex + (result ? 1 : 0)) / exercises.length) * 100)
    : 0;

  const handleSubmit = useCallback(
    async (answer: string, confidence: "high" | "low") => {
      if (!currentExercise) return;
      setSubmitting(true);
      setSubmitError(null);
      try {
        const response = await submitAttempt(
          {
            conceptId,
            exerciseId: currentExercise.id,
            answer,
            selfConfidence: confidence,
            hintsUsed: 0,
          },
          preferences.locale,
        );
        setResult(response);
      } catch (error) {
        setSubmitError(errorMessage(error, copy.unit.exerciseError));
      } finally {
        setSubmitting(false);
      }
    },
    [conceptId, copy.unit.exerciseError, currentExercise, preferences.locale],
  );

  const nextExercise = useCallback(() => {
    setCurrentIndex((index) => index + 1);
    setResult(null);
    setSubmitError(null);
  }, []);

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);
  const isLastExercise = Boolean(
    exercises && currentIndex === exercises.length - 1,
  );
  const prerequisite =
    result?.next.action === "thread" || result?.next.action === "review";
  const nextHref = result?.next.conceptId
    ? `/unidad/${result.next.conceptId}`
    : "/ruta";

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FocusBar
        label={`${copy.unit.title}${exercises ? ` · ${currentIndex + 1}/${exercises.length}` : ""}`}
        progress={progress}
        backHref="/ruta"
        backLabel={copy.unit.backToPath}
        right={
          <SpeakButton
            text={lesson}
            forceVisible
            disabled={lessonState === "loading" || lessonState === "error"}
          />
        }
      />

      <main
        id="main"
        tabIndex={-1}
        className="flex flex-1 flex-col items-center px-5 py-8 sm:px-8 sm:py-10"
      >
        <div className="flex w-full max-w-[880px] flex-col gap-7">
          <ConnectionNotice />
          {notice && (
            <output className="text-sm text-on-surface-variant">
              {degradation(notice)}
            </output>
          )}
          <header className="flex flex-col gap-3 border-b border-outline pb-6">
            <Badge variant="warning" className="self-start">
              {copy.unit.title}
            </Badge>
            <h1 className="text-balance font-display text-display-md-mobile text-on-surface sm:text-display-md">
              {conceptTitle}
            </h1>
          </header>

          <section
            aria-labelledby="unit-lesson-title"
            className="flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                id="unit-lesson-title"
                className="font-headline text-headline-md text-on-surface"
              >
                {copy.unit.lesson}
              </h2>
              {lessonState === "streaming" ? (
                <output className="sr-only">{copy.unit.streamStatus}</output>
              ) : null}
            </div>
            {lessonError ? (
              <ErrorState
                title={copy.unit.lesson}
                description={lessonError}
                retryLabel={copy.unit.retry}
                onRetry={retry}
              />
            ) : lesson ? (
              <Card
                aria-busy={lessonState === "streaming"}
                className="min-h-[24rem] p-5 sm:p-7"
              >
                <div className="flex flex-col gap-4 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {lesson
                    .split(/\n{2,}/)
                    .filter(Boolean)
                    .map((paragraph, index) => (
                      <p
                        key={`${index}-${paragraph.slice(0, 18)}`}
                        className="whitespace-pre-wrap"
                      >
                        <RichText text={paragraph} />
                      </p>
                    ))}
                  {lessonState === "streaming" ? (
                    <span
                      aria-hidden="true"
                      className="inline-block h-5 w-1 animate-pulse rounded-sm bg-primary"
                    />
                  ) : null}
                </div>
              </Card>
            ) : (
              <output
                aria-busy="true"
                aria-label={copy.unit.lessonLoading}
                className="flex min-h-[24rem] flex-col gap-4 rounded-lg border border-outline bg-surface-card p-5 sm:p-7"
              >
                <Skeleton className="h-6 w-2/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[92%]" />
                <Skeleton className="h-4 w-[80%]" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-4 w-[88%]" />
                <Skeleton className="h-4 w-[70%]" />
              </output>
            )}
          </section>

          <section
            aria-labelledby="unit-exercises-title"
            className="flex flex-col gap-4"
          >
            <h2
              id="unit-exercises-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {copy.unit.exercises}
            </h2>
            {exerciseState === "error" ? (
              <ErrorState
                title={copy.unit.exercises}
                description={exerciseError ?? copy.unit.exerciseError}
                retryLabel={copy.unit.retry}
                onRetry={retry}
              />
            ) : exerciseState === "loading" || !currentExercise ? (
              <output
                aria-busy="true"
                aria-label={copy.unit.exerciseLoading}
                className="min-h-[28rem] rounded-lg border border-outline bg-surface-card p-5"
              >
                <div className="flex flex-col gap-4">
                  <Skeleton className="h-6 w-1/3" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-11 w-full" />
                  <Skeleton className="h-11 w-full" />
                  <Skeleton className="h-11 w-1/3" />
                </div>
              </output>
            ) : (
              <ExerciseCard
                key={currentExercise.id}
                exercise={currentExercise}
                index={currentIndex}
                total={exercises.length}
                result={result}
                pending={submitting}
                error={submitError}
                onSubmit={({ answer, confidence }) =>
                  void handleSubmit(answer, confidence)
                }
                onNext={!isLastExercise && result ? nextExercise : undefined}
              />
            )}

            {isLastExercise && result ? (
              <Card
                aria-labelledby="unit-complete-title"
                className="flex flex-col gap-4 border-primary/35 bg-primary-container p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary text-on-primary">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                  <h2
                    id="unit-complete-title"
                    className="font-headline text-title-lg text-on-primary-container"
                  >
                    {copy.unit.completed}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={nextHref}
                    className={buttonVariants({
                      size: "md",
                      className: "gap-2",
                    })}
                  >
                    {prerequisite ? copy.unit.prerequisite : copy.unit.continue}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/ruta"
                    className={buttonVariants({
                      variant: "secondary",
                      size: "md",
                    })}
                  >
                    {copy.unit.backToPath}
                  </Link>
                </div>
              </Card>
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}
