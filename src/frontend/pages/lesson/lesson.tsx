"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { LearningFrame, panel } from "@/frontend/components/learning/frame";
import { Button, buttonVariants } from "@/frontend/components/ui/button";
import { CodeBlock } from "@/frontend/components/ui/code-block";
import {
  markViewed,
  useLearning,
} from "@/frontend/shared/stores/learning-store";
import { usePreferences } from "@/frontend/shared/stores/preferences";
import { lessonQuestions } from "@/shared/content/learning-bank";
import { progression } from "@/shared/content/progression";
import {
  canTakeLesson,
  type Evaluation,
  learningRoute,
} from "@/shared/domain/learning";
import { LearningQuiz } from "./quiz";

const theory = {
  es: [
    'Una variable es un nombre que apunta a un objeto. En x = 3, x referencia un entero. Reasignar x = "hola" hace que el nombre apunte a un string; el entero no se transforma. Los tipos básicos incluyen int, float, str, bool y NoneType. type(x) consulta el tipo y id(x) identifica el objeto durante su vida. Dos objetos con el mismo valor no necesitan ser el mismo objeto: == compara valores; is compara identidad. Usa nombres descriptivos. Python distingue mayúsculas y minúsculas. No uses un nombre antes de asignarlo.',
    "Las expresiones combinan valores y operadores para obtener un resultado. + suma, - resta, * multiplica y ** eleva a una potencia. / hace división flotante: 7 / 2 produce 3.5. // hace división entera redondeando hacia abajo: 7 // 2 produce 3. % calcula el resto: 7 % 2 produce 1. La multiplicación y la división se resuelven antes que la suma y la resta. Los paréntesis permiten cambiar el orden. == compara y devuelve un bool; = asigna. No confundas estos dos operadores.",
  ],
  en: [
    'A variable is a name pointing to an object. In x = 3, x references an integer. Reassigning x = "hello" makes the name point to a string; the integer does not transform. Basic types include int, float, str, bool and NoneType. type(x) returns the type and id(x) identifies the object during its lifetime. Objects with equal values need not be the same object: == compares values; is compares identity. Use descriptive names. Python is case sensitive. Assign a name before using it.',
    "Expressions combine values and operators to produce a result. + adds, - subtracts, * multiplies and ** raises to a power. / performs floating-point division: 7 / 2 produces 3.5. // performs floor division: 7 // 2 produces 3. % computes the remainder: 7 % 2 produces 1. Multiplication and division are evaluated before addition and subtraction. Parentheses change the order. == compares values and returns a bool; = assigns. Do not confuse the two operators.",
  ],
};
export function LearningLesson({
  id,
  quiz = false,
}: {
  id: string;
  quiz?: boolean;
}) {
  const t = useTranslations("learning"),
    { locale, voice } = usePreferences(),
    data = useLearning(),
    [result, setResult] = useState<Evaluation>(),
    [error, setError] = useState(false);
  const lesson = progression.find((l) => l.id === id);
  if (!lesson) return null;
  const text = theory[locale][id === "1.1" ? 0 : 1] ?? "";
  const accessible =
    data.started &&
    (data.completed.includes(id) ||
      learningRoute(progression, data)[0]?.id === id);
  return (
    <LearningFrame>
      <h1 className="text-3xl">
        {id} · {lesson.title[locale]}
      </h1>
      {!lesson.ready ? (
        <p>{t("soon")}</p>
      ) : !accessible ? (
        <p>{t("gate")}</p>
      ) : quiz ? (
        result ? (
          <section className={`${panel} space-y-5`}>
            <h2 className="text-3xl">
              {result.score}% · {t(result.score >= 70 ? "passed" : "failed")}
            </h2>
            {result.answers.map((a) => (
              <p key={a.questionId}>
                {a.questionId} · {t(a.correct ? "handled" : "necessary")} ·{" "}
                {t(a.confidence)}
              </p>
            ))}
            <Link className={buttonVariants()} href="/progreso">
              {t("continue")}
            </Link>
            <Link
              className={buttonVariants({ variant: "secondary" })}
              href={`/lecciones/${id}`}
            >
              {t("read")}
            </Link>
          </section>
        ) : canTakeLesson(lesson, progression, data) ? (
          <LearningQuiz
            questions={lessonQuestions(id)}
            unit={lesson.unit}
            mode="lesson"
            lessonId={id}
            onDone={setResult}
          />
        ) : (
          <section className={`${panel} space-y-5`}>
            <p>{t("gate")}</p>
            <Link className={buttonVariants()} href={`/lecciones/${id}`}>
              {t("read")}
            </Link>
          </section>
        )
      ) : (
        <article className={`${panel} space-y-6`}>
          <h2 className="text-2xl">{t("theory")}</h2>
          <p className="max-w-prose text-lg leading-8">{text}</p>
          {voice && (
            <Button
              onClick={() => {
                speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(text);
                u.lang = locale;
                speechSynthesis.speak(u);
              }}
            >
              {t("listen")}
            </Button>
          )}
          <CodeBlock
            filename="example.py"
            source={
              id === "1.1"
                ? "x = 3\nprint(type(x)) # <class 'int'>\nx = \"hola\"\nprint(type(x)) # <class 'str'>"
                : "print(2 + 3 * 4) # 14\nprint((2 + 3) * 4) # 20\nprint(7 / 2) # 3.5\nprint(7 // 2) # 3\nprint(7 % 2) # 1"
            }
          />
          <Button
            onClick={() => {
              if (!markViewed(id)) setError(true);
              else window.location.assign(`/lecciones/${id}/quiz`);
            }}
          >
            {t("viewed")} · {t("test")}
          </Button>
          {error && <p role="alert">{t("storageError")}</p>}
        </article>
      )}
    </LearningFrame>
  );
}
