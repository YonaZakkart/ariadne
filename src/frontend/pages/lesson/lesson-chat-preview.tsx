import { Send, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Yoro } from "./yoro";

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
  const [variant, setVariant] = useState<"a" | "b">("a");
  const [sample, setSample] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-accent/25 bg-bg-secondary"
    >
      <header className="flex items-center justify-between gap-3 border-b border-ink-800 px-5 py-3">
        <div className="flex items-center gap-3">
          <Yoro className="size-10" />
          <h2
            id={`${id}-title`}
            ref={heading}
            tabIndex={-1}
            className="font-display text-2xl font-semibold text-txt-primary"
          >
            Yoro
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("closeChat")}
          className="flex size-11 items-center justify-center rounded-xl text-txt-tertiary hover:bg-ink-800 hover:text-txt-primary"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>
      <div className="space-y-1 border-b border-ink-800 px-5 py-4">
        <p className="text-xs text-txt-tertiary">{t("chatContext")}</p>
        <p className="text-sm leading-6 text-txt-secondary">{context}</p>
      </div>
      <div className="flex items-center justify-between gap-2 px-5 py-3">
        <button
          type="button"
          aria-pressed={sample}
          onClick={() => setSample((value) => !value)}
          className="min-h-11 text-left text-xs text-txt-tertiary hover:text-txt-primary"
        >
          {t(sample ? "chatHideSample" : "chatShowSample")}
        </button>
        <fieldset className="flex gap-1">
          <legend className="sr-only">{t("chatVariants")}</legend>
          {(["a", "b"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={variant === item}
              onClick={() => setVariant(item)}
              className={`min-h-11 min-w-11 rounded-xl border px-3 text-xs ${variant === item ? "border-accent/60 bg-accent/10 text-accent" : "border-ink-800 text-txt-secondary"}`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </fieldset>
      </div>
      <div className="m-3 mt-0 flex flex-col rounded-xl border border-ink-800 bg-ink-950">
        <div className="min-h-72 space-y-5 p-4 text-sm leading-6">
          {!sample ? (
            <p className="text-txt-tertiary">{t("chatGreeting")}</p>
          ) : (
            <>
              <div className="ml-7 rounded-2xl rounded-br-sm bg-ink-800 px-4 py-3 text-txt-primary">
                {t("chatSampleQuestion")}
              </div>
              <div className="flex items-end gap-2">
                {variant === "a" && <Yoro className="size-9" />}
                <p className="rounded-2xl rounded-bl-sm border border-ink-800 bg-bg-secondary px-4 py-3 text-txt-secondary">
                  {t("chatSampleAnswer")}
                </p>
              </div>
              <div className="ml-7 rounded-2xl rounded-br-sm bg-ink-800 px-4 py-3 text-txt-primary">
                {t("chatSampleFollowup")}
              </div>
              <div className="flex items-end gap-2">
                {variant === "a" && <Yoro className="size-9" />}
                <p className="rounded-2xl rounded-bl-sm border border-ink-800 bg-bg-secondary px-4 py-3 text-txt-secondary">
                  {t("chatSampleReply")}
                </p>
                {variant === "b" && <Yoro className="size-9" />}
              </div>
            </>
          )}
        </div>
        <div className="space-y-3 border-t border-ink-800 p-4">
          <label htmlFor={`${id}-question`} className="sr-only">
            {t("chatQuestion")}
          </label>
          <textarea
            id={`${id}-question`}
            rows={3}
            maxLength={2000}
            aria-describedby={`${id}-notice`}
            placeholder={t("chatPlaceholder")}
            className="w-full resize-y rounded-xl border border-ink-700 bg-bg-secondary p-3 text-sm leading-6 text-txt-primary placeholder:text-txt-tertiary"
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
        </div>
      </div>
      <p
        id={`${id}-notice`}
        className="px-5 pb-4 text-xs leading-5 text-txt-tertiary"
      >
        {t("chatNotice")}
      </p>
    </section>
  );
}
