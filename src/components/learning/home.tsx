"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { progression, unitTitles } from "@/content/progression";
import {
  startFromZero,
  updateProfile,
  useLearning,
} from "@/lib/learning-store";
import { usePreferences } from "@/lib/preferences";
import { field, LearningFrame, panel } from "./frame";
export function LearningHome() {
  const t = useTranslations("learning"),
    data = useLearning(),
    { locale } = usePreferences(),
    router = useRouter();
  const [choice, setChoice] = useState<"zero" | "diagnostic" | null>(null),
    [name, setName] = useState(""),
    [error, setError] = useState(false),
    [greeting, setGreeting] = useState("welcome");
  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 6 || h >= 21 ? "night" : h < 12 ? "morning" : "welcome");
  }, []);
  function start() {
    if (!name.trim()) return;
    if (!updateProfile(name) || (choice === "zero" && !startFromZero())) {
      setError(true);
      return;
    }
    router.push(choice === "zero" ? "/progreso" : "/diagnostico");
  }
  return (
    <LearningFrame landing>
      <section className="max-w-3xl space-y-6 py-8">
        <p className="font-mono text-primary">Python · Ariadne</p>
        <h1 className="font-display text-4xl leading-tight sm:text-6xl">
          {data.name ? `${t(greeting)}, ${data.name}.` : t("title")}
        </h1>
        <p className="text-xl text-on-surface-variant">
          {data.name ? t("local") : t("intro")}
        </p>
        <div className="flex flex-wrap gap-3">
          {data.name ? (
            <>
              <Link className={buttonVariants()} href="/progreso">
                {t("continue")}
              </Link>
              <Link
                className={buttonVariants({ variant: "secondary" })}
                href="/mapa"
              >
                {t("map")}
              </Link>
              <Link
                className={buttonVariants({ variant: "secondary" })}
                href="/diagnostico"
              >
                {t("diagnostic")}
              </Link>
            </>
          ) : (
            <>
              <Button onClick={() => setChoice("diagnostic")}>
                {t("diagnostic")}
              </Button>
              <Button variant="secondary" onClick={() => setChoice("zero")}>
                {t("zero")}
              </Button>
            </>
          )}
        </div>
        {choice && (
          <form
            className={`${panel} space-y-4`}
            onSubmit={(e) => {
              e.preventDefault();
              start();
            }}
          >
            <label className="block" htmlFor="profile-name">
              {t("name")}
            </label>
            <input
              id="profile-name"
              className={field}
              maxLength={20}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button type="submit">{t("save")}</Button>
            {error && <p role="alert">{t("storageError")}</p>}
          </form>
        )}
      </section>
      {!data.name && (
        <>
          <section className={panel}>
            <h2 className="text-2xl">{t("how")}</h2>
            <p className="mt-4">{t("howText")}</p>
          </section>
          <section className="space-y-5">
            <h2 className="text-3xl">{t("catalog")}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {unitTitles[locale].map((title, i) => (
                <div key={title} className={panel}>
                  <h3 className="mb-4 text-xl">
                    {i + 1}. {title}
                  </h3>
                  <ol className="space-y-3">
                    {progression
                      .filter((l) => l.unit === i + 1)
                      .map((l) => (
                        <li key={l.id}>
                          {l.id} · {l.title[locale]}
                        </li>
                      ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </LearningFrame>
  );
}
