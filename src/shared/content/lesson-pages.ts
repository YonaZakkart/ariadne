import type { Localized } from "@/shared/domain/learning";

export interface ReadingPage {
  suggestion: Localized;
  title: Localized;
  paragraphs: Localized[];
  code?: string;
  output?: string;
  steps?: { code: string; description: Localized }[];
  takeaway: Localized;
}
export interface LessonReading {
  intro: Localized;
  goal: Localized;
  outcomes: Localized[];
  pages: [ReadingPage, ReadingPage, ReadingPage];
}

export const lessonPages: Record<string, LessonReading> = {
  "1.1": {
    intro: {
      es: "Empieza con algo pequeño: guarda un valor y muéstralo en pantalla.",
      en: "Start small: store a value and display it on the screen.",
    },
    goal: {
      es: "Crear tu primera variable y entender qué ocurre cuando cambia su valor.",
      en: "Create your first variable and understand what happens when its value changes.",
    },
    outcomes: [
      { es: "Guardar un valor", en: "Store a value" },
      { es: "Mostrarlo en pantalla", en: "Display it on the screen" },
      { es: "Cambiar ese valor", en: "Change that value" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué diferencia hay entre el nombre y el valor?",
          en: "How do a name and a value differ?",
        },
        title: {
          es: "Un nombre para guardar un valor",
          en: "A name for storing a value",
        },
        paragraphs: [
          {
            es: "Un programa es una lista de instrucciones. Una variable nos permite guardar un valor con un nombre para usarlo después.",
            en: "A program is a list of instructions. A variable lets us store a value under a name so we can use it later.",
          },
          {
            es: 'El valor puede ser un número, como 5, o un texto, como "Hola". Los textos se escriben entre comillas; los números, sin ellas.',
            en: 'The value can be a number, such as 5, or text, such as "Hola". Text goes inside quotes; numbers do not.',
          },
        ],
        takeaway: {
          es: "Una variable tiene un nombre y un valor. Tú eliges un nombre que te ayude a recordar qué guarda.",
          en: "A variable has a name and a value. Choose a name that helps you remember what it stores.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué print(puntos) muestra 5?",
          en: "Why does print(puntos) display 5?",
        },
        title: { es: "Tu primera variable", en: "Your first variable" },
        paragraphs: [
          {
            es: "Vamos a guardar 5 puntos. El símbolo = asigna el valor a la variable. Después, print() muestra ese valor en pantalla.",
            en: "Let's store 5 points. The = symbol assigns the value to the variable. Then print() displays that value on the screen.",
          },
        ],
        code: "puntos = 5\nprint(puntos)",
        output: "5",
        takeaway: {
          es: "Primero guardamos el valor. Después usamos el nombre de la variable, sin comillas.",
          en: "First we store the value. Then we use the variable name without quotes.",
        },
      },
      {
        suggestion: {
          es: "¿Qué pasó con el valor anterior?",
          en: "What happened to the previous value?",
        },
        title: {
          es: "Sigue el valor, paso a paso",
          en: "Follow the value, step by step",
        },
        paragraphs: [
          {
            es: "Una variable puede cambiar. Lee estas instrucciones de arriba hacia abajo: al llegar al final, puntos ya no vale 5.",
            en: "A variable can change. Read these instructions from top to bottom: at the end, puntos is no longer 5.",
          },
        ],
        code: "puntos = 5\npuntos = 8\nprint(puntos)",
        output: "8",
        steps: [
          {
            code: "puntos = 5",
            description: {
              es: "Guardamos el valor inicial: 5.",
              en: "Store the initial value: 5.",
            },
          },
          {
            code: "puntos = 8",
            description: {
              es: "Reemplazamos ese valor por 8.",
              en: "Replace that value with 8.",
            },
          },
          {
            code: "print(puntos)",
            description: {
              es: "Mostramos el valor que tiene ahora: 8.",
              en: "Display its current value: 8.",
            },
          },
        ],
        takeaway: {
          es: "Python distingue mayúsculas y minúsculas: puntos y Puntos son nombres distintos. Guarda un valor antes de usar la variable.",
          en: "Python is case-sensitive: puntos and Puntos are different names. Store a value before using a variable.",
        },
      },
    ],
  },
  "1.2": {
    intro: {
      es: "Usa lo que ya sabes para hacer tus primeras operaciones con Python.",
      en: "Use what you already know to do your first calculations in Python.",
    },
    goal: {
      es: "Combinar números y operadores para calcular y guardar un resultado.",
      en: "Combine numbers and operators to calculate and store a result.",
    },
    outcomes: [
      { es: "Reconocer los operadores", en: "Recognize the operators" },
      { es: "Calcular un resultado", en: "Calculate a result" },
      { es: "Guardarlo en una variable", en: "Store it in a variable" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cuándo uso + y cuándo uso *?",
          en: "When do I use + and when do I use *?",
        },
        title: {
          es: "De los números a las operaciones",
          en: "From numbers to calculations",
        },
        paragraphs: [
          {
            es: "Python puede hacer cuentas. Una expresión combina valores y operadores para obtener un resultado.",
            en: "Python can do arithmetic. An expression combines values and operators to produce a result.",
          },
          {
            es: "Usamos + para sumar, - para restar, * para multiplicar y / para dividir. Por ahora, practica una operación a la vez.",
            en: "Use + to add, - to subtract, * to multiply and / to divide. For now, practise one operation at a time.",
          },
        ],
        takeaway: {
          es: "En Python, el símbolo para multiplicar es *, no la letra x.",
          en: "In Python, multiplication uses *, not the letter x.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué cada resultado aparece en otra línea?",
          en: "Why does each result appear on a new line?",
        },
        title: {
          es: "Una cuenta, un resultado",
          en: "One calculation, one result",
        },
        paragraphs: [
          {
            es: "print() también puede mostrar el resultado de una operación. Python hace la cuenta antes de mostrarla.",
            en: "print() can also display the result of an operation. Python calculates it before displaying it.",
          },
        ],
        code: "print(6 + 2)\nprint(4 - 1)\nprint(2 * 3)",
        output: "8\n3\n6",
        takeaway: {
          es: "Cada print() muestra su resultado en una línea nueva.",
          en: "Each print() displays its result on a new line.",
        },
      },
      {
        suggestion: {
          es: "¿Qué guarda la variable total?",
          en: "What does the variable total store?",
        },
        title: { es: "Guarda lo que calculas", en: "Store what you calculate" },
        paragraphs: [
          {
            es: "Podemos guardar el resultado en una variable para usarlo después. Sigue estas dos instrucciones en orden.",
            en: "We can store a result in a variable to use it later. Follow these two instructions in order.",
          },
        ],
        code: "total = 3 + 2\nprint(total)",
        output: "5",
        steps: [
          {
            code: "total = 3 + 2",
            description: {
              es: "Sumamos 3 y 2 y guardamos 5 con el nombre total.",
              en: "Add 3 and 2, then store 5 under the name total.",
            },
          },
          {
            code: "print(total)",
            description: {
              es: "Mostramos el resultado guardado: 5.",
              en: "Display the stored result: 5.",
            },
          },
        ],
        takeaway: {
          es: "Al dividir con /, Python muestra decimales: 8 / 2 da 4.0, que tiene el mismo valor que 4.",
          en: "Division with / displays a decimal point: 8 / 2 gives 4.0, which has the same value as 4.",
        },
      },
    ],
  },
};
