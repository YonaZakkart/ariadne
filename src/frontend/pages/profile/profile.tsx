"use client";
import {
  BookOpen,
  Camera,
  Check,
  CircleCheck,
  LockKeyhole,
  Pencil,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "@/frontend/components/learning/avatar";
import {
  field,
  LearningFrame,
  panel,
} from "@/frontend/components/learning/frame";
import {
  TitleBadge,
  titleRank,
} from "@/frontend/components/learning/title-badge";
import rankStyles from "@/frontend/components/learning/title-badge.module.css";
import { Button } from "@/frontend/components/ui/button";
import {
  updateProfile,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { progression } from "@/shared/content/progression";
import {
  activityStats,
  learningStats,
  learningTitles,
  simpleTitles,
  unlockedTitles,
} from "@/shared/domain/learning";
export function LearningProfile() {
  const t = useTranslations("learning"),
    data = useLearning(),
    stats = learningStats(data);
  const [name, setName] = useState<string>(),
    [photo, setPhoto] = useState<string>(),
    [error, setError] = useState(""),
    [editing, setEditing] = useState(false),
    [status, setStatus] = useState<"idle" | "reading" | "saved">("idle");
  const { locale } = usePreferences();
  const text = (es: string, en: string) => (locale === "es" ? es : en);
  const [cover, setCover] = useState<string>();
  const [title, setTitle] = useState<string>();
  const [imageTarget, setImageTarget] = useState<"photo" | "cover">("photo");
  const earned = new Set([
    ...(data.earnedTitles ?? []),
    ...unlockedTitles(progression, data),
  ]);
  const activity = activityStats(data);
  const completeCount = stats.completed;
  const imageReader = useRef<FileReader | null>(null);
  useEffect(() => () => imageReader.current?.abort(), []);
  const file = useRef<HTMLInputElement>(null);
  const draftName = name ?? data.name;
  const draftPhoto = photo ?? data.photo;
  const selectedTitle = title ?? data.title;
  const rank = titleRank(selectedTitle);

  function discardChanges() {
    imageReader.current?.abort();
    setCover(undefined);
    setTitle(undefined);
    setName(undefined);
    setPhoto(undefined);
    setError("");
    setStatus("idle");
    setEditing(false);
  }
  return (
    <LearningFrame>
      <h1 className="sr-only">{t("profile")}</h1>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/home"
          className="inline-flex min-h-11 items-center text-sm text-txt-secondary"
        >
          ← {text("Volver a inicio", "Back home")}
        </Link>
        <p className="text-sm text-on-surface-variant">{t("profileIntro")}</p>
      </header>
      <div className="mx-auto max-w-3xl space-y-4">
        <form
          className={`${panel} relative space-y-5 sm:p-7 ${rank ? `${rank.theme} ${rankStyles.panel}` : ""}`}
          onSubmit={(e) => {
            e.preventDefault();
            if (status === "reading") return;
            if (!updateProfile(name ?? data.name, photo, cover, title)) {
              setError("storageError");
              setStatus("idle");
            } else {
              setError("");
              setStatus("saved");
              setEditing(false);
            }
          }}
        >
          <button
            type="button"
            aria-label={t("editProfile")}
            aria-pressed={editing}
            onClick={() => {
              if (editing) {
                discardChanges();
                return;
              }
              setEditing(true);
              setError("");
              setStatus("idle");
            }}
            className="absolute right-5 top-5 z-10 bg-ink-900/90 rounded-lg p-2 text-gold-300 transition-colors hover:bg-ink-800 hover:text-gold-200 focus:outline-none focus:ring-2 focus:ring-gold-500 sm:right-7 sm:top-7"
          >
            <Pencil className="size-5" aria-hidden="true" />
          </button>
          {(cover ?? data.cover) && (
            <div className="-mx-5 -mt-5 h-32 overflow-hidden rounded-t-2xl sm:-mx-7 sm:-mt-7 sm:h-44">
              {/* biome-ignore lint/performance/noImgElement: local user cover */}
              <img
                src={cover ?? data.cover}
                alt={text("Portada del perfil", "Profile cover")}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="flex items-center gap-4 pr-8">
            <Avatar large photo={draftPhoto} name={draftName} />
            <div className="min-w-0">
              <h2
                className={`${rankStyles.name} truncate font-display text-2xl sm:text-3xl`}
              >
                {data.name || "Invitado"}
              </h2>
              <div className="mt-2">
                <TitleBadge id={selectedTitle} locale={locale} />
              </div>
            </div>
          </div>
          {editing ? (
            <div className="space-y-5 border-t border-ink-800 pt-5">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="min-w-0 whitespace-normal px-2 text-xs"
                  disabled={status === "reading"}
                  onClick={() => {
                    setImageTarget("photo");
                    file.current?.click();
                  }}
                >
                  <Camera aria-hidden="true" className="size-4" />
                  {text("Cambiar foto de perfil", "Change profile photo")}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="min-w-0 whitespace-normal px-2 text-xs"
                  disabled={status === "reading"}
                  onClick={() => {
                    setImageTarget("cover");
                    file.current?.click();
                  }}
                >
                  <Camera aria-hidden="true" className="size-4" />
                  {text("Cambiar portada", "Change cover")}
                </Button>
              </div>
              <p className="text-xs text-on-surface-variant">
                {t("photoHelp")}
              </p>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  {t("name")}
                </label>
                <input
                  id="name"
                  className={field}
                  required
                  maxLength={20}
                  value={draftName}
                  onChange={(e) => {
                    setName(e.target.value);
                    setStatus("idle");
                  }}
                />
                <p className="text-right font-mono text-xs text-on-surface-muted">
                  {draftName.length}/20
                </p>
              </div>
              <fieldset className="space-y-3">
                <legend className="text-sm font-medium">
                  {text("Seleccionar título", "Select title")}
                </legend>
                <p className="text-xs text-txt-tertiary">
                  {text(
                    "Selecciona uno. Pulsa el título activo para quitarlo.",
                    "Choose one. Press the selected title again to remove it.",
                  )}
                </p>
                <div className="flex flex-wrap gap-3">
                  {simpleTitles.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!earned.has(item.id)}
                      aria-pressed={selectedTitle === item.id}
                      onClick={() =>
                        setTitle(selectedTitle === item.id ? "" : item.id)
                      }
                      className="min-h-11 rounded-lg border border-ink-700 bg-ink-800 px-4 text-sm text-txt-secondary aria-pressed:border-txt-primary disabled:opacity-40"
                      title={
                        item.id === "new-python"
                          ? text(
                              "Completar Introducción y Conceptos o hacer el diagnóstico",
                              "Complete Introduction and Concepts or take the diagnostic",
                            )
                          : text(
                              "Completar 3 pruebas con 100%",
                              "Complete 3 tests with 100%",
                            )
                      }
                    >
                      {item[locale]}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                  {learningTitles.map((item) => {
                    const itemRank = titleRank(item.id);
                    if (!itemRank) return null;
                    const { Icon } = itemRank;
                    const unlocked = earned.has(item.id);
                    const active = selectedTitle === item.id;
                    const requirement =
                      item.requirement <= 4
                        ? text(
                            `Completar unidad ${item.requirement} y su prueba final`,
                            `Complete unit ${item.requirement} and its final test`,
                          )
                        : text(
                            `Completar la ruta y promediar al menos ${item.requirement}% en pruebas aprobadas`,
                            `Complete the route and average at least ${item.requirement}% on passed tests`,
                          );
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={!unlocked}
                        aria-pressed={active}
                        onClick={() => setTitle(active ? "" : item.id)}
                        className={`${itemRank.theme} ${rankStyles.option}`}
                      >
                        <span
                          aria-hidden="true"
                          className="flex w-full items-center justify-between gap-2"
                        >
                          <Icon className="size-5" />
                          <span className="flex items-center gap-1 font-mono text-[10px] tracking-widest">
                            {itemRank.numeral}
                            {active ? (
                              <Check className="size-3.5" />
                            ) : !unlocked ? (
                              <LockKeyhole className="size-3" />
                            ) : null}
                          </span>
                        </span>
                        <span className="text-sm font-semibold leading-5">
                          {unlocked ? item[locale] : requirement}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className="flex flex-wrap gap-3">
                <Button
                  type="submit"
                  disabled={status === "reading" || !draftName.trim()}
                  className="border-green-500 bg-green-600 text-on-success hover:bg-green-500"
                >
                  {status === "saved" ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : null}
                  {t(
                    status === "reading"
                      ? "saving"
                      : status === "saved"
                        ? "saved"
                        : "save",
                  )}
                </Button>
                <Button type="button" variant="subtle" onClick={discardChanges}>
                  {t("cancel")}
                </Button>
              </div>
            </div>
          ) : null}
          <label htmlFor="photo" className="sr-only">
            {t("photo")}
          </label>
          <input
            ref={file}
            id="photo"
            tabIndex={-1}
            type="file"
            className="sr-only"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              setError("");
              if (
                f.size > 1_000_000 ||
                !["image/png", "image/jpeg", "image/webp"].includes(f.type)
              ) {
                setError("photoError");
                return;
              }
              setStatus("reading");
              const reader = new FileReader();
              imageReader.current = reader;
              reader.onerror = () => {
                setError("photoError");
                setStatus("idle");
              };
              reader.onload = () => {
                if (typeof reader.result === "string") {
                  if (imageTarget === "cover") setCover(reader.result);
                  else setPhoto(reader.result);
                  setStatus("idle");
                }
              };
              reader.readAsDataURL(f);
            }}
          />
          {error && (
            <p
              role="alert"
              className="rounded-lg bg-error-container p-3 text-on-error-container"
            >
              {t(error)}
            </p>
          )}
        </form>
        <section className="border-t border-ink-800 pt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                { key: "completed", icon: BookOpen },
                { key: "passedAverage", icon: CircleCheck },
                { key: "average", icon: CircleCheck },
              ] as const
            ).map(({ key, icon: Icon }) => (
              <article
                className={`${panel} min-h-48 sm:p-7 ${key === "average" ? "sm:col-span-2" : ""}`}
                key={key}
              >
                <Icon
                  className="mb-5 size-8 text-gold-300"
                  aria-hidden="true"
                />
                <p className="font-display text-4xl text-gold-300">
                  {key === "completed" ? completeCount : stats[key]}
                  {key !== "completed" && "%"}
                </p>
                <p className="mt-2 text-sm text-on-surface-variant">{t(key)}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className={`${panel} space-y-5`}
          aria-labelledby="activity-heading"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="activity-heading" className="text-xl font-semibold">
              {text("Registro", "Activity")}
            </h2>
            <p className="text-sm text-accent">
              {text("Racha", "Streak")}: {activity.streak}{" "}
              {text("días", "days")}
            </p>
          </div>
          <p className="text-sm text-txt-secondary">
            {text(
              "Lecciones hechas por ti esta semana. Los temas aprobados por diagnóstico no cuentan aquí.",
              "Lessons you completed this week. Topics passed by diagnostic do not count here.",
            )}
          </p>
          <table className="w-full table-fixed text-center text-xs">
            <caption className="sr-only">
              {text(
                "Lecciones hechas esta semana",
                "Lessons completed this week",
              )}
            </caption>
            <thead className="sr-only">
              <tr>
                {activity.week.map((day, i) => (
                  <th key={day.date} scope="col" className="pb-3 font-normal">
                    {
                      (locale === "es"
                        ? ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
                        : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])[i]
                    }
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {activity.week.map((day) => (
                  <td key={day.date} className="align-bottom">
                    <div className="flex h-32 flex-col justify-end gap-2 px-1">
                      <span>{day.count}</span>
                      <div
                        className="mx-auto w-full max-w-10 rounded-t bg-accent"
                        style={{
                          height: `${Math.max(2, (day.count / Math.max(1, ...activity.week.map((item) => item.count))) * 100)}%`,
                        }}
                      />
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
            <tfoot>
              <tr>
                {activity.week.map((day) => (
                  <td key={day.date} className="pt-2 text-txt-tertiary">
                    {
                      (locale === "es"
                        ? ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
                        : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])[
                        activity.week.indexOf(day)
                      ]
                    }
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </section>
      </div>
    </LearningFrame>
  );
}
