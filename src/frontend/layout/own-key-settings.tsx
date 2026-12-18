"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import {
  hasOwnKey,
  saveOwnKey,
  validateOwnKey,
} from "@/frontend/services/own-key";

export function OwnKeySettings() {
  const t = useTranslations("degradation");
  const [key, setKey] = useState("");
  const [saved, setSaved] = useState(false);
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState<
    "keyChecking" | "keySaved" | "keyRemoved" | "keyError" | "keyInvalid" | null
  >(null);
  useEffect(() => {
    setSaved(hasOwnKey());
  }, []);
  async function save(value: string) {
    const candidate = value.trim();
    if (candidate) {
      setChecking(true);
      setMessage("keyChecking");
      const connected = await validateOwnKey(candidate);
      setChecking(false);
      if (!connected) {
        setMessage("keyInvalid");
        return;
      }
    }
    if (!saveOwnKey(candidate)) {
      setMessage("keyError");
      return;
    }
    setKey("");
    setSaved(Boolean(candidate));
    setMessage(candidate ? "keySaved" : "keyRemoved");
  }
  return (
    <section className="flex flex-col gap-2">
      <h3 className="font-label text-label-lg text-on-surface">
        {t("keyTitle")}
      </h3>
      {saved && !message && (
        <p className="font-body text-body-sm text-green-300">
          {t("keySavedTab")}
        </p>
      )}
      <Input
        label={t("keyLabel")}
        type="password"
        autoComplete="off"
        spellCheck={false}
        value={key}
        onChange={(event) => setKey(event.target.value)}
        maxLength={256}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={!key.trim() || checking}
          onClick={() => void save(key)}
        >
          {t("save")}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          disabled={checking}
          onClick={() => void save("")}
        >
          {t("remove")}
        </Button>
      </div>
      {message && (
        <output className="text-sm text-on-surface-variant">
          {t(message)}
        </output>
      )}
      <details className="group">
        <summary className="min-h-11 cursor-pointer list-none font-label text-label-lg text-blue-300 hover:text-blue-200">
          {t("keyHowTitle")}
        </summary>
        <div className="flex flex-col gap-2 pt-1">
          <p className="font-body text-body-sm text-on-surface-variant">
            {t("keyHint")}
          </p>
          <ol className="list-decimal space-y-1 pl-5 font-body text-body-sm text-on-surface-variant">
            <li>
              {t("keyStepAccount")}{" "}
              <a
                href="https://console.groq.com/keys"
                target="_blank"
                rel="noreferrer"
                className="text-blue-300 underline hover:text-blue-200"
              >
                {t("keyGroqLink")}
              </a>
              .
            </li>
            <li>{t("keyStepCreate")}</li>
            <li>{t("keyStepName")}</li>
            <li>{t("keyStepCopy")}</li>
          </ol>
        </div>
      </details>
    </section>
  );
}
