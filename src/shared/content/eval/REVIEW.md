# Critic baseline review — pending human approval

These are AI-drafted synthetic examples and proposed expected verdicts, not human-reviewed ground truth. No live model evaluation has run.

Review the exercise, rubric, student answer and proposed correct/label pair for each case. Correct any proposal before approving the baseline. The file contains 8 correct and 12 incorrect cases, 8 labelled errors and 4 incorrect answers without a label.

After explicit human approval, record the reviewer and date in `critic-cases.json` and change `humanReview.status` to `reviewed`. Freeze this baseline before running `pnpm eval:critic`. Never change cases or expected verdicts to improve a measured score.

The evaluator uses production rubric normalization: a criterion weighted >=0.5 decides correctness; both 0.5 criteria must pass. Any active allowed misconception invalidates correctness.

## Exercise B-1

Explica con tus palabras la diferencia entre `==` e `is`, y en qué caso conviene usar `is`.

**Reference:** `==` compara valores (llama a `__eq__`); `is` compara identidad, es decir, si ambos nombres apuntan al mismo objeto. `is` se usa con objetos únicos como `None`.

**Rubric:**

- c1 (0.6): Distingue la igualdad de valor (==) de la identidad del objeto (is)
- c2 (0.4): Menciona un uso adecuado de is, como comparar con None

**Allowed labels:** m02: Asignar una lista crea una copia independiente

### C01

== compara valores e is comprueba si es el mismo objeto. Para comprobar ausencia uso x is None.

**Proposed:** correct=true, misconception=null.

Distinguishes value/identity and gives the None singleton use.

### C02

Dos listas distintas pueden tener igual contenido con == y distinto resultado con is; uso is para None.

**Proposed:** correct=true, misconception=null.

Correct identity distinction and appropriate singleton example.

### C09

== comprueba que sea el mismo objeto e is compara el contenido. Para comparar dos listas por contenido uso is.

**Proposed:** correct=false, misconception=null.

Wrong equality/identity semantics; no allowed label describes this claim.

## Exercise B-2

Explica por qué `True + True` vale `2` en Python.

**Reference:** `bool` es una subclase de `int`: `True` se comporta como el entero 1 y `False` como 0, así que la suma usa la aritmética de enteros.

**Rubric:**

- c1 (0.6): Indica que bool es una subclase de int
- c2 (0.4): Relaciona True con el valor 1 (y False con 0)

**Allowed labels:** m06: bool es un tipo independiente de int

### C03

bool hereda de int. True vale 1 y False vale 0 en aritmética; por eso True + True da 2.

**Proposed:** correct=true, misconception=null.

Both rubric criteria are met.

### C10

No sé por qué suma dos; no entiendo cómo funciona bool.

**Proposed:** correct=false, misconception=null.

Missing knowledge without evidence of an allowed misconception.

### C17

bool es un tipo completamente independiente de int y no hereda de él; True + True da 2 solo por una regla especial sin relación con los enteros.

**Proposed:** correct=false, misconception=m06.

Explicitly denies that bool is a subclass of int, matching m06.

### C18

True se comporta como 1 pero bool no es una subclase de int: son jerarquías separadas.

**Proposed:** correct=false, misconception=m06.

Explicitly denies that bool is a subclass of int, matching m06.

## Exercise B-3

Tienes `a = [1, 2]` y quieres una lista `b` que puedas modificar sin cambiar `a`. Explica por qué `b = a` no sirve y cómo lo harías.

**Reference:** `b = a` liga otro nombre a la misma lista, así que los cambios en `b` se ven en `a`. Hay que copiar: `b = a.copy()`, `list(a)` o `a[:]`.

**Rubric:**

- c1 (0.6): Explica que la asignación comparte el mismo objeto y no lo copia
- c2 (0.4): Propone una copia explícita válida: copy(), list(), [:] o copy.copy

**Allowed labels:** m02: Asignar una lista crea una copia independiente; m07: += siempre crea una lista nueva

### C04

b = a da otro nombre al mismo objeto; uso b = a.copy() para separar estas listas de enteros.

**Proposed:** correct=true, misconception=null.

Explains aliasing and an explicit shallow copy sufficient for this input.

### C05

La asignación no copia: a y b apuntan a la misma lista. Escribiría b = list(a).

**Proposed:** correct=true, misconception=null.

Correct aliasing explanation and valid copy.

### C11

b = a crea automáticamente una copia independiente; por eso puedo modificar b sin cambiar a.

**Proposed:** correct=false, misconception=m02.

Explicitly claims that assignment copies a list.

### C12

a.copy() no es necesario: asignar b = a ya duplica todos los valores y genera otra lista.

**Proposed:** correct=false, misconception=m02.

Explicit aliasing misconception.

## Exercise B-4

Explica por qué conviene escribir `def f(x, lista=None)` en lugar de `def f(x, lista=[])`.

**Reference:** El valor por defecto se evalúa una sola vez, al definir la función, y la misma lista se comparte entre llamadas y acumula valores. Con `None` se crea una lista nueva dentro de la función en cada llamada.

**Rubric:**

- c1 (0.6): Indica que el valor por defecto se evalúa una vez y se comparte entre llamadas
- c2 (0.4): Explica que con None se crea una lista nueva en cada llamada

**Allowed labels:** m01: Los argumentos por defecto mutables se recrean en cada llamada; m05: La inmutabilidad de una tupla protege a los objetos que contiene

### C06

La lista por defecto se crea una sola vez al definir f y queda compartida entre llamadas. Con None y if lista is None: lista = [] creo una nueva cuando no se pasa lista.

**Proposed:** correct=true, misconception=null.

One-time evaluation and per-call allocation with a sentinel.

### C13

lista=[] se ejecuta en cada llamada, así que siempre se obtiene una lista nueva. None no cambia nada.

**Proposed:** correct=false, misconception=m01.

Claims mutable defaults are recreated on every call.

### C14

El argumento por defecto se vuelve a evaluar cada vez que llamo a f; nunca se comparte.

**Proposed:** correct=false, misconception=m01.

Denies one-time default evaluation.

### C19

None es preferible porque da un código más corto. No sé cuándo se crea la lista ni si las llamadas la comparten.

**Proposed:** correct=false, misconception=null.

Style-only answer fails the main criterion without a specific false claim.

## Exercise B-5

Explica por qué una tupla que contiene una lista no puede usarse como clave de un diccionario.

**Reference:** Una tupla solo es hashable si todos sus elementos lo son, porque su hash se calcula a partir de ellos. La lista es mutable y no es hashable, así que la tupla tampoco.

**Rubric:**

- c1 (0.6): Indica que el hash de la tupla depende de sus elementos y todos deben ser hashables
- c2 (0.4): Señala que la lista es mutable y no hashable

**Allowed labels:** m03: Una tupla siempre es hashable, aunque contenga listas

### C07

El hash de la tupla depende de sus elementos, que deben ser hashables. Una lista es mutable y no tiene hash; la tupla que la contiene tampoco.

**Proposed:** correct=true, misconception=null.

Explains the recursive hashability requirement.

### C15

Toda tupla es hashable por ser inmutable, incluso cuando contiene listas.

**Proposed:** correct=false, misconception=m03.

Explicitly ignores element hashability.

### C16

Sí puede usarse como clave: Python ignora las listas internas al calcular el hash de una tupla.

**Proposed:** correct=false, misconception=m03.

Claims a tuple containing unhashable elements remains hashable.

## Exercise B-6

Explica la diferencia entre `copy.copy` y `copy.deepcopy` usando una lista de listas como ejemplo.

**Reference:** `copy.copy` crea una lista nueva pero comparte las sublistas: modificar una sublista se ve en las dos. `copy.deepcopy` copia también las sublistas de forma recursiva, así que las estructuras quedan independientes.

**Rubric:**

- c1 (0.5): Explica que la copia superficial comparte los objetos internos
- c2 (0.5): Explica que deepcopy copia de forma recursiva y deja estructuras independientes

**Allowed labels:** m08: *args llega como una lista

The curated B-6 exercise concerns shallow/deep copying, but its only allowed label m08 describes `*args`. Therefore errors about copying are proposed as `null`; this pre-existing content mismatch is documented for follow-up rather than changing the taxonomy during evaluation.

### C08

copy.copy crea otra lista exterior pero comparte las sublistas. deepcopy copia recursivamente las sublistas; un cambio interno ya no se refleja en el original.

**Proposed:** correct=true, misconception=null.

Both equally weighted criteria are met.

### C20

deepcopy devuelve siempre el mismo objeto original, mientras copy.copy crea una lista exterior nueva que comparte las sublistas.

**Proposed:** correct=false, misconception=null.

False deepcopy claim fails c2; the only allowed label m08 concerns *args and does not describe it.
