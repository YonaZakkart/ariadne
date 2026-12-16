"use client";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Avatar } from "@/frontend/components/learning/avatar";
import {
  field,
  LearningFrame,
  panel,
} from "@/frontend/components/learning/frame";
import { Button, buttonVariants } from "@/frontend/components/ui/button";
import { SiteFooter } from "@/frontend/layout/site-chrome";
import { ThreadMotif } from "@/frontend/layout/thread-motif";
import {
  startFromZero,
  updateProfile,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { progression, unitTitles } from "@/shared/content/progression";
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
      <section className="learning-reveal grid items-center gap-10 py-8 lg:grid-cols-[1.3fr_1fr] lg:py-16">
        <div className="space-y-7">
          <p className="font-mono text-xs tracking-[0.2em] text-primary">
            {data.name ? t("home") : t("heroLabel")}
          </p>
          <h1 className="text-balance font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            {data.name ? (
              t(greeting)
            ) : (
              <>
                {t("heroLead")}
                <br />
                <span className="text-primary">{t("heroAccent")}</span>
              </>
            )}
          </h1>
          {data.name ? (
            <Link
              href="/perfil"
              className="inline-flex items-center gap-3 rounded-xl p-2 pr-5 transition-colors hover:bg-surface-elevated"
            >
              <Avatar photo={data.photo} name={data.name} />
              <span>
                <span className="block text-lg font-medium">{data.name}</span>
                <span className="text-sm text-on-surface-variant">
                  {t("identity")}
                </span>
              </span>
            </Link>
          ) : (
            <p className="max-w-xl text-lg leading-8 text-on-surface-variant">
              {t("heroDescription")}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            {data.name ? (
              <>
                <Link className={buttonVariants()} href="/progreso">
                  {t("continue")}
                  <ArrowRight aria-hidden="true" className="size-4" />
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
                <Button onClick={() => setChoice("diagnostic")} size="lg">
                  {t("diagnostic")}
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setChoice("zero")}
                >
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
        </div>
        <div className="relative mx-auto w-full max-w-sm py-6">
          <div className="absolute inset-6 rounded-full border border-outline" />
          <ThreadMotif className="learning-thread relative w-full" />
          <p className="mt-5 text-center font-mono text-xs uppercase tracking-[0.2em] text-on-surface-muted">
            {t("yourPace")}
          </p>
        </div>
      </section>
      {!data.name && (
        <>
          <section className="space-y-8 border-y border-outline py-12">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <h2 className="font-display text-4xl">{t("how")}</h2>
              <div className="flex gap-8 text-on-surface-variant">
                <span>
                  <strong className="mr-2 text-2xl text-primary">04</strong>
                  {t("units")}
                </span>
                <span>
                  <strong className="mr-2 text-2xl text-primary">41</strong>
                  {t("lessons")}
                </span>
              </div>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[Compass, BookOpen, Sparkles].map((Icon, i) => (
                <article
                  key={i === 0 ? "start" : i === 1 ? "learn" : "advance"}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="size-6 text-primary" aria-hidden="true" />
                    <span className="font-mono text-sm text-on-surface-muted">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-xl">{t(`step${i + 1}`)}</h3>
                  <p className="leading-7 text-on-surface-variant">
                    {t(`step${i + 1}Text`)}
                  </p>
                </article>
              ))}
            </div>
          </section>
          <section className="space-y-5">
            <p className="mt-14 font-mono text-xs uppercase tracking-widest text-primary">
              {t("catalog")}
            </p>
            <h2 className="max-w-xl font-display text-4xl sm:text-5xl">
              {t("journey")}
            </h2>
            <p className="max-w-2xl leading-7 text-on-surface-variant">
              {t("journeyText")}
            </p>
            <div className="grid items-start gap-5 md:grid-cols-2">
              {unitTitles[locale].map((title, i) => (
                <details
                  key={title}
                  className={`${panel} group`}
                  open={i === 0}
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4">
                    <span>
                      <span className="mb-2 block font-mono text-xs text-primary">
                        0{i + 1} /{" "}
                        {progression.filter((l) => l.unit === i + 1).length}{" "}
                        {t("lessons")}
                      </span>
                      <span className="block font-display text-2xl">
                        {title}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 transition-transform group-open:rotate-90"
                    />
                  </summary>
                  <ol className="mt-5 space-y-3 border-t border-outline pt-5 text-sm text-on-surface-variant">
                    {progression
                      .filter((l) => l.unit === i + 1)
                      .map((l) => (
                        <li key={l.id}>
                          {l.id} · {l.title[locale]}
                        </li>
                      ))}
                  </ol>
                </details>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border border-primary/30 bg-primary-container px-6 py-12 text-center sm:px-12">
            <h2 className="font-display text-4xl text-on-primary-container">
              {t("readyTitle")}
            </h2>
            <p className="mx-auto mb-6 mt-4 max-w-xl text-on-primary-container">
              {t("readyText")}
            </p>
            <Button
              onClick={() => {
                setChoice("diagnostic");
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
            >
              {t("diagnostic")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </section>
          <SiteFooter />
        </>
      )}
    </LearningFrame>
  );
}
