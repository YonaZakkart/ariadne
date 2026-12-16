import type { CodeSample, LessonSlug } from "@/shared/content/diagnostic";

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
  "tipos-primitivos": {
    slug: "tipos-primitivos",
    moduleLabel: "Módulo 1 / Lección 1",
    title: "Tipos primitivos y modelo de objetos",
    intro:
      "Antes de manipular estructuras complejas conviene entender qué es un objeto en Python: identidad, tipo y valor. Esa base explica por qué `is` y `==` no son intercambiables.",
    sections: [
      {
        title: "1. Identidad, tipo y valor",
        paragraphs: [
          "Cada objeto en Python tiene una identidad (`id()`), un tipo (`type()`) y un valor. La identidad no cambia durante la vida del objeto y el tipo tampoco; el valor solo puede cambiar si el objeto es mutable.",
          "El operador `is` compara identidad: pregunta si dos nombres apuntan al mismo objeto. El operador `==` compara igualdad según el método `__eq__`. Dos listas con el mismo contenido son iguales, pero no idénticas.",
        ],
        code: {
          filename: "identidad.py",
          language: "Identidad vs igualdad",
          source: `a = [1, 2]
b = [1, 2]

print(a == b)          # True: mismo contenido
print(a is b)          # False: objetos distintos
print(id(a) == id(b))  # False`,
        },
      },
      {
        title: "2. Tipos inmutables y reasignación",
        paragraphs: [
          "`int`, `float`, `str`, `bool`, `tuple` y `None` son inmutables. No puedes modificar su valor en sitio: las operaciones devuelven un objeto nuevo y reasignan el nombre.",
          'Por eso `s += "!"` no muta la cadena original: crea otra cadena y vuelve a enlazar `s`. Cualquier alias que apunte a la cadena anterior conserva el valor viejo.',
        ],
        code: {
          filename: "inmutables.py",
          language: "Reasignación",
          source: `s = "ariadne"
alias = s

s += "!"
print(alias)       # ariadne
print(s)           # ariadne!
print(s is alias)  # False`,
        },
      },
    ],
    quiz: [
      {
        id: "t1",
        badge: "Comprobación · Identidad",
        prompt: "¿Qué imprime este programa?",
        code: {
          filename: "comparacion.py",
          source: `a = [1, 2]
b = [1, 2]

print(a == b, a is b)`,
        },
        options: [
          { id: "A", text: "True True", correct: false },
          { id: "B", text: "True False", correct: true },
          { id: "C", text: "False False", correct: false },
        ],
        explanation:
          "`==` compara el contenido y devuelve True. `is` compara la identidad y devuelve False porque cada literal crea una lista distinta.",
        misconception: "malentendido: is_equals",
      },
      {
        id: "t2",
        badge: "Comprobación · Inmutabilidad",
        prompt: "¿Qué ocurre al ejecutar esta asignación?",
        code: {
          filename: "cadena.py",
          source: `s = "python"
s[0] = "P"`,
        },
        options: [
          {
            id: "A",
            text: 's pasa a valer `"Python"`.',
            correct: false,
          },
          {
            id: "B",
            text: "Lanza `TypeError: 'str' object does not support item assignment`.",
            correct: true,
          },
          {
            id: "C",
            text: "Se crea una copia mutable de s automáticamente.",
            correct: false,
          },
        ],
        explanation:
          'Las cadenas son inmutables y no permiten asignación por índice. Para obtener otra cadena usa `s = "P" + s[1:]` o `s.capitalize()`.',
        misconception: "malentendido: str_mutable",
      },
      {
        id: "t3",
        badge: "Comprobación · Jerarquía de tipos",
        prompt: "¿Qué devuelve esta expresión?",
        code: {
          filename: "booleanos.py",
          source: `print(isinstance(True, int), type(True) is bool)`,
        },
        options: [
          { id: "A", text: "True True", correct: true },
          { id: "B", text: "False True", correct: false },
          { id: "C", text: "True False", correct: false },
        ],
        explanation:
          "En Python `bool` es una subclase de `int`: `True == 1`. Por eso `isinstance(True, int)` es True, aunque el tipo exacto de `True` sea `bool`.",
        misconception: "malentendido: bool_no_es_int",
      },
    ],
  },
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
  comprensiones: {
    slug: "comprensiones",
    moduleLabel: "Módulo 2 / Lección 1",
    title: "Comprensiones y evaluación perezosa",
    intro:
      "Las comprensiones construyen colecciones en una sola expresión. La diferencia entre corchetes y paréntesis no es cosmética: cambia cuándo se calcula cada elemento y cuánta memoria se reserva.",
    sections: [
      {
        title: "1. Comprensión de listas: materialización inmediata",
        paragraphs: [
          "Una list comprehension evalúa todos los elementos y reserva memoria para el resultado completo. Es ideal cuando necesitas recorrer la colección varias veces o conocer su longitud.",
          "El mismo patrón con paréntesis crea un generador: no calcula nada hasta que se consume. La colección no existe completa en memoria, solo el estado necesario para producir el siguiente elemento.",
        ],
        code: {
          filename: "comprensiones.py",
          language: "Lista vs generador",
          source: `cuadrados = [x * x for x in range(5)]
generador = (x * x for x in range(5))

print(cuadrados)        # [0, 1, 4, 9, 16]
print(generador)        # <generator object ...>
print(list(generador))  # [0, 1, 4, 9, 16]`,
        },
      },
      {
        title: "2. Evaluación perezosa y consumo único",
        paragraphs: [
          "Un generador produce un elemento cada vez que se le pide con `next()` o al iterarlo. Solo mantiene el estado actual, por eso puede procesar secuencias enormes con memoria constante.",
          "Es de un solo uso: cuando se agota, las siguientes iteraciones devuelven una secuencia vacía. Si necesitas reutilizarlo, materialízalo en una lista o crea uno nuevo.",
        ],
        code: {
          filename: "consumo.py",
          language: "Generador agotado",
          source: `gen = (x for x in range(3))

print(next(gen))  # 0
print(list(gen))  # [1, 2]
print(list(gen))  # []`,
        },
      },
    ],
    quiz: [
      {
        id: "c1",
        badge: "Comprobación · Memoria",
        prompt: "¿Qué diferencia clave hay entre estas dos expresiones?",
        code: {
          filename: "memoria.py",
          source: `a = [x * 2 for x in range(1_000_000)]
b = (x * 2 for x in range(1_000_000))`,
        },
        options: [
          {
            id: "A",
            text: "`a` ocupa memoria para un millón de enteros; `b` se evalúa bajo demanda.",
            correct: true,
          },
          {
            id: "B",
            text: "`b` es más rápida porque calcula todos los elementos antes.",
            correct: false,
          },
          {
            id: "C",
            text: "Ambas reservan la misma memoria; solo cambia la sintaxis.",
            correct: false,
          },
        ],
        explanation:
          "La comprensión con corchetes materializa la lista completa. La expresión generadora produce cada valor cuando se consume, manteniendo un uso de memoria constante.",
        misconception: "malentendido: generador_es_lista",
      },
      {
        id: "c2",
        badge: "Comprobación · Consumo único",
        prompt: "¿Qué imprime este programa?",
        code: {
          filename: "generador_agotado.py",
          source: `gen = (x for x in range(3))
print(list(gen))
print(list(gen))`,
        },
        options: [
          { id: "A", text: "[0, 1, 2] y [0, 1, 2]", correct: false },
          { id: "B", text: "[0, 1, 2] y []", correct: true },
          { id: "C", text: "[] y [0, 1, 2]", correct: false },
        ],
        explanation:
          "El generador se agota en la primera conversión a lista. La segunda iteración no encuentra elementos pendientes y devuelve una lista vacía.",
        misconception: "malentendido: generador_reutilizable",
      },
      {
        id: "c3",
        badge: "Comprobación · Sintaxis",
        prompt: "¿Qué tipo devuelve la expresión entre paréntesis?",
        code: {
          filename: "tipo.py",
          source: `valor = (x for x in "abc")
print(type(valor).__name__)`,
        },
        options: [
          { id: "A", text: "list", correct: false },
          { id: "B", text: "generator", correct: true },
          { id: "C", text: "tuple", correct: false },
        ],
        explanation:
          "Los paréntesis con una expresión de bucle crean una expresión generadora. Para una tupla necesitas una coma (`(x,)`) o llamar a `tuple(...)`.",
        misconception: "malentendido: parentesis_tupla",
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
  decoradores: {
    slug: "decoradores",
    moduleLabel: "Módulo 2 / Lección 3",
    title: "Decoradores y protocolo de contexto",
    intro:
      "Un decorador recibe una función y devuelve una versión envolvente. El mismo patrón de envoltura aparece en los gestores de contexto, que garantizan la limpieza de recursos.",
    sections: [
      {
        title: "1. Envolver funciones sin perder metadatos",
        paragraphs: [
          "La sintaxis `@medir` equivale a `funcion = medir(funcion)`. El envoltorio puede ejecutar código antes y después de la función original, y decidir si la llama o no.",
          "`functools.wraps` copia el nombre, el docstring y otros atributos de la función original al envoltorio. Sin él, las herramientas de introspección ven `wrapper` en lugar de la función real.",
        ],
        code: {
          filename: "decorador.py",
          language: "functools.wraps",
          source: `from functools import wraps

def registrar(func):
    @wraps(func)
    def envoltorio(*args, **kwargs):
        print(f"Ejecutando {func.__name__}")
        return func(*args, **kwargs)
    return envoltorio

@registrar
def sumar(a, b):
    return a + b

print(sumar.__name__)  # sumar`,
        },
      },
      {
        title: "2. Gestores de contexto y limpieza garantizada",
        paragraphs: [
          "El protocolo `with` llama a `__enter__` al entrar y a `__exit__` al salir, incluso si ocurre una excepción. Ese es el lugar correcto para cerrar archivos, conexiones o transacciones.",
          "`__exit__` recibe el tipo, el valor y la traza de la excepción. Si devuelve un valor verdadero, la excepción se suprime; si devuelve `False` o `None`, se propaga.",
        ],
        code: {
          filename: "contexto.py",
          language: "contextlib",
          source: `from contextlib import contextmanager

@contextmanager
def transaccion(conexion):
    conexion.begin()
    try:
        yield conexion
        conexion.commit()
    except Exception:
        conexion.rollback()
        raise`,
        },
      },
    ],
    quiz: [
      {
        id: "d1",
        badge: "Comprobación · Orden",
        prompt: "¿En qué orden se aplican los decoradores?",
        code: {
          filename: "orden.py",
          source: `@primero
@segundo
def tarea():
    ...`,
        },
        options: [
          {
            id: "A",
            text: "`primero` envuelve el resultado de `segundo`.",
            correct: true,
          },
          {
            id: "B",
            text: "`segundo` envuelve el resultado de `primero`.",
            correct: false,
          },
          { id: "C", text: "Se ejecutan en paralelo.", correct: false },
        ],
        explanation:
          "Los decoradores se aplican de abajo hacia arriba: `tarea = primero(segundo(tarea))`. El más cercano a la función se aplica primero.",
        misconception: "malentendido: orden_decoradores",
      },
      {
        id: "d2",
        badge: "Comprobación · Metadatos",
        prompt: "¿Qué imprime este programa?",
        code: {
          filename: "wraps.py",
          source: `def decorar(func):
    def envoltorio():
        return func()
    return envoltorio

@decorar
def saludar():
    return "hola"

print(saludar.__name__)`,
        },
        options: [
          { id: "A", text: "saludar", correct: false },
          { id: "B", text: "envoltorio", correct: true },
          { id: "C", text: "decorar", correct: false },
        ],
        explanation:
          "Sin `functools.wraps`, el nombre del objeto devuelto es el del envoltorio. Declarar `@wraps(func)` dentro de `decorar` conservaría `saludar`.",
        misconception: "malentendido: wraps_metadatos",
      },
      {
        id: "d3",
        badge: "Comprobación · Context managers",
        prompt: "¿Qué consigue devolver `True` desde `__exit__`?",
        code: {
          filename: "silencioso.py",
          source: `class Silencioso:
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc, tb):
        return True

with Silencioso():
    raise ValueError("boom")

print("continúa")`,
        },
        options: [
          {
            id: "A",
            text: "Suprime la excepción y el programa continúa.",
            correct: true,
          },
          { id: "B", text: "Vuelve a lanzar la excepción.", correct: false },
          {
            id: "C",
            text: "Convierte la excepción en un valor de retorno.",
            correct: false,
          },
        ],
        explanation:
          "Un valor verdadero en `__exit__` indica que la excepción fue manejada. Si devuelve `False` o `None`, la excepción se propaga después de ejecutar la limpieza.",
        misconception: "malentendido: exit_suprime",
      },
    ],
  },
  descriptores: {
    slug: "descriptores",
    moduleLabel: "Módulo 3 / Lección 1",
    title: "Descriptores, __slots__ y metaclases",
    intro:
      "Los descriptores explican cómo funcionan `property`, los métodos y muchos atributos de bibliotecas. Entender el protocolo aclara el orden en que Python busca y asigna atributos.",
    sections: [
      {
        title: "1. El protocolo descriptor",
        paragraphs: [
          "Un descriptor es un objeto de clase que define `__get__`, `__set__` o `__delete__`. Cuando se accede a un atributo de instancia, Python consulta primero los descriptores definidos en la clase.",
          "Un descriptor de datos implementa `__set__` o `__delete__` y tiene prioridad sobre el `__dict__` de la instancia. Un descriptor no de datos, como una función, solo implementa `__get__` y puede quedar eclipsado por un atributo de instancia.",
        ],
        code: {
          filename: "descriptor.py",
          language: "Validación",
          source: `class Positivo:
    def __set_name__(self, owner, name):
        self.name = f"_{name}"

    def __get__(self, obj, owner=None):
        return getattr(obj, self.name)

    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError("debe ser positivo")
        setattr(obj, self.name, value)

class Producto:
    precio = Positivo()`,
        },
      },
      {
        title: "2. __slots__ y coste por instancia",
        paragraphs: [
          "Por defecto cada instancia guarda sus atributos en un `__dict__`, lo que facilita añadir campos dinámicos pero consume memoria.",
          "`__slots__` declara los atributos permitidos y evita el diccionario por instancia. A cambio, no puedes añadir atributos fuera de la lista y pierdes algunas capacidades dinámicas.",
        ],
        code: {
          filename: "slots.py",
          language: "Memoria",
          source: `class Punto:
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Punto(1, 2)
print(p.x)          # 1
p.z = 3             # AttributeError`,
        },
      },
    ],
    quiz: [
      {
        id: "s1",
        badge: "Comprobación · Prioridad",
        prompt: "¿Qué valor se lee al acceder a `obj.valor`?",
        code: {
          filename: "prioridad.py",
          source: `class Descriptor:
    def __get__(self, obj, owner=None):
        return "descriptor"
    def __set__(self, obj, value):
        obj.__dict__["valor"] = value

class Ejemplo:
    valor = Descriptor()

obj = Ejemplo()
obj.valor = "instancia"
print(obj.valor)`,
        },
        options: [
          { id: "A", text: "instancia", correct: false },
          { id: "B", text: "descriptor", correct: true },
          { id: "C", text: "AttributeError", correct: false },
        ],
        explanation:
          "`Descriptor` define `__set__`, así que es un descriptor de datos y tiene prioridad sobre el `__dict__` de la instancia. La lectura siempre pasa por `__get__`, aunque la asignación escriba en el diccionario.",
        misconception: "malentendido: descriptor_vs_dict",
      },
      {
        id: "s2",
        badge: "Comprobación · __slots__",
        prompt: "¿Qué ocurre al ejecutar `p.z = 3`?",
        code: {
          filename: "atributo_extra.py",
          source: `class Punto:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Punto(1, 2)
p.z = 3`,
        },
        options: [
          {
            id: "A",
            text: "Crea un atributo dinámico `z`.",
            correct: false,
          },
          {
            id: "B",
            text: "Lanza `AttributeError` porque `z` no está en `__slots__`.",
            correct: true,
          },
          { id: "C", text: "Sobrescribe `x`.", correct: false },
        ],
        explanation:
          "Con `__slots__` la instancia no tiene `__dict__` y solo admite los atributos declarados. Asignar un nombre nuevo falla con `AttributeError`.",
        misconception: "malentendido: slots_dinamicos",
      },
      {
        id: "s3",
        badge: "Comprobación · Metaclases",
        prompt: "¿Cuál es la metaclase por defecto de una clase nueva?",
        code: {
          filename: "metaclase.py",
          source: `class Ejemplo:
    pass

print(type(Ejemplo).__name__)`,
        },
        options: [
          { id: "A", text: "object", correct: false },
          { id: "B", text: "type", correct: true },
          { id: "C", text: "metaclass", correct: false },
        ],
        explanation:
          "Las clases son instancias de `type` por defecto. `object` es la raíz de la jerarquía de instancias, no la metaclase de la clase.",
        misconception: "malentendido: metaclase_por_defecto",
      },
    ],
  },
  "asyncio-gil": {
    slug: "asyncio-gil",
    moduleLabel: "Módulo 3 / Lección 2",
    title: "Concurrencia con asyncio y el GIL",
    intro:
      "La concurrencia en Python no es un único concepto: hilos, procesos y corrutinas resuelven problemas distintos. El GIL y el bucle de eventos determinan cuál conviene.",
    sections: [
      {
        title: "1. El GIL y los hilos",
        paragraphs: [
          "El Global Interpreter Lock permite que solo un hilo ejecute bytecode de Python a la vez. Por eso los hilos no aceleran trabajo intensivo en CPU, aunque sí ayudan cuando la mayor parte del tiempo se pasa esperando E/S.",
          "Para paralelizar CPU real se usan procesos (`multiprocessing` o `concurrent.futures.ProcessPoolExecutor`), cada uno con su propio intérprete y su propio GIL.",
        ],
        code: {
          filename: "procesos.py",
          language: "CPU paralela",
          source: `from concurrent.futures import ProcessPoolExecutor

def cuadrado(n):
    return n * n

with ProcessPoolExecutor() as pool:
    print(list(pool.map(cuadrado, range(5))))`,
        },
      },
      {
        title: "2. asyncio: concurrencia cooperativa",
        paragraphs: [
          "asyncio usa un único hilo y un bucle de eventos. Las corrutinas ceden el control en cada `await`, de modo que mientras una espera E/S, otras pueden avanzar.",
          "Una llamada bloqueante dentro de una corrutina detiene todo el bucle. Para operaciones lentas de CPU usa un proceso o un hilo aparte; para E/S, bibliotecas asíncronas.",
        ],
        code: {
          filename: "asyncio.py",
          language: "Bucle de eventos",
          source: `import asyncio

async def tarea(nombre, segundos):
    await asyncio.sleep(segundos)
    print(nombre)

async def main():
    await asyncio.gather(
        tarea("lenta", 2),
        tarea("rapida", 1),
    )

asyncio.run(main())`,
        },
      },
    ],
    quiz: [
      {
        id: "a1",
        badge: "Comprobación · GIL",
        prompt: "¿Qué enfoque acelera un cálculo intensivo en CPU?",
        code: {
          filename: "decision.py",
          source: `# Sumar 10^8 números en paralelo
# El trabajo es puro cálculo, sin esperas de E/S`,
        },
        options: [
          { id: "A", text: "Hilos con `threading`.", correct: false },
          {
            id: "B",
            text: "Procesos con `multiprocessing`.",
            correct: true,
          },
          { id: "C", text: "Corrutinas con `asyncio`.", correct: false },
        ],
        explanation:
          "El GIL serializa la ejecución de bytecode entre hilos. Los procesos tienen intérpretes separados y pueden ejecutar en paralelo sobre varios núcleos.",
        misconception: "malentendido: hilos_cpu",
      },
      {
        id: "a2",
        badge: "Comprobación · Bucle de eventos",
        prompt: "¿Qué permite `await asyncio.sleep(1)`?",
        code: {
          filename: "espera.py",
          source: `async def tarea():
    await asyncio.sleep(1)
    print("listo")`,
        },
        options: [
          {
            id: "A",
            text: "Bloquea el hilo entero durante un segundo.",
            correct: false,
          },
          {
            id: "B",
            text: "Cede el control al bucle para que otras corrutinas avancen.",
            correct: true,
          },
          { id: "C", text: "Crea un hilo nuevo.", correct: false },
        ],
        explanation:
          "`asyncio.sleep` es una espera cooperativa: suspende la corrutina actual y devuelve el control al bucle, que puede ejecutar otras tareas pendientes.",
        misconception: "malentendido: await_bloquea",
      },
      {
        id: "a3",
        badge: "Comprobación · Bloqueo accidental",
        prompt: "¿Qué problema causa `time.sleep(1)` dentro de una corrutina?",
        code: {
          filename: "bloqueante.py",
          source: `import time

async def tarea():
    time.sleep(1)  # llamada bloqueante
    print("listo")`,
        },
        options: [
          {
            id: "A",
            text: "Ninguno: asyncio lo convierte en `await`.",
            correct: false,
          },
          {
            id: "B",
            text: "Detiene el bucle de eventos y bloquea las demás corrutinas.",
            correct: true,
          },
          { id: "C", text: "Lanza `RuntimeError` siempre.", correct: false },
        ],
        explanation:
          "`time.sleep` bloquea el hilo del bucle de eventos. Mientras duerme, ninguna otra corrutina puede avanzar. Usa `await asyncio.sleep(...)` o mueve la llamada a un hilo.",
        misconception: "malentendido: sleep_bloqueante",
      },
    ],
  },
  "tipado-protocol": {
    slug: "tipado-protocol",
    moduleLabel: "Módulo 3 / Lección 3",
    title: "Tipado estático con Protocol y TypeVar",
    intro:
      "El tipado estático permite describir contratos sin acoplarlos a una jerarquía de clases. `Protocol` y `TypeVar` son las piezas clave para escribir APIs genéricas y estructurales.",
    sections: [
      {
        title: "1. Polimorfismo estructural con Protocol",
        paragraphs: [
          "Una clase abstracta exige herencia nominal: la subclase declara que implementa el contrato. `Protocol` describe la forma esperada y cualquier clase que tenga los métodos y atributos compatibles lo satisface, sin heredar.",
          "El verificador comprueba el contrato en tiempo de análisis; en tiempo de ejecución no hay herencia implícita. `@runtime_checkable` permite `isinstance`, pero solo verifica la presencia de miembros, no sus firmas.",
        ],
        code: {
          filename: "protocolo.py",
          language: "Tipado estructural",
          source: `from typing import Protocol

class Saludable(Protocol):
    def saludar(self) -> str: ...

class Persona:
    def saludar(self) -> str:
        return "hola"

def presentar(obj: Saludable) -> str:
    return obj.saludar()

print(presentar(Persona()))  # hola`,
        },
      },
      {
        title: "2. Genéricos con TypeVar",
        paragraphs: [
          "`TypeVar` representa un tipo que se mantiene coherente entre la entrada y la salida. Sin él, una función que devuelve el primer elemento de una lista perdería la información del tipo.",
          "Puedes restringir el tipo con `bound` o con una lista de restricciones. Los parámetros de tipo modernos también permiten declarar `def primero[T](items: list[T]) -> T` en Python 3.12.",
        ],
        code: {
          filename: "genericos.py",
          language: "TypeVar",
          source: `from typing import TypeVar

T = TypeVar("T")

def primero(items: list[T]) -> T:
    return items[0]

numero = primero([1, 2, 3])      # int
texto = primero(["a", "b"])      # str`,
        },
      },
    ],
    quiz: [
      {
        id: "p1",
        badge: "Comprobación · Protocolo",
        prompt: "¿Qué necesita una clase para satisfacer este Protocol?",
        code: {
          filename: "repositorio.py",
          source: `from typing import Protocol

class Repositorio(Protocol):
    def guardar(self, dato: str) -> None: ...`,
        },
        options: [
          {
            id: "A",
            text: "Heredar explícitamente de `Repositorio`.",
            correct: false,
          },
          {
            id: "B",
            text: "Definir un método `guardar` con una firma compatible.",
            correct: true,
          },
          {
            id: "C",
            text: "Registrarse con `Repositorio.register()`.",
            correct: false,
          },
        ],
        explanation:
          "Los Protocol usan tipado estructural: importa la forma, no la herencia. Cualquier clase con un método `guardar` compatible satisface el contrato para el verificador.",
        misconception: "malentendido: protocol_herencia",
      },
      {
        id: "p2",
        badge: "Comprobación · TypeVar",
        prompt: "¿Qué tipo infiere el verificador para `resultado`?",
        code: {
          filename: "identidad.py",
          source: `from typing import TypeVar

T = TypeVar("T")

def identidad(valor: T) -> T:
    return valor

resultado = identidad("ariadne")`,
        },
        options: [
          { id: "A", text: "str", correct: true },
          { id: "B", text: "object", correct: false },
          { id: "C", text: "T", correct: false },
        ],
        explanation:
          "El verificador enlaza `T` con `str` a partir del argumento y conserva esa información en el valor de retorno. El resultado se infiere como `str`, no como `object`.",
        misconception: "malentendido: typevar_borra_tipo",
      },
      {
        id: "p3",
        badge: "Comprobación · runtime_checkable",
        prompt: "¿Qué garantiza `@runtime_checkable` en un Protocol?",
        code: {
          filename: "runtime.py",
          source: `from typing import Protocol, runtime_checkable

@runtime_checkable
class Volador(Protocol):
    def volar(self) -> None: ...

print(isinstance(objeto, Volador))`,
        },
        options: [
          {
            id: "A",
            text: "Comprueba la firma completa de `volar`.",
            correct: false,
          },
          {
            id: "B",
            text: "Solo comprueba que exista el atributo `volar`.",
            correct: true,
          },
          {
            id: "C",
            text: "Convierte la clase en subclase de `Volador`.",
            correct: false,
          },
        ],
        explanation:
          "`runtime_checkable` habilita `isinstance` para el Protocol, pero la comprobación en tiempo de ejecución solo verifica la presencia de los miembros. Las firmas las valida el verificador estático.",
        misconception: "malentendido: runtime_protocol_completo",
      },
    ],
  },
};
