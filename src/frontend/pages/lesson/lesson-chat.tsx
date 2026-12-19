import { Send, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ChatMarkdown } from "@/frontend/components/ui/chat-markdown";
import { askYoro } from "@/frontend/services/yoro";
import { recordEngagement } from "@/frontend/shared/stores/learning-store";
import {
  enterLessonChat,
  saveLessonChat,
} from "@/frontend/shared/stores/lesson-chat-storage";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { yoroCopy } from "@/shared/content/yoro-copy";
import type { YoroMessage } from "@/shared/contracts/yoro";
import { Yoro } from "./yoro";

export function LessonChat({
  id,
  context,
  lessonId,
  page,
  suggestion,
  onClose,
}: {
  id: string;
  context: string;
  lessonId: string;
  page: number;
  suggestion: string;
  onClose: () => void;
}) {
  const t = useTranslations("lessonReader");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<YoroMessage[]>([]);
  const [pending, setPending] = useState(false);
  const [limited, setLimited] = useState(false);
  const { locale, plainLanguage } = usePreferences();
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    const saved = enterLessonChat(lessonId);
    setMessages(saved.messages);
    setDraft(saved.draft);
    setRestored(true);
  }, [lessonId]);
  useEffect(() => {
    if (restored) saveLessonChat({ lessonId, messages, draft });
  }, [restored, lessonId, messages, draft]);
  const active = useRef<AbortController | null>(null);
  const transcript = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if ((messages.length || pending) && transcript.current) {
      transcript.current.scrollTop = transcript.current.scrollHeight;
    }
  }, [messages, pending]);
  useEffect(() => () => active.current?.abort(), []);
  async function send() {
    if (!draft.trim() || pending || limited) return;
    const message = draft.trim();
    recordEngagement("yoro");
    const history = messages.slice(-6).map((message) => ({
      ...message,
      content: message.content.slice(0, 800),
    }));
    const controller = new AbortController();
    active.current = controller;
    const timer = setTimeout(() => controller.abort(), 35000);
    setPending(true);
    setMessages((current) => [
      ...current.slice(-19),
      { role: "user", content: message },
    ]);
    setDraft("");
    try {
      const result = await askYoro(
        {
          lessonId,
          page,
          message,
          history,
          locale,
          plainLanguage: !!plainLanguage,
        },
        controller.signal,
      );
      if (!controller.signal.aborted) {
        if (result.status === "limit") setLimited(true);
        setMessages((current) => [
          ...current.slice(-19),
          { role: "assistant", content: result.reply },
        ]);
      }
    } catch {
      if (active.current === controller)
        setMessages((current) => [
          ...current.slice(-19),
          { role: "assistant", content: yoroCopy[locale].unavailable },
        ]);
    } finally {
      clearTimeout(timer);
      if (active.current === controller) {
        setPending(false);
        active.current = null;
      }
    }
  }
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <section
      id={id}
      aria-label={t("chatLabel")}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-yoro-outline/40 bg-bg-secondary"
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
          className="max-h-[32rem] min-h-72 space-y-5 overflow-y-auto p-4 text-sm leading-6"
          ref={transcript}
          role="log"
          aria-label={t("chatMessages")}
          aria-busy={pending}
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
              <div
                key={`${index}-${message.role}`}
                className={`whitespace-pre-wrap break-words rounded-2xl px-4 py-3 ${message.role === "user" ? "ml-7 rounded-br-sm bg-ink-800 text-txt-primary" : "mr-7 rounded-bl-sm border border-yoro-outline/40 bg-bg-secondary text-txt-secondary"}`}
              >
                {message.role === "assistant" ? (
                  <ChatMarkdown>{message.content}</ChatMarkdown>
                ) : (
                  message.content
                )}
              </div>
            ))
          )}
          {pending && (
            <output
              className="flex items-end gap-2"
              aria-label={t("chatThinking")}
            >
              <p
                aria-hidden="true"
                className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-yoro-outline/40 bg-bg-secondary px-4 py-3"
              >
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    style={{ animationDelay: `${delay}ms` }}
                    className="size-1.5 animate-bounce rounded-full bg-blue-300 motion-reduce:animate-none"
                  />
                ))}
              </p>
              <Yoro className="size-9" />
            </output>
          )}
        </div>
        {limited && (
          <p
            role="alert"
            className="border-t border-ink-800 px-4 py-3 text-sm leading-6 text-gold-300"
          >
            {t("chatLimitKey")}
          </p>
        )}
        <form
          className="space-y-2 border-t border-ink-800 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            void send();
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
            disabled={limited}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={t("chatQuestion")}
            className="w-full resize-y rounded-xl border border-ink-700 bg-bg-secondary p-3 text-sm leading-6 text-txt-primary placeholder:text-txt-tertiary"
          />
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
            <button
              type="button"
              title={suggestion}
              disabled={draft.length > 0 || limited}
              aria-hidden={draft.length > 0 || limited}
              tabIndex={draft.length > 0 || limited ? -1 : 0}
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
              disabled={!draft.trim() || pending || limited}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-400 px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-blue-300 disabled:bg-ink-800 disabled:text-txt-tertiary"
            >
              <Send aria-hidden="true" className="size-4" />
              {t("chatSend")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
