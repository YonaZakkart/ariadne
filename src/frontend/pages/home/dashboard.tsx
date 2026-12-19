"use client";

import { CheckCircle2, Circle, ListChecks, Rocket, Trophy } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { type ReactNode, useEffect, useState } from "react";
import { LessonCard } from "@/frontend/components/learning/lesson-card";
import { buttonVariants } from "@/frontend/components/ui/button";
import { AriadneLogo } from "@/frontend/layout/brand";
import { Sidebar } from "@/frontend/layout/sidebar";
import { Ariadne } from "@/frontend/pages/lesson/ariadne";
import { Yoro } from "@/frontend/pages/lesson/yoro";
import { cn } from "@/frontend/shared/lib/utils";
import {
  recordEngagement,
  startFromZero,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import {
  DEFAULT_PREFERENCES,
  usePreferences,
} from "@/frontend/shared/stores/preferences";
import { progression } from "@/shared/content/progression";
import {
  currentLearningUnit,
  learningMap,
  learningRoute,
  routeComplete,
} from "@/shared/domain/learning";
import { InviteFriends } from "./invite-friends";

const accentButton = "bg-accent text-on-accent font-semibold hover:bg-gold-400";
// Once any setting is changed this stays set, even if it is changed back.
const EXPLORED_SETTINGS_KEY = "ariadne.explored-settings";
const cardClass = "rounded-2xl border border-ink-800 bg-ink-900 p-5 sm:p-6";

function ModuleIcon({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"
    >
      {children}
    </span>
  );
}

export function HomeDashboard() {
  const t = useTranslations("dashboard");
  const data = useLearning();
  const preferences = usePreferences();
  const router = useRouter();
  const { locale } = preferences;
  const states = learningMap(progression, data);
  const next = learningRoute(progression, data).find(
    (l) => l.unit === currentLearningUnit(progression, data),
  );
  const unitLessons = next
    ? progression.filter((l) => l.unit === next.unit)
    : [];
  const indexInUnit = next
    ? unitLessons.findIndex((l) => l.id === next.id) + 1
    : 1;

  const hasRealName = Boolean(data.name && data.name !== "Invitado");
  const [exploredSticky, setExploredSticky] = useState(() => {
    try {
      return window.localStorage.getItem(EXPLORED_SETTINGS_KEY) === "true";
    } catch {
      return false;
    }
  });
  const exploredSettings =
    exploredSticky ||
    preferences.theme !== DEFAULT_PREFERENCES.theme ||
    preferences.readingMode !== DEFAULT_PREFERENCES.readingMode ||
    preferences.plainLanguage !== DEFAULT_PREFERENCES.plainLanguage ||
    preferences.voice !== DEFAULT_PREFERENCES.voice ||
    preferences.locale !== DEFAULT_PREFERENCES.locale;
  useEffect(() => {
    if (exploredSettings && !exploredSticky) {
      try {
        window.localStorage.setItem(EXPLORED_SETTINGS_KEY, "true");
      } catch {
        // Storage optional; the in-memory flag still applies this session.
      }
      setExploredSticky(true);
    }
  }, [exploredSettings, exploredSticky]);
  const setupItems = [
    { label: t("setupName"), complete: hasRealName },
    { label: t("setupPhoto"), complete: Boolean(data.photo) },
    { label: t("setupSettings"), complete: exploredSettings },
  ];
  const setupDone = setupItems.every((item) => item.complete);
  useEffect(() => {
    if (setupDone && !data.engagement?.checklist) recordEngagement("checklist");
  }, [setupDone, data.engagement?.checklist]);
  const subtitle = data.started
    ? t("subStarted")
    : hasRealName
      ? t("subNamedNew")
      : t("subGuestNew");

  return (
    <Sidebar>
      <main className="grid min-h-dvh grid-cols-1 gap-8 px-4 pb-8 pt-20 sm:px-8 xl:grid-cols-[minmax(0,1fr)_280px] xl:px-12">
        <section className="max-w-3xl">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-txt-primary">
            {hasRealName
              ? t("welcomeNamed", { name: data.name })
              : t("welcome")}
          </h1>
          <p className="mt-3 max-w-xl font-body text-body-md leading-7 text-txt-secondary">
            {subtitle}
          </p>

          {!data.started ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <section className={`${cardClass} flex flex-col gap-4`}>
                <div className="flex items-center gap-3">
                  <ModuleIcon>
                    <Rocket className="size-5" />
                  </ModuleIcon>
                  <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                    {t("startTitle")}
                  </h2>
                </div>
                <p className="font-body text-body-md leading-7 text-txt-secondary">
                  {t("startText")}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (startFromZero()) router.push("/mapa");
                  }}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    accentButton,
                    "mt-auto w-full",
                  )}
                >
                  {t("startFromZero")}
                </button>
              </section>

              <section className={`${cardClass} flex flex-col gap-4`}>
                <div className="flex items-center gap-3">
                  <ModuleIcon>
                    <ListChecks className="size-5" />
                  </ModuleIcon>
                  <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                    {t("diagnosticTitle")}
                  </h2>
                </div>
                <p className="font-body text-body-md leading-7 text-txt-secondary">
                  {t("diagnosticText")}
                </p>
                <Link
                  prefetch={true}
                  href="/diagnostico"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    accentButton,
                    "mt-auto w-full",
                  )}
                >
                  {t("diagnosticButton")}
                </Link>
              </section>
            </div>
          ) : (
            <>
              {!setupDone && (
                <section className="mt-8">
                  <div className={cardClass}>
                    <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                      {t("setupTitle")}
                    </h2>
                    <p className="mt-1 font-body text-body-md text-txt-secondary">
                      {t("setupText")}
                    </p>
                    <div className="mt-4 space-y-4">
                      {setupItems.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center gap-4"
                        >
                          {item.complete ? (
                            <CheckCircle2
                              className="size-6 shrink-0 text-green-500"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="size-6 shrink-0 text-blue-400"
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-body text-body-md text-txt-secondary">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {setupDone && (data.engagement?.invites ?? 0) < 5 && (
                <InviteFriends
                  name={data.name}
                  count={data.engagement?.invites ?? 0}
                />
              )}

              {next && (
                <section className="mt-8">
                  <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                    {t("nextTitle")}
                  </h2>
                  <p className="mt-1 mb-4 font-body text-body-md text-txt-secondary">
                    {t("nextText")}
                  </p>
                  <LessonCard
                    lessonId={next.id}
                    title={next.title[locale]}
                    indexInUnit={indexInUnit}
                    totalInUnit={unitLessons.length}
                    status={states[next.id] ?? "available"}
                    ready={next.ready}
                    startHref={`/lecciones/${next.id}`}
                  />
                </section>
              )}

              {!next && !routeComplete(progression, data) && (
                <section className={`${cardClass} mt-8 space-y-3`}>
                  <h2 className="text-xl font-semibold">
                    {locale === "es"
                      ? "Lecciones completas"
                      : "Lessons complete"}
                  </h2>
                  <p className="text-sm text-txt-secondary">
                    {locale === "es"
                      ? "Continúa en tu mapa para completar la unidad y avanzar."
                      : "Continue on your map to complete the unit and advance."}
                  </p>
                  <Link
                    prefetch={true}
                    href="/mapa"
                    className={cn(buttonVariants(), accentButton)}
                  >
                    {locale === "es" ? "Ver mi ruta" : "View my route"}
                  </Link>
                </section>
              )}
              {routeComplete(progression, data) && (
                <section className={`${cardClass} mt-8 flex flex-col gap-4`}>
                  <div className="flex items-center gap-3">
                    <ModuleIcon>
                      <Trophy className="size-5" />
                    </ModuleIcon>
                    <h2 className="font-label text-title-lg font-semibold text-txt-primary">
                      {locale === "es"
                        ? "¿Listo para otro diagnóstico?"
                        : "Ready for another diagnostic?"}
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-txt-secondary">
                    {locale === "es"
                      ? "Completaste tu ruta. Puedes crear una nueva con otro diagnóstico."
                      : "You completed your route. Create a new one with another diagnostic."}
                  </p>
                  <Link
                    prefetch={true}
                    href="/diagnostico?nuevo=1"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      accentButton,
                      "w-full sm:w-auto",
                    )}
                  >
                    {locale === "es" ? "Nuevo diagnóstico" : "New diagnostic"}
                  </Link>
                </section>
              )}
            </>
          )}
        </section>

        <div className="hidden flex-col items-center justify-center gap-5 xl:flex">
          <div className="flex items-end gap-3" aria-hidden="true">
            <span className="mascot-sway inline-flex">
              <Ariadne className="size-20" />
            </span>
            <span className="mascot-bob inline-flex">
              <Yoro className="size-20" />
            </span>
          </div>
          <AriadneLogo className="h-auto w-full max-w-[268px]" />
        </div>
      </main>
    </Sidebar>
  );
}
