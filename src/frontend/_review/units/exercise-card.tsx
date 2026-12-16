"use client";

import { Check, Circle, X } from "lucide-react";
import { type FormEvent, type ReactNode, useId, useState } from "react";

import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/frontend/components/ui/card";
import { CodeBlock } from "@/frontend/components/ui/code-block";
import { RichText } from "@/frontend/components/ui/rich-text";
import { useUiCopy } from "@/frontend/shared/lib/ui-copy";
import type {
  AttemptResponse,
  PublicExercise,
} from "@/shared/contracts/api-contract";

function ExercisePrompt({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const fencedCode = /```(?:python)?\r?\n([\s\S]*?)```/g;
  let cursor = 0;
  let key = 0;

  for (const match of text.matchAll(fencedCode)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      nodes.push(
        <p key={key} className="whitespace-pre-wrap text-body-md">
          <RichText text={text.slice(cursor, start).trim()} />
        </p>,
      );
      key += 1;
    }
    nodes.push(
      <CodeBlock
        key={key}
        filename="exercise.py"
        meta="Python"
        source={(match[1] ?? "").trim()}
      />,
    );
    key += 1;
    cursor = start + match[0].length;
  }

  if (cursor < text.length) {
    nodes.push(
      <p key={key} className="whitespace-pre-wrap text-body-md">
        <RichText text={text.slice(cursor).trim()} />
      </p>,
    );
  }

  return <div className="flex flex-col gap-3">{nodes}</div>;
}

export function ExerciseCard({
  exercise,
  index,
  total,
  result,
  pending,
  error,
  onSubmit,
  onNext,
}: {
  exercise: PublicExercise;
  index: number;
  total: number;
  result: AttemptResponse | null;
  pending: boolean;
  error: string | null;
  onSubmit: (input: { answer: string; confidence: "high" | "low" }) => void;
  onNext?: () => void;
}) {
  const copy = useUiCopy();
  const id = useId();
  const [answer, setAnswer] = useState("");
  const [confidence, setConfidence] = useState<"high" | "low" | null>(null);
  const canSubmit = answer.trim().length > 0 && confidence !== null && !pending;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || !confidence) return;
    onSubmit({ answer: answer.trim(), confidence });
  }

  return (
    <Card
      aria-labelledby={`${id}-title`}
      className="flex min-h-[28rem] flex-col overflow-hidden"
    >
      <CardHeader className="border-b border-outline">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle id={`${id}-title`} className="text-lg">
            {copy.unit.exercise} {index + 1} / {total}
          </CardTitle>
          <Badge variant="neutral">{copy.unit.formats[exercise.format]}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5 pt-5">
        <ExercisePrompt text={exercise.prompt} />

        {result ? (
          <div
            aria-live="polite"
            aria-atomic="true"
            className="mt-auto flex flex-col gap-4 rounded-md border border-outline bg-surface-elevated p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={result.correct ? "success" : "error"}>
                {result.correct ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  <X className="size-4" aria-hidden="true" />
                )}
                {result.correct ? copy.unit.correct : copy.unit.incorrect}
              </Badge>
              <h3 className="font-label text-label-lg text-on-surface">
                {copy.unit.feedback}
              </h3>
            </div>
            <p className="whitespace-pre-wrap font-body text-body-md text-on-surface-variant">
              {result.feedback}
            </p>
            {result.criterionScores.length > 0 ? (
              <section aria-labelledby={`${id}-criteria`}>
                <h4
                  id={`${id}-criteria`}
                  className="mb-2 font-label text-label-lg text-on-surface"
                >
                  {copy.unit.criteria}
                </h4>
                <ul className="flex flex-col gap-2">
                  {result.criterionScores.map((criterion) => (
                    <li
                      key={criterion.id}
                      className="flex items-start gap-2 text-body-sm text-on-surface-variant"
                    >
                      {criterion.met ? (
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-success"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="mt-0.5 size-4 shrink-0 text-error"
                          aria-hidden="true"
                        />
                      )}
                      <span>{criterion.criterion}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {result.misconception ? (
              <p className="rounded-md border border-error/30 bg-error-container p-3 font-body text-body-sm text-on-error-container">
                <strong>{copy.unit.misconception}: </strong>
                {result.misconception.label}
              </p>
            ) : null}
            <p className="border-t border-outline pt-3 font-body text-body-md text-on-surface">
              <strong>{copy.unit.mentor}: </strong>
              {result.next.message}
            </p>
            {onNext ? (
              <Button onClick={onNext} className="self-start">
                {copy.unit.nextExercise}
              </Button>
            ) : null}
          </div>
        ) : (
          <form onSubmit={submit} className="mt-auto flex flex-col gap-5">
            {exercise.format === "mcq" ? (
              <fieldset disabled={pending} className="flex flex-col gap-2">
                <legend className="mb-2 font-label text-label-lg text-on-surface">
                  {copy.lesson.optionsLabel}
                </legend>
                {exercise.options?.map((option, optionIndex) => {
                  const optionId = `${id}-option-${optionIndex}`;
                  return (
                    <label
                      key={optionId}
                      htmlFor={optionId}
                      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-outline bg-surface px-3 py-2 text-body-md text-on-surface hover:bg-surface-elevated has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary"
                    >
                      <input
                        id={optionId}
                        type="radio"
                        name={`${id}-answer`}
                        value={option}
                        checked={answer === option}
                        onChange={(event) => setAnswer(event.target.value)}
                        className="size-4 accent-primary"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </fieldset>
            ) : (
              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${id}-answer`}
                  className="font-label text-label-lg text-on-surface"
                >
                  {copy.unit.answer}
                </label>
                {exercise.format === "predict_output" ? (
                  <input
                    id={`${id}-answer`}
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    disabled={pending}
                    autoComplete="off"
                    className="min-h-11 rounded-md border border-outline bg-surface px-3 py-2 font-mono text-body-md text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-60"
                  />
                ) : (
                  <textarea
                    id={`${id}-answer`}
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    disabled={pending}
                    spellCheck={exercise.format !== "code_write"}
                    className={`min-h-28 resize-y rounded-md border border-outline bg-surface px-3 py-2 text-body-md text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-60 ${exercise.format === "code_write" ? "font-mono" : "font-body"}`}
                  />
                )}
              </div>
            )}

            <fieldset disabled={pending} className="flex flex-col gap-2">
              <legend className="font-label text-label-lg text-on-surface">
                {copy.unit.confidence}
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {(
                  [
                    ["high", copy.unit.confident],
                    ["low", copy.unit.unsure],
                  ] as const
                ).map(([value, label]) => {
                  const confidenceId = `${id}-confidence-${value}`;
                  return (
                    <label
                      key={value}
                      htmlFor={confidenceId}
                      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-outline bg-surface px-3 py-2 text-body-sm text-on-surface hover:bg-surface-elevated has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary"
                    >
                      <input
                        id={confidenceId}
                        type="radio"
                        name={`${id}-confidence`}
                        value={value}
                        checked={confidence === value}
                        onChange={() => setConfidence(value)}
                        className="size-4 accent-primary"
                      />
                      {label}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {error ? (
              <p role="alert" className="font-body text-body-sm text-error">
                {error}
              </p>
            ) : null}
            {!confidence && answer.trim() ? (
              <p className="font-body text-body-sm text-on-surface-muted">
                {copy.unit.confidenceRequired}
              </p>
            ) : null}
            <Button type="submit" disabled={!canSubmit} className="self-start">
              {pending ? copy.unit.submitting : copy.unit.submit}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
