"use client";

import { Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { subscribeAchievementAwards } from "@/frontend/shared/stores/achievement-events";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { achievements } from "@/shared/domain/achievements";

export function AchievementNotifications() {
  const { locale } = usePreferences();
  const [queue, setQueue] = useState<string[]>([]);
  const [leaving, setLeaving] = useState(false);
  const current = queue[0];
  useEffect(
    () =>
      subscribeAchievementAwards((ids) => {
        setQueue((previous) => [...new Set([...previous, ...ids])]);
      }),
    [],
  );
  useEffect(() => {
    if (!current) return;
    setLeaving(false);
    const exit = window.setTimeout(() => setLeaving(true), 4500);
    const next = window.setTimeout(
      () => setQueue((previous) => previous.slice(1)),
      4800,
    );
    return () => {
      window.clearTimeout(exit);
      window.clearTimeout(next);
    };
  }, [current]);
  const achievement = achievements.find((item) => item.id === current);
  if (!achievement) return null;
  return (
    <div className="pointer-events-none fixed inset-x-4 top-[max(1rem,env(safe-area-inset-top))] z-[70] flex justify-center">
      <output
        key={current}
        aria-live="polite"
        aria-atomic="true"
        data-leaving={leaving}
        className="achievement-notification flex w-full max-w-sm items-center gap-4 rounded-2xl border border-accent/60 bg-bg-secondary px-5 py-4 text-txt-primary shadow-xl"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-gold-300">
          <Trophy aria-hidden="true" className="size-6" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold uppercase tracking-wider text-gold-300">
            {locale === "es" ? "¡Logro obtenido!" : "Achievement unlocked!"}
          </span>
          <span className="mt-1 block font-semibold leading-6">
            {achievement.name[locale]}
          </span>
        </span>
      </output>
    </div>
  );
}
