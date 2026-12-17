import { Send, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

export function AriadneChatMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <path
        d="M31 26a14 14 0 1 0-21 5l-2 6 8-3a14 14 0 0 0 15-8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M13 25V15h14v10h-9v-5h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="13" cy="25" r="2" fill="currentColor" />
      <path d="m30 5 1-3 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="currentColor" />
    </svg>
  );
}

export function LessonChatPreview({
  id,
  context,
  onClose,
}: {
  id: string;
  context: string;
  onClose: () => void;
}) {
  const t = useTranslations("lessonReader");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-accent/25 bg-bg-secondary xl:min-h-[560px]"
    >
      <header className="flex items-center justify-between gap-3 border-b border-ink-800 px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <AriadneChatMark className="size-9 shrink-0 text-accent" />
          <div>
            <h2
              id={`${id}-title`}
              ref={heading}
              tabIndex={-1}
              className="font-display text-2xl font-semibold text-txt-primary"
            >
              {t("chatTitle")}
            </h2>
            <p className="text-xs text-txt-tertiary">{t("chatPreview")}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("closeChat")}
          className="flex size-11 shrink-0 items-center justify-center rounded-xl text-txt-tertiary transition-colors hover:bg-ink-800 hover:text-txt-primary"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>
      <div className="space-y-6 p-5 xl:flex-1">
        <div className="space-y-2 border-l-2 border-accent/50 pl-3">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {t("chatContext")}
          </p>
          <p className="text-sm leading-6 text-txt-secondary">{context}</p>
        </div>
        <div className="rounded-xl rounded-tl-sm border border-ink-800 bg-ink-950 p-4">
          <p className="text-sm leading-7 text-txt-secondary">
            {t("chatGreeting")}
          </p>
        </div>
      </div>
      <div className="space-y-3 border-t border-ink-800 p-5">
        <label
          htmlFor={`${id}-question`}
          className="block text-sm text-txt-secondary"
        >
          {t("chatQuestion")}
        </label>
        <textarea
          id={`${id}-question`}
          rows={3}
          maxLength={2000}
          aria-describedby={`${id}-notice`}
          placeholder={t("chatPlaceholder")}
          className="w-full resize-y rounded-xl border border-ink-700 bg-ink-950 p-3 text-sm leading-6 text-txt-primary placeholder:text-txt-tertiary"
        />
        <div className="flex justify-end">
          <button
            type="button"
            disabled
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-ink-800 px-4 text-sm text-txt-tertiary"
          >
            <Send aria-hidden="true" className="size-4" />
            {t("chatSend")}
          </button>
        </div>
        <p id={`${id}-notice`} className="text-xs leading-5 text-txt-tertiary">
          {t("chatNotice")}
        </p>
      </div>
    </section>
  );
}
