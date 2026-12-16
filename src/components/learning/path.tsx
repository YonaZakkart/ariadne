"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { progression, unitTitles } from "@/content/progression";
import { learningMap, learningRoute } from "@/domain/learning";
import { useLearning } from "@/lib/learning-store";
import { usePreferences } from "@/lib/preferences";
import { LearningFrame, panel } from "./frame";

const colors = {
  handled: "border-green-600",
  necessary: "border-red-500",
  suggested: "border-orange-500",
  available: "border-primary",
  locked: "border-outline",
};
export function LearningPath({ progress = false }: { progress?: boolean }) {
  const t = useTranslations("learning"),
    data = useLearning(),
    { locale } = usePreferences();
  const states = learningMap(progression, data),
    route = learningRoute(progression, data),
    next = route[0];
  return (
    <LearningFrame>
      <h1 className="text-4xl">{t(progress ? "progress" : "map")}</h1>
      {!data.started ? (
        <Link className={buttonVariants()} href="/">
          {t("zero")}
        </Link>
      ) : progress ? (
        <>
          {next ? (
            <section className={`${panel} space-y-5`}>
              <p className="text-primary">
                {unitTitles[locale][next.unit - 1]}
              </p>
              <h2 className="text-3xl">
                {next.id} · {next.title[locale]}
              </h2>
              <p>{next.description[locale]}</p>
              {next.ready ? (
                <div className="flex flex-wrap gap-3">
                  <Link
                    className={buttonVariants()}
                    href={`/lecciones/${next.id}`}
                  >
                    {t("read")}
                  </Link>
                  <Link
                    className={buttonVariants({ variant: "secondary" })}
                    href={`/lecciones/${next.id}/quiz`}
                  >
                    {t("test")}
                  </Link>
                </div>
              ) : (
                <p>{t("soon")}</p>
              )}
            </section>
          ) : (
            <p>{t("done")}</p>
          )}
          <ol className="space-y-3">
            {route.map((l) => (
              <li
                key={l.id}
                className="flex flex-wrap justify-between gap-3 border-b border-outline py-4"
              >
                <span>
                  {l.id} · {l.title[locale]}
                </span>
                <span>{t(states[l.id] ?? "locked")}</span>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <>
          <div className="flex flex-wrap gap-4">
            {Object.entries(colors).map(([state, color]) => (
              <span key={state} className={`border-l-4 px-3 py-2 ${color}`}>
                {t(state)}
              </span>
            ))}
          </div>
          <div className="grid items-start gap-5 md:grid-cols-2">
            {unitTitles[locale].map((title, i) => (
              <section key={title} className={panel}>
                <h2 className="mb-5 text-2xl">
                  {i + 1}. {title}
                </h2>
                <ol className="space-y-4">
                  {progression
                    .filter((l) => l.unit === i + 1)
                    .map((l) => (
                      <li
                        className={`border-l-4 py-2 pl-4 ${colors[states[l.id] ?? "locked"]}`}
                        key={l.id}
                      >
                        <p>
                          {l.id} · {l.title[locale]}
                        </p>
                        <p className="mt-1 text-sm text-on-surface-variant">
                          {t(states[l.id] ?? "locked")}
                        </p>
                        {l.prerequisites.length > 0 && (
                          <p className="mt-1 text-sm text-on-surface-variant">
                            {t("prerequisites")}: {l.prerequisites.join(", ")}
                          </p>
                        )}
                      </li>
                    ))}
                </ol>
              </section>
            ))}
          </div>
          <Link className={buttonVariants()} href="/progreso">
            {t("continue")}
          </Link>
        </>
      )}
    </LearningFrame>
  );
}
