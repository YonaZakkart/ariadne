import type { Localized } from "@/shared/domain/learning";

export const glossary: { term: Localized; meaning: Localized }[] = [
  {
    term: { es: "Programa", en: "Program" },
    meaning: {
      es: "Conjunto de instrucciones que realiza una tarea.",
      en: "A set of instructions that performs a task.",
    },
  },
  {
    term: { es: "Python", en: "Python" },
    meaning: {
      es: "Lenguaje de programación con el que escribimos las instrucciones de este curso.",
      en: "The programming language used to write instructions in this course.",
    },
  },
  {
    term: { es: "Código", en: "Code" },
    meaning: {
      es: "Texto de las instrucciones de un programa.",
      en: "The text of a program’s instructions.",
    },
  },
  {
    term: { es: "Intérprete", en: "Interpreter" },
    meaning: {
      es: "Programa que lee y ejecuta código Python.",
      en: "A program that reads and runs Python code.",
    },
  },
  {
    term: { es: "Ejecutar", en: "Run" },
    meaning: {
      es: "Hacer que la computadora realice las instrucciones escritas.",
      en: "Have the computer carry out written instructions.",
    },
  },
  {
    term: { es: "Salida", en: "Output" },
    meaning: {
      es: "Información que el programa muestra. Si una pregunta dice «qué imprime», pide esta información, no el código.",
      en: "Information the program displays. A question asking what code prints wants this information, not the source code.",
    },
  },
  {
    term: { es: "print()", en: "print()" },
    meaning: {
      es: "Función que muestra información en pantalla. print(5) muestra 5.",
      en: "A function that displays information on the screen. print(5) displays 5.",
    },
  },
  {
    term: { es: "Texto o string", en: "Text or string" },
    meaning: {
      es: 'Secuencia de caracteres escrita entre comillas, como "Hola".',
      en: 'A sequence of characters written in quotes, such as "Hello".',
    },
  },
  {
    term: { es: "Comillas", en: "Quotes" },
    meaning: {
      es: "Símbolos que marcan dónde empieza y termina un texto. No aparecen al mostrar ese texto con print().",
      en: "Symbols marking where text begins and ends. They do not appear when print() displays that text.",
    },
  },
  {
    term: { es: "Paréntesis", en: "Parentheses" },
    meaning: {
      es: "Símbolos ( y ). Al usar una función, rodean los datos que le pasamos.",
      en: "The symbols ( and ). When calling a function, they surround the data we pass to it.",
    },
  },
  {
    term: { es: "Comentario", en: "Comment" },
    meaning: {
      es: "Nota para las personas que empieza con #. Python no la ejecuta.",
      en: "A note for people starting with #. Python does not execute it.",
    },
  },
  {
    term: { es: "Sintaxis", en: "Syntax" },
    meaning: {
      es: "Reglas para escribir instrucciones que Python pueda leer.",
      en: "Rules for writing instructions Python can read.",
    },
  },
  {
    term: { es: "Variable", en: "Variable" },
    meaning: {
      es: "Nombre asociado a un valor. En puntos = 5, puntos es el nombre y 5 es el valor.",
      en: "A name associated with a value. In puntos = 5, puntos is the name and 5 is the value.",
    },
  },
  {
    term: { es: "Asignación", en: "Assignment" },
    meaning: {
      es: "Asociar un valor a un nombre usando =. No significa comparar.",
      en: "Associate a value with a name using =. It does not mean compare.",
    },
  },
  {
    term: { es: "Función", en: "Function" },
    meaning: {
      es: "Grupo de instrucciones con un nombre que puedes usar para realizar una tarea.",
      en: "A named group of instructions you can use to perform a task.",
    },
  },
  {
    term: { es: "Argumento", en: "Argument" },
    meaning: {
      es: "Dato que pasas a una función. En print(5), 5 es un argumento.",
      en: "Data passed to a function. In print(5), 5 is an argument.",
    },
  },
  {
    term: { es: "Condición", en: "Condition" },
    meaning: {
      es: "Expresión que puede ser verdadera o falsa. Por ejemplo, 5 > 3 es verdadera.",
      en: "An expression that can be true or false. For example, 5 > 3 is true.",
    },
  },
  {
    term: { es: "Bucle", en: "Loop" },
    meaning: {
      es: "Instrucción que repite un bloque de código, como for o while.",
      en: "An instruction that repeats a block of code, such as for or while.",
    },
  },
  {
    term: { es: "Indentación", en: "Indentation" },
    meaning: {
      es: "Espacios al principio de una línea que indican a qué bloque pertenece.",
      en: "Spaces at the beginning of a line indicating which block it belongs to.",
    },
  },
  {
    term: { es: "Error", en: "Error" },
    meaning: {
      es: "Aviso de que Python no pudo realizar una instrucción. El mensaje ayuda a encontrar qué corregir.",
      en: "A report that Python could not carry out an instruction. The message helps find what to fix.",
    },
  },
];
