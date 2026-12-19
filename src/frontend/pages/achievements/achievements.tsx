"use client";

import { Check, LockKeyhole, Trophy } from "lucide-react";
import Link from "next/link";
import { LearningFrame } from "@/frontend/components/learning/frame";
import { useLearning } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { progression } from "@/shared/content/progression";
import {
  achievements,
  earnedAchievementIds,
} from "@/shared/domain/achievements";

export function Achievements() {
  const data = useLearning();
  const { locale } = usePreferences();
  const earned = new Set(earnedAchievementIds(progression, data));
  const es = locale === "es";
  return (
    <LearningFrame>
      <Link
        prefetch={true}
        href="/perfil"
        className="inline-flex min-h-11 items-center text-sm text-blue-300"
      >
        ← {es ? "Volver al perfil" : "Back to profile"}
      </Link>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink-800 pb-6">
        <div className="space-y-3">
          <Trophy aria-hidden="true" className="size-8 text-gold-300" />
          <h1 className="font-display text-4xl">
            {es ? "Logros" : "Achievements"}
          </h1>
          <p className="text-txt-secondary">
            {es
              ? "Cada paso cuenta. Aprende, practica y comparte el camino."
              : "Every step counts. Learn, practice and share the journey."}
          </p>
        </div>
        <p className="font-mono text-xl text-accent">
          {earned.size} / {achievements.length}
        </p>
      </header>
      <div className="grid gap-3">
        {achievements.map((achievement) => {
          const unlocked = earned.has(achievement.id);
          const date = data.achievements?.[achievement.id];
          return (
            <article
              key={achievement.id}
              className="rounded-2xl border border-ink-800 bg-bg-secondary p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h2
                  className={`flex items-center gap-2 font-semibold ${unlocked ? "text-gold-300" : "text-txt-primary"}`}
                >
                  {unlocked && (
                    <Check aria-hidden="true" className="size-4 shrink-0" />
                  )}
                  {achievement.name[locale]}
                </h2>
                {unlocked ? (
                  date ? (
                    <time
                      dateTime={date}
                      className="shrink-0 text-xs text-txt-tertiary"
                    >
                      {new Date(date).toLocaleDateString(locale, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  ) : (
                    <span className="text-xs text-green-300">
                      {es ? "Conseguido" : "Earned"}
                    </span>
                  )
                ) : (
                  <span className="text-txt-tertiary">
                    <LockKeyhole aria-hidden="true" className="size-4" />
                    <span className="sr-only">
                      {es ? "Bloqueado" : "Locked"}
                    </span>
                  </span>
                )}
              </div>
              <p className="mt-2 max-w-prose text-sm leading-7 text-txt-secondary">
                {achievement.description[locale]}
              </p>
            </article>
          );
        })}
      </div>
    </LearningFrame>
  );
}
