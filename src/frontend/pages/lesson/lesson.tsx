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
    'Un programa es una lista de instrucciones. print() muestra algo en pantalla: print("Hola") muestra Hola, sin las comillas. Los números, como 5, se escriben sin comillas. El texto, como "Hola", se escribe entre comillas.\n\nUna variable permite guardar un valor usando un nombre. En puntos = 5, el nombre puntos guarda el número 5. El símbolo = asigna el valor. Después puedes usar print(puntos) para mostrarlo.\n\nPuedes cambiar el valor: puntos = 8 hace que puntos guarde 8. Elige nombres claros y escríbelos siempre igual: puntos y Puntos son nombres distintos. Primero guarda un valor en la variable y después úsala.',
    "Python puede hacer operaciones con números. Usa + para sumar, - para restar, * para multiplicar y / para dividir. Por ejemplo, 6 + 2 da 8, 4 - 1 da 3 y 2 * 3 da 6.\n\nprint() también puede mostrar el resultado de una operación. print(3 + 2) muestra 5. Puedes guardar ese resultado: total = 3 + 2 y después print(total).\n\nAl dividir con /, Python muestra un número con decimales: print(8 / 2) muestra 4.0, que tiene el mismo valor que 4. Por ahora practica una operación a la vez; más adelante combinarás varias.",
  ],
  en: [
    'A program is a list of instructions. print() displays something on the screen: print("Hola") displays Hola, without the quotes. Numbers, such as 5, are written without quotes. Text, such as "Hola", is written inside quotes.\n\nA variable lets you store a value using a name. In puntos = 5, the name puntos stores the number 5. The = symbol assigns the value. You can then use print(puntos) to display it.\n\nYou can change the value: puntos = 8 makes puntos store 8. Choose clear names and spell them consistently: puntos and Puntos are different names. Store a value in a variable before using it.',
    "Python can do arithmetic with numbers. Use + to add, - to subtract, * to multiply and / to divide. For example, 6 + 2 equals 8, 4 - 1 equals 3 and 2 * 3 equals 6.\n\nprint() can also display the result of an operation. print(3 + 2) displays 5. You can store that result: total = 3 + 2, then print(total).\n\nWhen dividing with /, Python displays a number with a decimal point: print(8 / 2) displays 4.0, which has the same value as 4. For now, practise one operation at a time; you will combine them later.",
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
          {text.split("\n\n").map((paragraph) => (
            <p key={paragraph} className="max-w-prose text-lg leading-8">
              {paragraph}
            </p>
          ))}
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
                ? 'puntos = 5\nprint(puntos) # 5\npuntos = 8\nprint(puntos) # 8\nprint("Hola") # Hola'
                : "print(6 + 2) # 8\nprint(4 - 1) # 3\nprint(2 * 3) # 6\nprint(8 / 2) # 4.0"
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
