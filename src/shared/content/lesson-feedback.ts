import type { Localized } from "@/shared/domain/learning";

export const optionFeedback: Record<string, Record<string, Localized>> = {
  "1.1-T": {
    "Muestra 5 en pantalla.": {
      es: "puntos = 5 guarda el valor; para mostrarlo necesitas print(puntos).",
      en: "puntos = 5 stores the value; to display it you need print(puntos).",
    },
  },
  "1.1-T2": {
    "12": {
      es: '12 es un número. El texto se escribe entre comillas, como "hola".',
      en: '12 is a number. Text is written in quotes, like "hola".',
    },
    False: {
      es: 'False es un valor booleano. "hola" es texto porque tiene comillas.',
      en: 'False is a Boolean value. "hola" is text because it has quotes.',
    },
  },
  "1.1-T3": {
    print: {
      es: "print muestra información. Aquí el nombre que guarda 4 es puntos.",
      en: "print displays information. Here the name storing 4 is puntos.",
    },
    "4": {
      es: "4 es el valor guardado; puntos es el nombre de la variable.",
      en: "4 is the stored value; puntos is the variable name.",
    },
  },
  "1.1-T4": {
    "==": {
      es: "== compara dos valores. Para guardar un valor se usa un solo =.",
      en: "== compares two values. Use a single = to store a value.",
    },
    "!=": {
      es: "!= compara si dos valores son distintos. Para asignar se usa =.",
      en: "!= checks whether two values differ. Use = for assignment.",
    },
  },
  "1.2-T": {
    "2 - 3": {
      es: "El signo - resta. Para sumar 2 y 3, escribe 2 + 3.",
      en: "The - sign subtracts. To add 2 and 3, write 2 + 3.",
    },
  },
  "1.2-T2": {
    "+": {
      es: "+ suma; para multiplicar dos números se usa *.",
      en: "+ adds; use * to multiply two numbers.",
    },
    "-": {
      es: "- resta; para multiplicar dos números se usa *.",
      en: "- subtracts; use * to multiply two numbers.",
    },
  },
  "1.2-T3": {
    "+": {
      es: "+ suma; para dividir dos números se usa /.",
      en: "+ adds; use / to divide two numbers.",
    },
    "*": {
      es: "* multiplica; para dividir dos números se usa /.",
      en: "* multiplies; use / to divide two numbers.",
    },
  },
};

// shortcut: outputs cover the two ready lessons; add an entry before enabling another coding lesson.
export const lessonCodeOutput: Record<string, string> = {
  "1.1-C": "10",
  "1.2-C": "5",
};
