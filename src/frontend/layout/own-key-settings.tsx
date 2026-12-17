"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { saveOwnKey } from "@/frontend/services/own-key";

export function OwnKeySettings() {
  const t = useTranslations("degradation");
  const [key, setKey] = useState("");
  const [message, setMessage] = useState<
    "keySaved" | "keyRemoved" | "keyError" | null
  >(null);
  function save(value: string) {
    if (!saveOwnKey(value)) {
      setMessage("keyError");
      return;
    }
    setKey("");
    setMessage(value ? "keySaved" : "keyRemoved");
  }
  return (
    <section className="flex flex-col gap-2">
      <h3 className="font-label text-label-lg text-on-surface">
        {t("keyTitle")}
      </h3>
      <p className="font-body text-body-sm text-on-surface-variant">
        {t("keyHint")}
      </p>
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
          disabled={!key.trim()}
          onClick={() => save(key)}
        >
          {t("save")}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => save("")}>
          {t("remove")}
        </Button>
      </div>
      {message && (
        <output className="text-sm text-on-surface-variant">
          {t(message)}
        </output>
      )}
    </section>
  );
}
