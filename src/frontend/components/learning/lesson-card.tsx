"use client";

import {
  ArrowRight,
  BookOpen,
  CircleAlert,
  FileText,
  LockKeyhole,
  MoreHorizontal,
  Redo2,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { LearningStatus } from "@/shared/domain/learning";

interface LessonCardProps {
  lessonId: string;
  title: string;
  indexInUnit: number;
  totalInUnit: number;
  status: LearningStatus;
  ready?: boolean;
  startHref?: string;
}

const statusConfig = {
  available: { color: "text-blue-400", Icon: ArrowRight },
  suggested: { color: "text-orange-400", Icon: Redo2 },
  handled: { color: "text-success", Icon: Redo2 },
  necessary: { color: "text-danger", Icon: CircleAlert },
  locked: { color: "text-txt-tertiary", Icon: LockKeyhole },
} as const;

export function LessonCard({
  lessonId,
  title,
  indexInUnit,
  totalInUnit,
  status,
  ready = true,
  startHref,
}: LessonCardProps) {
  const t = useTranslations("learning");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isLocked = status === "locked" || !ready;
  const { color, Icon } = isLocked ? statusConfig.locked : statusConfig[status];
  const label = isLocked
    ? t("cardLocked")
    : status === "available"
      ? t("cardStart")
      : status === "necessary"
        ? t("cardNecessary")
        : t("cardReview");

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [menuOpen]);

  return (
    <article
      className={`relative rounded-2xl bg-ink-900 p-5 transition-colors ${
        isLocked ? "opacity-75" : "hover:bg-ink-900/90"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-label text-label-lg font-semibold text-txt-primary">
            {title}
          </h3>
          <p className="mt-1.5 font-body text-body-sm text-txt-secondary">
            {t("lessonOf", { current: indexInUnit, total: totalInUnit })}
          </p>
        </div>

        {!isLocked && (
          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-label={t("cardOptions", { title })}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex size-8 items-center justify-center rounded-lg text-txt-tertiary transition-colors hover:bg-ink-800 hover:text-txt-primary"
            >
              <MoreHorizontal className="size-5" aria-hidden="true" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-9 z-20 w-48 rounded-xl border border-ink-700 bg-ink-800 p-1.5 shadow-xl"
              >
                <Link
                  prefetch={true}
                  role="menuitem"
                  href={`/lecciones/${lessonId}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-txt-primary transition-colors hover:bg-ink-700"
                >
                  <BookOpen
                    className="size-4 text-txt-secondary"
                    aria-hidden="true"
                  />
                  {t("cardStartLesson")}
                </Link>
                <Link
                  prefetch={true}
                  role="menuitem"
                  href={`/lecciones/${lessonId}/quiz`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-txt-primary transition-colors hover:bg-ink-700"
                >
                  <FileText
                    className="size-4 text-txt-secondary"
                    aria-hidden="true"
                  />
                  {t("cardTakeExam")}
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4">
        {isLocked ? (
          <span
            className={`inline-flex items-center gap-2 font-label text-label-md font-semibold tracking-wide ${color}`}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </span>
        ) : (
          <Link
            prefetch={true}
            href={startHref ?? `/mapa/${lessonId}`}
            className={`inline-flex items-center gap-2 font-label text-label-md font-semibold tracking-wide transition-opacity hover:opacity-80 ${color}`}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </Link>
        )}
      </div>
    </article>
  );
}
