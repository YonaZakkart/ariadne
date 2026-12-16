"use client";
import {
  Award,
  BookOpen,
  Camera,
  ChartNoAxesCombined,
  Check,
  RotateCcw,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Avatar } from "@/frontend/components/learning/avatar";
import {
  field,
  LearningFrame,
  panel,
} from "@/frontend/components/learning/frame";
import { Button } from "@/frontend/components/ui/button";
import {
  updateProfile,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import { learningStats } from "@/shared/domain/learning";
export function LearningProfile() {
  const t = useTranslations("learning"),
    data = useLearning(),
    stats = learningStats(data);
  const [name, setName] = useState<string>(),
    [photo, setPhoto] = useState<string>(),
    [error, setError] = useState(""),
    [status, setStatus] = useState<"idle" | "reading" | "saved">("idle");
  const file = useRef<HTMLInputElement>(null);
  return (
    <LearningFrame>
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          {t("identity")}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl">{t("profile")}</h1>
        <p className="text-on-surface-variant">{t("profileIntro")}</p>
      </header>
      <div className="grid items-start gap-6 xl:grid-cols-[1fr_1.2fr]">
        <form
          className={`${panel} space-y-6`}
          onSubmit={(e) => {
            e.preventDefault();
            if (!updateProfile(name ?? data.name, photo)) {
              setError("storageError");
              setStatus("idle");
            } else {
              setError("");
              setStatus("saved");
            }
          }}
        >
          <h2 className="text-xl font-medium">{t("editProfile")}</h2>
          <div className="flex flex-wrap items-center gap-5 border-y border-outline py-6">
            <Avatar
              large
              photo={photo ?? data.photo}
              name={name ?? data.name}
            />
            <div className="min-w-[160px] flex-1 space-y-3">
              <Button
                variant="secondary"
                onClick={() => file.current?.click()}
                disabled={status === "reading"}
              >
                <Camera aria-hidden="true" className="size-4" />
                {t("changePhoto")}
              </Button>
              <p className="max-w-xs text-sm leading-6 text-on-surface-variant">
                {t("photoHelp")}
              </p>
            </div>
          </div>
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
              if (!f) return;
              setError("");
              if (
                f.size > 500000 ||
                !["image/png", "image/jpeg", "image/webp"].includes(f.type)
              ) {
                setError("photoError");
                return;
              }
              setStatus("reading");
              const reader = new FileReader();
              reader.onerror = () => {
                setError("photoError");
                setStatus("idle");
              };
              reader.onload = () => {
                if (typeof reader.result === "string") {
                  setPhoto(reader.result);
                  setStatus("idle");
                }
              };
              reader.readAsDataURL(f);
            }}
          />
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              {t("name")}
            </label>
            <input
              id="name"
              className={field}
              required
              maxLength={20}
              value={name ?? data.name}
              onChange={(e) => {
                setName(e.target.value);
                setStatus("idle");
              }}
            />
            <p className="text-right font-mono text-xs text-on-surface-muted">
              {(name ?? data.name).length}/20
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button
              type="submit"
              disabled={status === "reading" || !(name ?? data.name).trim()}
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
            <output className="text-sm text-on-surface-variant">
              {status === "saved" ? t("local") : ""}
            </output>
          </div>
          {error && (
            <p
              role="alert"
              className="rounded-lg bg-error-container p-3 text-on-error-container"
            >
              {t(error)}
            </p>
          )}
        </form>
        <section className="space-y-5">
          <h2 className="text-xl font-medium">{t("statistics")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                { key: "completed", icon: BookOpen },
                { key: "passedAverage", icon: Award },
                { key: "average", icon: ChartNoAxesCombined },
              ] as const
            ).map(({ key, icon: Icon }) => (
              <article className={panel} key={key}>
                <Icon className="mb-5 size-5 text-primary" aria-hidden="true" />
                <p className="font-display text-4xl">
                  {stats[key]}
                  {key === "completed" ? (
                    <span className="text-xl text-on-surface-muted"> / 41</span>
                  ) : (
                    "%"
                  )}
                </p>
                <p className="mt-2 text-sm text-on-surface-variant">{t(key)}</p>
              </article>
            ))}
          </div>
          <div className={`${panel} space-y-6`}>
            {[
              {
                key: "mostAttempts",
                icon: RotateCcw,
                value: stats.mostAttempts
                  ? stats.mostAttempts.join(" · ")
                  : t("empty"),
              },
              {
                key: "best",
                icon: Award,
                value: stats.best
                  ? `${stats.best.lessonId} · ${stats.best.score}%`
                  : t("empty"),
              },
            ].map(({ key, icon: Icon, value }) => (
              <div key={key} className="flex gap-4">
                <Icon
                  className="mt-1 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm text-on-surface-variant">{t(key)}</h3>
                  <p className="mt-1 font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </LearningFrame>
  );
}
