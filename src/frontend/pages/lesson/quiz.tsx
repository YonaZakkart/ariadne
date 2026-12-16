"use client";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { field, panel } from "@/frontend/components/learning/frame";
import { Button } from "@/frontend/components/ui/button";
import { CodeBlock } from "@/frontend/components/ui/code-block";
import { submitEvaluation } from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import type {
  Confidence,
  Evaluation,
  Question,
} from "@/shared/domain/learning";
export function LearningQuiz({
  questions,
  unit,
  mode,
  lessonId,
  onDone,
}: {
  questions: Question[];
  unit: number;
  mode: Evaluation["mode"];
  lessonId?: string;
  onDone: (e: Evaluation) => void;
}) {
  const t = useTranslations("learning"),
    { locale } = usePreferences();
  const [answers, setAnswers] = useState<
      { value: string; confidence: Confidence }[]
    >([]),
    [value, setValue] = useState(""),
    [confidence, setConfidence] = useState<Confidence>(),
    [error, setError] = useState(false);
  const q = questions[answers.length];
  if (!q) return null;
  function next() {
    if (!q || !confidence) return;
    const nextAnswers = [...answers, { value, confidence }];
    if (nextAnswers.length === questions.length) {
      const result = submitEvaluation(
        questions,
        nextAnswers,
        unit,
        mode,
        lessonId,
      );
      if (result) onDone(result);
      else setError(true);
    } else {
      setAnswers(nextAnswers);
      setValue("");
      setConfidence(undefined);
    }
  }
  return (
    <section className={`${panel} mx-auto max-w-3xl space-y-6`}>
      <p className="text-primary">
        {answers.length + 1} / {questions.length} · {t(q.kind)} · {q.lessonId}
      </p>
      <progress
        className="w-full"
        value={answers.length}
        max={questions.length}
      />
      <h2 className="text-2xl">{q.prompt[locale]}</h2>
      {q.code && <CodeBlock filename="exercise.py" source={q.code} />}
      <fieldset className="space-y-3">
        <legend className="mb-2">{t("answer")}</legend>
        {q.options ? (
          q.options.map((option, i) => (
            <label key={option} className={`${field} flex items-center gap-3`}>
              <input
                type="radio"
                name="answer"
                checked={value === option}
                onChange={() => setValue(option)}
              />
              {locale === "en"
                ? ((q as Question & { optionsEn?: string[] }).optionsEn?.[i] ??
                  option)
                : option}
            </label>
          ))
        ) : (
          <textarea
            aria-label={t("answer")}
            className={`${field} font-mono`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={3}
          />
        )}
      </fieldset>
      <fieldset>
        <legend className="mb-3">{t("confidence")}</legend>
        <div className="flex flex-wrap gap-3">
          {(["guessing", "somewhat", "sure"] as const).map((c) => (
            <Button
              key={c}
              variant={confidence === c ? "primary" : "secondary"}
              aria-pressed={confidence === c}
              onClick={() => setConfidence(c)}
            >
              {t(c)}
            </Button>
          ))}
        </div>
      </fieldset>
      <Button disabled={!value.trim() || !confidence} onClick={next}>
        {t(answers.length + 1 === questions.length ? "finish" : "next")}
      </Button>
      {error && <p role="alert">{t("storageError")}</p>}
    </section>
  );
}
