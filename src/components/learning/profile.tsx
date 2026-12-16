"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { learningStats } from "@/domain/learning";
import { updateProfile, useLearning } from "@/lib/learning-store";
import { field, LearningFrame, panel } from "./frame";
export function LearningProfile() {
  const t = useTranslations("learning"),
    data = useLearning(),
    stats = learningStats(data);
  const [name, setName] = useState<string>(),
    [error, setError] = useState("");
  return (
    <LearningFrame>
      <h1 className="text-4xl">{t("profile")}</h1>
      <form
        className={`${panel} space-y-4`}
        onSubmit={(e) => {
          e.preventDefault();
          if (!updateProfile(name ?? data.name)) setError("storageError");
          else setError("");
        }}
      >
        <label htmlFor="name">{t("name")}</label>
        <input
          id="name"
          className={field}
          required
          maxLength={20}
          value={name ?? data.name}
          onChange={(e) => setName(e.target.value)}
        />
        <label className="block" htmlFor="photo">
          {t("photo")}
        </label>
        <input
          id="photo"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            if (
              f.size > 500000 ||
              !["image/png", "image/jpeg", "image/webp"].includes(f.type)
            ) {
              setError("photoError");
              return;
            }
            const reader = new FileReader();
            reader.onload = () => {
              if (
                typeof reader.result === "string" &&
                !updateProfile(name ?? data.name, reader.result)
              )
                setError("storageError");
            };
            reader.readAsDataURL(f);
          }}
        />
        {data.photo && (
          <Image
            unoptimized
            src={data.photo}
            width={80}
            height={80}
            alt={t("profile")}
            className="rounded-full"
          />
        )}
        <Button type="submit">{t("save")}</Button>
        {error && <p role="alert">{t(error)}</p>}
      </form>
      <section className={`${panel} space-y-4`}>
        {(["completed", "passedAverage", "average"] as const).map((key) => (
          <p key={key}>
            {t(key)}: {stats[key]}
            {key === "completed" ? "" : "%"}
          </p>
        ))}
        <p>
          {t("mostAttempts")}:{" "}
          {stats.mostAttempts ? stats.mostAttempts.join(" · ") : "—"}
        </p>
        <p>
          {t("best")}:{" "}
          {stats.best ? `${stats.best.lessonId} · ${stats.best.score}%` : "—"}
        </p>
      </section>
    </LearningFrame>
  );
}
