import type { CodeSample, LessonSlug } from "@/content/diagnostic";

export interface TheorySection {
  title: string;
  paragraphs: string[];
  code?: CodeSample;
}

export interface LessonQuizOption {
  id: string;
  text: string;
  correct: boolean;
}

export interface LessonQuizQuestion {
  id: string;
  badge: string;
  prompt: string;
  code: CodeSample;
  options: LessonQuizOption[];
  explanation: string;
  misconception: string;
}

export interface LessonContent {
  slug: LessonSlug;
  moduleLabel: string;
  title: string;
  intro: string;
  sections: TheorySection[];
  quiz: LessonQuizQuestion[];
}

export const lessons: Record<LessonSlug, LessonContent> = {
  mutabilidad: {
    slug: "mutabilidad",
    moduleLabel: "Módulo 1 / Lección 2",
    title: "Mutabilidad y referencias en memoria en Python",
    intro:
      "Comprender cómo Python asigna nombres a objetos en el heap es fundamental para evitar efectos secundarios silenciosos en estructuras compartidas y firmas de funciones.",
    sections: [
      {
        title: "1. Nombres como etiquetas, no como cajas de memoria",
        paragraphs: [
          "A diferencia de lenguajes como C donde una variable representa una dirección fija de memoria con un tamaño asignado, en Python cada variable es una referencia vinculada a un objeto existente. Al ejecutar `b = a`, no se copia el contenido: ambas etiquetas apuntan exactamente a la misma dirección en memoria.",
          "Si el objeto referenciado es mutable (como una lista o un diccionario), cualquier modificación realizada mediante `b.append(4)` será inmediatamente visible al inspeccionar `a`.",
        ],
        code: {
          filename: "referencias.py",
          language: "Aliasing",
          source: `a = [10, 20, 30]
b = a  # Ambas variables apuntan al mismo objeto list

b.append(40)

print(a)          # Salida: [10, 20, 30, 40]
print(a is b)     # Salida: True (misma identidad en memoria)`,
        },
      },
      {
        title: "2. El peligro de los argumentos por defecto mutables",
        paragraphs: [
          "Los valores por defecto se evalúan una sola vez, cuando se define la función. Si el valor es mutable, todas las llamadas comparten el mismo objeto y acumulan los cambios de las anteriores.",
          "La solución convencional es usar `None` como centinela y crear una estructura nueva dentro del cuerpo de la función.",
        ],
        code: {
          filename: "defaults.py",
          language: "Estado compartido",
          source: `def encolar(pid, cola=None):
    if cola is None:
        cola = []
    cola.append(pid)
    return cola`,
        },
      },
    ],
    quiz: [
      {
        id: "m1",
        badge: "Comprobación · Aliasing",
        prompt:
          "¿Qué imprime este programa después de mutar la lista a través del alias?",
        code: {
          filename: "alias.py",
          source: `a = [1, 2]
b = a
b.append(3)

print(a)`,
        },
        options: [
          { id: "A", text: "[1, 2]", correct: false },
          { id: "B", text: "[1, 2, 3]", correct: true },
          { id: "C", text: "[3]", correct: false },
        ],
        explanation:
          "b = a no crea una copia: ambos nombres referencian el mismo objeto list. Cualquier mutación a través de b es visible a través de a.",
        misconception: "malentendido: asignacion_no_copia",
      },
      {
        id: "m2",
        badge: "Comprobación · Argumentos por defecto",
        prompt: "¿Cuál es la salida de las dos llamadas consecutivas?",
        code: {
          filename: "cola_tareas.py",
          source: `def encolar(pid, cola=[]):
    cola.append(pid)
    return cola

print(encolar(101))
print(encolar(204))`,
        },
        options: [
          { id: "A", text: "[101] y luego [101, 204]", correct: true },
          { id: "B", text: "[101] y luego [204]", correct: false },
          {
            id: "C",
            text: "TypeError: unhashable type: 'list'",
            correct: false,
          },
        ],
        explanation:
          "El valor por defecto [] se crea una única vez al definir la función. Ambas llamadas comparten la misma lista y la segunda conserva el 101 de la primera.",
        misconception: "malentendido: default_mutable_compartido",
      },
      {
        id: "m3",
        badge: "Comprobación · Estructuras nativas",
        prompt:
          "¿Qué ocurre al intentar usar esta tupla como clave en un diccionario?",
        code: {
          filename: "clave_compuesta.py",
          source: `registro = {}
clave = ("nodo_alpha", [10, 20])
registro[clave] = True`,
        },
        options: [
          {
            id: "A",
            text: "Se inserta sin errores porque `tuple` es inmutable.",
            correct: false,
          },
          {
            id: "B",
            text: "Lanza `TypeError: unhashable type: 'list'`.",
            correct: true,
          },
          {
            id: "C",
            text: "Convierte automáticamente la lista interna en una tupla.",
            correct: false,
          },
        ],
        explanation:
          "Una tupla solo es hashable si todos sus elementos internos también son hashables de forma recursiva. Aunque la tupla no permite reasignar sus posiciones, el segundo elemento es una list mutable cuya firma hash cambiaría si se muta su contenido, rompiendo la tabla hash del diccionario.",
        misconception: "malentendido: unhashable_tuple_element",
      },
    ],
  },
  "tuplas-hashables": {
    slug: "tuplas-hashables",
    moduleLabel: "Módulo 1 / Lección 3",
    title: "Estructuras nativas, tuplas y contratos hashables",
    intro:
      "Un diccionario no guarda objetos: guarda claves con una firma hash estable. Entender ese contrato evita errores silenciosos y pérdidas de entradas en dict y set.",
    sections: [
      {
        title: "1. ¿Qué significa ser hashable en Python?",
        paragraphs: [
          "Un objeto es hashable cuando su función `__hash__` devuelve un entero estable durante toda su vida y puede compararse por igualdad. Los tipos inmutables como `int`, `str` y `tuple` cumplen el contrato; las listas, los diccionarios y los conjuntos no.",
          "La hashabilidad de una tupla es recursiva: una tupla que contiene una lista no es hashable, aunque la tupla en sí sea inmutable.",
        ],
        code: {
          filename: "hashable.py",
          language: "Contrato",
          source: `hash(("nodo", 10))          # Válido: todos los elementos son hashables
hash(("nodo", [10, 20]))    # TypeError: unhashable type: 'list'`,
        },
      },
      {
        title: "2. Por qué la mutabilidad rompe una tabla hash",
        paragraphs: [
          "El diccionario calcula el hash de la clave al insertar y lo reutiliza para localizarla. Si el contenido de la clave cambia, el hash cambia y la entrada queda inaccesible: la búsqueda visita una ranura distinta de la original.",
          "Por eso Python prohíbe las claves mutables. Si necesitas una clave compuesta, convierte sus partes a tipos inmutables, por ejemplo una tupla de tuplas.",
        ],
        code: {
          filename: "clave_segura.py",
          language: "Clave compuesta",
          source: `clave = ("nodo_alpha", (10, 20))
registro = {clave: True}

print(registro[("nodo_alpha", (10, 20))])  # True`,
        },
      },
    ],
    quiz: [
      {
        id: "h1",
        badge: "Comprobación · Hashabilidad",
        prompt: "¿Cuál de estas expresiones produce un objeto hashable?",
        code: {
          filename: "candidatos.py",
          source: `hash(["a", "b"])
hash(("a", "b"))
hash({"a": 1})`,
        },
        options: [
          { id: "A", text: "La lista y la tupla.", correct: false },
          { id: "B", text: "Solo la tupla de strings.", correct: true },
          { id: "C", text: "El diccionario y la tupla.", correct: false },
        ],
        explanation:
          "Las listas y los diccionarios son mutables y no implementan un hash estable. Una tupla de elementos inmutables sí cumple el contrato.",
        misconception: "malentendido: mutabilidad_vs_hashabilidad",
      },
      {
        id: "h2",
        badge: "Comprobación · Claves compuestas",
        prompt: "¿Qué clave es válida para indexar este diccionario?",
        code: {
          filename: "mapa.py",
          source: `mapa = {}
mapa[("a", (1, 2))] = True
mapa[("b", [1, 2])] = True`,
        },
        options: [
          {
            id: "A",
            text: "Solo la clave con la tupla interna.",
            correct: true,
          },
          {
            id: "B",
            text: "Solo la clave con la lista interna.",
            correct: false,
          },
          { id: "C", text: "Ambas claves son válidas.", correct: false },
        ],
        explanation:
          "La segunda clave contiene una lista, por lo que su hash no puede calcularse. La primera usa una tupla de tuplas y cumple el contrato recursivo.",
        misconception: "malentendido: tupla_con_lista",
      },
      {
        id: "h3",
        badge: "Comprobación · Tablas hash",
        prompt:
          "¿Por qué falla esta búsqueda después de mutar la lista original?",
        code: {
          filename: "mutacion_clave.py",
          source: `clave = [1, 2]
mapa = {tuple(clave): "valor"}

clave.append(3)
print(mapa[(1, 2, 3)])`,
        },
        options: [
          {
            id: "A",
            text: "Porque tuple(clave) copió el estado en ese momento; la clave (1, 2, 3) nunca se insertó.",
            correct: true,
          },
          {
            id: "B",
            text: "Porque Python bloquea la mutación de cualquier list.",
            correct: false,
          },
          {
            id: "C",
            text: "Porque tuple conserva una referencia viva a la lista original.",
            correct: false,
          },
        ],
        explanation:
          "tuple(clave) crea una clave inmutable con los elementos actuales. Mutar la lista original después no actualiza el diccionario: la clave insertada sigue siendo (1, 2), por lo que buscar (1, 2, 3) lanza KeyError.",
        misconception: "malentendido: clave_compartida",
      },
    ],
  },
  "ambito-legb": {
    slug: "ambito-legb",
    moduleLabel: "Módulo 2 / Lección 2",
    title: "Ámbitos LEGB y cierres léxicos (closures)",
    intro:
      "Python resuelve cada nombre con una búsqueda ordenada entre ámbitos. Cuando una función anidada captura una variable libre, el momento de la captura determina el resultado.",
    sections: [
      {
        title: "1. El orden de resolución LEGB",
        paragraphs: [
          "Python busca un nombre primero en el ámbito Local, después en el Enclosing (funciones contenedoras), luego en el Global y finalmente en Builtins. La primera coincidencia gana y las asignaciones crean nombres locales salvo que se declaren `global` o `nonlocal`.",
          "Las funciones anidadas capturan variables por referencia, no por valor. El cierre conserva la celda que contiene el nombre, no una copia del objeto.",
        ],
        code: {
          filename: "legb.py",
          language: "Resolución de nombres",
          source: `nombre = "global"

def exterior():
    nombre = "enclosing"

    def interior():
        print(nombre)  # Busca en E antes que en G

    interior()

exterior()  # Imprime: enclosing`,
        },
      },
      {
        title: "2. Captura tardía en bucles",
        paragraphs: [
          "Una lambda definida dentro de un bucle no captura el valor de la variable en esa iteración: captura la celda de la variable. Cuando las funciones se ejecutan, el bucle ya terminó y todas ven el último valor.",
          "Para fijar el valor actual usa un argumento por defecto, que se evalúa en cada iteración.",
        ],
        code: {
          filename: "captura.py",
          language: "Late binding",
          source: `tardias = [lambda: i for i in range(3)]
tempranas = [lambda i=i: i for i in range(3)]

print([f() for f in tardias])     # [2, 2, 2]
print([f() for f in tempranas])   # [0, 1, 2]`,
        },
      },
    ],
    quiz: [
      {
        id: "l1",
        badge: "Comprobación · LEGB",
        prompt:
          "¿Qué ámbito se consulta inmediatamente después del ámbito local?",
        code: {
          filename: "orden.py",
          source: `# Orden de búsqueda de nombres en Python
# L -> ? -> G -> B`,
        },
        options: [
          {
            id: "A",
            text: "El ámbito enclosing de las funciones contenedoras.",
            correct: true,
          },
          { id: "B", text: "El ámbito global del módulo.", correct: false },
          { id: "C", text: "El ámbito de builtins.", correct: false },
        ],
        explanation:
          "LEGB significa Local, Enclosing, Global, Builtins. El ámbito enclosing corresponde a funciones externas que contienen a la función actual.",
        misconception: "malentendido: orden_legb",
      },
      {
        id: "l2",
        badge: "Comprobación · Cierres",
        prompt: "¿Qué imprime la lista de funciones creadas en el bucle?",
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
        ],
        explanation:
          "Todas las lambdas capturan la misma celda de i. Al ejecutarse después del bucle, i vale 2, por lo que las tres devuelven 2.",
        misconception: "malentendido: captura_por_referencia",
      },
      {
        id: "l3",
        badge: "Comprobación · nonlocal",
        prompt:
          "¿Qué palabra clave permite reasignar una variable del ámbito contenedor?",
        code: {
          filename: "contador.py",
          source: `def contador():
    total = 0

    def sumar():
        # ¿Qué declaración falta aquí?
        total += 1
        return total

    return sumar`,
        },
        options: [
          { id: "A", text: "nonlocal", correct: true },
          { id: "B", text: "global", correct: false },
          { id: "C", text: "enclosing", correct: false },
        ],
        explanation:
          "Sin nonlocal, total += 1 crea una variable local nueva y provoca UnboundLocalError. global apuntaría al módulo, no al ámbito de contador.",
        misconception: "malentendido: nonlocal_vs_global",
      },
    ],
  },
};
