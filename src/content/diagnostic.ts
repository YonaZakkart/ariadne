export type Confidence = "guessing" | "somewhat" | "sure";

export type LessonSlug =
  | "tipos-primitivos"
  | "mutabilidad"
  | "tuplas-hashables"
  | "comprensiones"
  | "ambito-legb"
  | "decoradores"
  | "descriptores"
  | "asyncio-gil"
  | "tipado-protocol";

export interface CodeSample {
  filename: string;
  language?: string;
  source: string;
}

export interface DiagnosticOption {
  id: string;
  text: string;
  correct: boolean;
}

export interface DiagnosticQuestion {
  id: string;
  module: string;
  title: string;
  context: string;
  code: CodeSample;
  options: DiagnosticOption[];
  lessonSlug?: LessonSlug;
}

export interface DiagnosticAnswer {
  questionId: string;
  optionId: string;
  confidence: Confidence;
}

export const CONFIDENCE_LABELS: Record<Confidence, string> = {
  guessing: "Adivinando",
  somewhat: "Algo seguro",
  sure: "Muy seguro",
};

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: "q01",
    module: "Módulo 01 · Semántica de funciones",
    title:
      "¿Cuál es la salida exacta en consola al ejecutar estas dos llamadas consecutivas?",
    context:
      "Analiza cómo Python evalúa los argumentos por defecto mutables en la definición de una función.",
    code: {
      filename: "cola_tareas.py",
      source: `def encolar_proceso(pid, cola=[]):
    cola.append(pid)
    return cola

# Primera ejecución
print(encolar_proceso(101))
# Segunda ejecución
print(encolar_proceso(204))`,
    },
    options: [
      { id: "A", text: "[101] y luego [204]", correct: false },
      { id: "B", text: "[101] y luego [101, 204]", correct: true },
      { id: "C", text: "TypeError: unhashable type: 'list'", correct: false },
      { id: "D", text: "[101] y luego [None, 204]", correct: false },
    ],
    lessonSlug: "mutabilidad",
  },
  {
    id: "q02",
    module: "Módulo 01 · Modelo de objetos",
    title:
      "¿Qué imprime este programa después de mutar la lista a través de un alias?",
    context:
      "Distingue entre copiar el contenido de una lista y copiar la referencia al objeto.",
    code: {
      filename: "aliasing.py",
      source: `a = [10, 20, 30]
b = a
b.append(40)

print(a)
print(a is b)`,
    },
    options: [
      { id: "A", text: "[10, 20, 30] y luego False", correct: false },
      { id: "B", text: "[10, 20, 30, 40] y luego True", correct: true },
      { id: "C", text: "[10, 20, 30, 40] y luego False", correct: false },
      { id: "D", text: "[10, 20, 30] y luego True", correct: false },
    ],
    lessonSlug: "mutabilidad",
  },
  {
    id: "q03",
    module: "Módulo 01 · Contratos hashables",
    title:
      "¿Qué ocurre al intentar usar esta tupla como clave en un diccionario?",
    context:
      "Recuerda que la hashabilidad de una tupla depende de todos sus elementos internos.",
    code: {
      filename: "clave_compuesta.py",
      source: `registro = {}
clave = ("nodo_alpha", [10, 20])
registro[clave] = True`,
    },
    options: [
      {
        id: "A",
        text: "Se inserta sin errores porque tuple es inmutable.",
        correct: false,
      },
      {
        id: "B",
        text: "Lanza TypeError: unhashable type: 'list'.",
        correct: true,
      },
      {
        id: "C",
        text: "Convierte automáticamente la lista interna en una tupla.",
        correct: false,
      },
    ],
    lessonSlug: "tuplas-hashables",
  },
  {
    id: "q04",
    module: "Módulo 02 · Ámbitos y cierres",
    title:
      "¿Qué lista se imprime al invocar las funciones guardadas en el bucle?",
    context:
      "Examina cuándo captura cada lambda el valor de la variable libre i.",
    code: {
      filename: "closures_bucle.py",
      source: `funciones = []
for i in range(3):
    funciones.append(lambda: i)

print([f() for f in funciones])`,
    },
    options: [
      { id: "A", text: "[0, 1, 2]", correct: false },
      { id: "B", text: "[2, 2, 2]", correct: true },
      { id: "C", text: "[0, 0, 0]", correct: false },
      { id: "D", text: "NameError: i no está definido", correct: false },
    ],
    lessonSlug: "ambito-legb",
  },
  {
    id: "q05",
    module: "Módulo 01 · Mutabilidad profunda",
    title:
      "¿Cuál es la salida de este programa que muta un objeto dentro de una tupla?",
    context:
      "Una tupla es inmutable, pero eso no vuelve inmutables a los objetos que contiene.",
    code: {
      filename: "tupla_anidada.py",
      source: `x = (1, [2, 3])
x[1].append(4)

print(x)`,
    },
    options: [
      {
        id: "A",
        text: "TypeError: 'tuple' object does not support item assignment",
        correct: false,
      },
      { id: "B", text: "(1, [2, 3, 4])", correct: true },
      { id: "C", text: "(1, [2, 3])", correct: false },
      { id: "D", text: "(1, 2, 3, 4)", correct: false },
    ],
    lessonSlug: "tuplas-hashables",
  },
  {
    id: "q06",
    module: "Módulo 01 · Tipos primitivos",
    title: "¿Qué valor booleano imprime esta comprobación de tipos?",
    context:
      "En Python, bool es una subclase de int y True se comporta como el entero 1.",
    code: {
      filename: "tipos.py",
      source: `print(isinstance(True, int))
print(True + True)`,
    },
    options: [
      { id: "A", text: "True y luego 2", correct: true },
      { id: "B", text: "False y luego 2", correct: false },
      { id: "C", text: "True y luego True", correct: false },
      { id: "D", text: "TypeError en la segunda línea", correct: false },
    ],
  },
  {
    id: "q07",
    module: "Módulo 01 · Referencias en memoria",
    title:
      "¿Qué se imprime al usar el operador += sobre dos nombres que comparten la misma lista?",
    context:
      "El operador += muta la lista en sitio cuando el objeto de la izquierda es mutable.",
    code: {
      filename: "aumento_lista.py",
      source: `lista = [1, 2]
otra = lista
otra += [3]

print(lista)
print(lista is otra)`,
    },
    options: [
      { id: "A", text: "[1, 2] y luego False", correct: false },
      { id: "B", text: "[1, 2, 3] y luego True", correct: true },
      { id: "C", text: "[1, 2, 3] y luego False", correct: false },
      { id: "D", text: "TypeError: la lista no admite +=", correct: false },
    ],
    lessonSlug: "mutabilidad",
  },
  {
    id: "q08",
    module: "Módulo 02 · Firmas de funciones",
    title:
      "¿Qué devuelve esta función al recibir tres argumentos posicionales?",
    context:
      "Los parámetros con asterisco empaquetan los argumentos restantes en una tupla.",
    code: {
      filename: "argumentos.py",
      source: `def resumen(*args):
    return args

print(resumen(1, 2, 3))`,
    },
    options: [
      { id: "A", text: "(1, 2, 3)", correct: true },
      { id: "B", text: "[1, 2, 3]", correct: false },
      { id: "C", text: "{1, 2, 3}", correct: false },
      { id: "D", text: "TypeError: demasiados argumentos", correct: false },
    ],
  },
  {
    id: "q09",
    module: "Módulo 02 · Control de flujo",
    title:
      "¿Qué valor termina devolviendo la función cuando el finally también retorna?",
    context:
      "El bloque finally se ejecuta siempre y su return sustituye al valor pendiente.",
    code: {
      filename: "finally_return.py",
      source: `def resultado():
    try:
        return 1
    finally:
        return 2

print(resultado())`,
    },
    options: [
      { id: "A", text: "1", correct: false },
      { id: "B", text: "2", correct: true },
      { id: "C", text: "None", correct: false },
      {
        id: "D",
        text: "SyntaxError: no se puede retornar en finally",
        correct: false,
      },
    ],
  },
  {
    id: "q10",
    module: "Módulo 02 · Evaluación perezosa",
    title: "¿Qué imprime este consumo parcial de una expresión generadora?",
    context:
      "Las expresiones generadoras producen valores bajo demanda y conservan su estado.",
    code: {
      filename: "generador.py",
      source: `g = (x * x for x in range(3))

print(next(g), next(g))`,
    },
    options: [
      { id: "A", text: "0 1", correct: true },
      { id: "B", text: "1 4", correct: false },
      { id: "C", text: "(0, 1)", correct: false },
      { id: "D", text: "StopIteration", correct: false },
    ],
  },
];

export const demoDiagnosticAnswers: DiagnosticAnswer[] = [
  { questionId: "q01", optionId: "B", confidence: "sure" },
  { questionId: "q02", optionId: "B", confidence: "sure" },
  { questionId: "q03", optionId: "A", confidence: "sure" },
  { questionId: "q04", optionId: "B", confidence: "guessing" },
  { questionId: "q05", optionId: "B", confidence: "somewhat" },
  { questionId: "q06", optionId: "A", confidence: "sure" },
  { questionId: "q07", optionId: "A", confidence: "sure" },
  { questionId: "q08", optionId: "A", confidence: "sure" },
  { questionId: "q09", optionId: "A", confidence: "sure" },
  { questionId: "q10", optionId: "A", confidence: "sure" },
];
