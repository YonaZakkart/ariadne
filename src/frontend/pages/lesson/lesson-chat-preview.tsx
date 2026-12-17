import { Send, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Yoro } from "./yoro";

export function LessonChatPreview({
  id,
  context,
  suggestion,
  onClose,
}: {
  id: string;
  context: string;
  suggestion: string;
  onClose: () => void;
}) {
  const t = useTranslations("lessonReader");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <section
      id={id}
      aria-label={t("chatLabel")}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-blue-300/25 bg-bg-secondary"
    >
      <header className="flex items-center justify-between gap-3 border-b border-ink-800 px-5 py-4">
        <div className="min-w-0 space-y-1">
          <p className="text-xs text-txt-tertiary">{t("chatContext")}</p>
          <h2
            ref={heading}
            tabIndex={-1}
            className="text-sm leading-6 text-txt-secondary"
          >
            {context}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("closeChat")}
          className="flex size-11 shrink-0 items-center justify-center rounded-xl text-txt-tertiary hover:bg-ink-800 hover:text-txt-primary"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>
      <div className="m-3 flex flex-col rounded-xl border border-ink-800 bg-ink-950">
        <div
          className="min-h-72 space-y-5 p-4 text-sm leading-6"
          role="log"
          aria-label={t("chatMessages")}
        >
          {messages.length === 0 ? (
            <div className="flex items-end gap-2">
              <p className="min-w-0 flex-1 rounded-2xl rounded-bl-sm border border-ink-800 bg-bg-secondary px-4 py-3 text-txt-secondary">
                {t("chatGreeting")}
              </p>
              <Yoro className="size-9" />
            </div>
          ) : (
            messages.map((message, index) => (
              <p
                key={`${index}-${message}`}
                className="ml-7 whitespace-pre-wrap break-words rounded-2xl rounded-br-sm bg-ink-800 px-4 py-3 text-txt-primary"
              >
                {message}
              </p>
            ))
          )}
        </div>
        <form
          className="space-y-2 border-t border-ink-800 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.trim()) return;
            setMessages((current) => [...current, draft.trim()]);
            setDraft("");
            input.current?.focus();
          }}
        >
          <label htmlFor={`${id}-question`} className="sr-only">
            {t("chatQuestion")}
          </label>
          <textarea
            ref={input}
            id={`${id}-question`}
            rows={3}
            maxLength={2000}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-describedby={`${id}-notice`}
            placeholder={t("chatQuestion")}
            className="w-full resize-y rounded-xl border border-ink-700 bg-bg-secondary p-3 text-sm leading-6 text-txt-primary placeholder:text-txt-tertiary"
          />
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
            <button
              type="button"
              title={suggestion}
              disabled={draft.length > 0}
              aria-hidden={draft.length > 0}
              tabIndex={draft.length > 0 ? -1 : 0}
              onClick={() => {
                setDraft(suggestion);
                input.current?.focus();
              }}
              className={`min-h-11 min-w-0 truncate rounded-lg px-2 text-left text-xs text-blue-300 transition-opacity duration-200 motion-reduce:transition-none ${draft.length > 0 ? "pointer-events-none opacity-0" : "opacity-100 hover:bg-blue-300/10"}`}
            >
              {suggestion}
            </button>
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-400 px-4 text-sm font-semibold text-ink-950 transition-colors hover:bg-blue-300 disabled:bg-ink-800 disabled:text-txt-tertiary"
            >
              <Send aria-hidden="true" className="size-4" />
              {t("chatSend")}
            </button>
          </div>
        </form>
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
