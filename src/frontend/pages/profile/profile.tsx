"use client";
import { BookOpen, Camera, Check, CircleCheck, Pencil } from "lucide-react";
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
    [editing, setEditing] = useState(false),
    [status, setStatus] = useState<"idle" | "reading" | "saved">("idle");
  const file = useRef<HTMLInputElement>(null);
  const draftName = name ?? data.name;
  const draftPhoto = photo ?? data.photo;

  function discardChanges() {
    setName(undefined);
    setPhoto(undefined);
    setError("");
    setStatus("idle");
    setEditing(false);
  }
  return (
    <LearningFrame>
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl">{t("profile")}</h1>
        <p className="text-on-surface-variant">{t("profileIntro")}</p>
      </header>
      <div className="mx-auto max-w-3xl space-y-4">
        <form
          className={`${panel} relative space-y-5 sm:p-7`}
          onSubmit={(e) => {
            e.preventDefault();
            if (!updateProfile(name ?? data.name, photo)) {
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
              setEditing((value) => !value);
              setError("");
              setStatus("idle");
            }}
            className="absolute right-5 top-5 rounded-lg p-2 text-gold-300 transition-colors hover:bg-ink-800 hover:text-gold-200 focus:outline-none focus:ring-2 focus:ring-gold-500 sm:right-7 sm:top-7"
          >
            <Pencil className="size-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-5 pr-12">
            <Avatar large photo={draftPhoto} name={draftName} />
            <div className="min-w-0">
              <h2 className="truncate font-display text-2xl text-gold-300 sm:text-3xl">
                {data.name || "Invitado"}
              </h2>
              <p className="text-lg text-txt-primary">Python Professional</p>
            </div>
          </div>
          {editing ? (
            <div className="space-y-5 border-t border-ink-800 pt-5">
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
              <Button
                type="button"
                variant="secondary"
                onClick={() => file.current?.click()}
                disabled={status === "reading"}
              >
                <Camera aria-hidden="true" className="size-4 text-gold-300" />
                {t("changePhoto")}
              </Button>
              <p className="text-sm text-on-surface-variant">
                {t("photoHelp")}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  type="submit"
                  disabled={status === "reading" || !draftName.trim()}
                  className="border-green-500 bg-green-600 text-white hover:bg-green-500"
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
              if (!f) return;
              setError("");
              if (
                f.size > 2_500_000 ||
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
        </section>
      </div>
    </LearningFrame>
  );
}
