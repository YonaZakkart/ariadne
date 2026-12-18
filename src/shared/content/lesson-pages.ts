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
  "1.3": {
    intro: {
      es: "Guarda palabras con un nombre y únelas para crear mensajes.",
      en: "Store words under a name and join them to create messages.",
    },
    goal: {
      es: "Crear textos con comillas, unirlos con + y contar sus letras con len().",
      en: "Create quoted text, join it with + and count its letters with len().",
    },
    outcomes: [
      { es: "Crear un texto", en: "Create a text" },
      { es: "Unir dos textos", en: "Join two texts" },
      { es: "Contar las letras", en: "Count the letters" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Por qué «Hola» lleva comillas y 25 no?",
          en: 'Why does "Hola" have quotes and 25 does not?',
        },
        title: {
          es: "El texto va entre comillas",
          en: "Text goes inside quotes",
        },
        paragraphs: [
          {
            es: 'Un texto guarda palabras o letras. Se escribe entre comillas: "Hola". Un número se escribe sin comillas: 25.',
            en: 'Text stores words or letters. It goes inside quotes: "Hola". A number goes without quotes: 25.',
          },
          {
            es: "Sin comillas, Python entiende que es el nombre de una variable, no un texto.",
            en: "Without quotes, Python understands a variable name, not text.",
          },
        ],
        takeaway: {
          es: '"Hola" es texto. Hola, sin comillas, sería un nombre de variable.',
          en: '"Hola" is text. Hola, without quotes, would be a variable name.',
        },
      },
      {
        suggestion: {
          es: "¿Qué pasa cuando uno dos textos con +?",
          en: "What happens when I join two texts with +?",
        },
        title: { es: "Une textos con +", en: "Join texts with +" },
        paragraphs: [
          {
            es: "El símbolo + une textos uno tras otro. Fíjate en el espacio dentro de las segundas comillas.",
            en: "The + symbol joins texts one after another. Notice the space inside the second quotes.",
          },
        ],
        code: 'print("Hola" + " Ana")',
        output: "Hola Ana",
        takeaway: {
          es: "Con textos, + no suma: los une en un solo texto.",
          en: "With texts, + does not add: it joins them into one text.",
        },
      },
      {
        suggestion: {
          es: "¿Qué número muestra len()?",
          en: "What number does len() show?",
        },
        title: { es: "Cuenta las letras", en: "Count the letters" },
        paragraphs: [
          {
            es: "len() cuenta cuántos caracteres tiene un texto, contando espacios y letras.",
            en: "len() counts how many characters a text has, counting spaces and letters.",
          },
        ],
        code: 'print(len("sol"))',
        output: "3",
        steps: [
          {
            code: 'len("sol")',
            description: {
              es: "El texto tiene tres letras: s, o, l.",
              en: "The text has three letters: s, o, l.",
            },
          },
          {
            code: "print(3)",
            description: {
              es: "print() muestra el conteo: 3.",
              en: "print() displays the count: 3.",
            },
          },
        ],
        takeaway: {
          es: "len() sirve para textos y también para listas, como verás más adelante.",
          en: "len() works for texts and also for lists, as you will see later.",
        },
      },
    ],
  },
  "1.4": {
    intro: {
      es: "Muestra mensajes en pantalla y pide datos a la persona usuaria.",
      en: "Display messages on the screen and ask the user for data.",
    },
    goal: {
      es: "Usar print() para mostrar valores e input() para guardar lo que se escribe.",
      en: "Use print() to display values and input() to store what is typed.",
    },
    outcomes: [
      { es: "Mostrar varios valores", en: "Display several values" },
      { es: "Pedir un dato", en: "Ask for a value" },
      { es: "Guardar la respuesta", en: "Store the answer" },
    ],
    pages: [
      {
        suggestion: { es: "¿Qué hace print()?", en: "What does print() do?" },
        title: { es: "Mostrar en pantalla", en: "Display on the screen" },
        paragraphs: [
          {
            es: "print() muestra información en pantalla. Si escribes varias cosas separadas por comas, las muestra en una línea, separadas por un espacio.",
            en: "print() displays information on the screen. If you write several things separated by commas, it displays them on one line, separated by a space.",
          },
        ],
        code: 'print("Tengo", 3, "libros")',
        output: "Tengo 3 libros",
        takeaway: {
          es: "Cada valor va separado por una coma y se muestra con un espacio entre ellos.",
          en: "Each value is separated by a comma and displayed with a space between them.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué print(name) muestra Ana?",
          en: "Why does print(name) display Ana?",
        },
        title: { es: "Mostrar lo guardado", en: "Display what is stored" },
        paragraphs: [
          {
            es: "Primero guardamos el texto en una variable. Después print() usa el nombre, sin comillas, para mostrar ese valor.",
            en: "First we store the text in a variable. Then print() uses the name, without quotes, to display that value.",
          },
        ],
        code: 'name = "Ana"\nprint(name)',
        output: "Ana",
        steps: [
          {
            code: 'name = "Ana"',
            description: {
              es: "Guardamos el texto Ana con el nombre name.",
              en: "Store the text Ana under the name name.",
            },
          },
          {
            code: "print(name)",
            description: {
              es: "Mostramos el valor guardado: Ana.",
              en: "Display the stored value: Ana.",
            },
          },
        ],
        takeaway: {
          es: "Con comillas muestras el texto tal cual; con el nombre muestras lo que guarda.",
          en: "With quotes you display the text as-is; with the name you display what it stores.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo pido el nombre a la persona usuaria?",
          en: "How do I ask the user for their name?",
        },
        title: {
          es: "Pedir un dato con input()",
          en: "Ask for a value with input()",
        },
        paragraphs: [
          {
            es: "input() pausa el programa, muestra un mensaje y espera a que la persona escriba algo. Lo que escriba se guarda en la variable.",
            en: "input() pauses the program, shows a message and waits for the person to type something. What they type is stored in the variable.",
          },
        ],
        code: 'name = input("Nombre / Name: ")\nprint(name)',
        output: "Ana",
        steps: [
          {
            code: 'input("Nombre / Name: ")',
            description: {
              es: "Muestra el mensaje y espera la respuesta. Aquí la respuesta de ejemplo es Ana.",
              en: "Shows the message and waits for the answer. Here the example answer is Ana.",
            },
          },
          {
            code: "print(name)",
            description: {
              es: "Mostramos lo guardado: Ana.",
              en: "Display what was stored: Ana.",
            },
          },
        ],
        takeaway: {
          es: "Lo que llega de input() siempre es texto. Para calcular con un número, conviértelo con int(), por ejemplo int(input(...)).",
          en: "What input() receives is always text. To calculate with a number, convert it with int(), for example int(input(...)).",
        },
      },
    ],
  },
  "1.5": {
    intro: {
      es: "Haz que tu programa elija: una cosa si se cumple una condición, otra si no.",
      en: "Make your program choose: one thing if a condition holds, another if not.",
    },
    goal: {
      es: "Usar if, elif y else con comparaciones como == y >.",
      en: "Use if, elif and else with comparisons such as == and >.",
    },
    outcomes: [
      { es: "Comprobar una condición", en: "Check a condition" },
      { es: "Elegir con else", en: "Choose with else" },
      { es: "Usar varios caminos", en: "Use several paths" },
    ],
    pages: [
      {
        suggestion: { es: "¿Para qué sirve if?", en: "What is if for?" },
        title: {
          es: "Decidir según una condición",
          en: "Decide based on a condition",
        },
        paragraphs: [
          {
            es: "if pregunta algo que puede ser verdadero o falso. Solo si es verdadero, ejecuta las instrucciones siguientes, escritas con más indentación (espacios).",
            en: "if asks something that can be true or false. Only if it is true, it runs the following instructions, written with more indentation (spaces).",
          },
        ],
        takeaway: {
          es: "La condición lleva dos puntos al final, y el bloque va indentado.",
          en: "The condition ends with a colon, and the block is indented.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué muestra B y no A?",
          en: "Why does it display B and not A?",
        },
        title: { es: "if y else: dos caminos", en: "if and else: two paths" },
        paragraphs: [
          {
            es: "Si la condición de if es falsa, el programa entra en else. Aquí 2 no es mayor que 3, así que muestra B.",
            en: "If the if condition is false, the program goes into else. Here 2 is not greater than 3, so it displays B.",
          },
        ],
        code: 'x = 2\nif x > 3:\n    print("A")\nelse:\n    print("B")',
        output: "B",
        steps: [
          {
            code: "x > 3",
            description: {
              es: "2 es mayor que 3: falso.",
              en: "2 is greater than 3: false.",
            },
          },
          {
            code: 'print("B")',
            description: {
              es: "Como la condición es falsa, se ejecuta else.",
              en: "Since the condition is false, else runs.",
            },
          },
        ],
        takeaway: {
          es: "== comprueba si dos valores son iguales. = solo asigna un valor.",
          en: "== checks whether two values are equal. = only assigns a value.",
        },
      },
      {
        suggestion: {
          es: "¿Qué pasa si agrego elif?",
          en: "What happens if I add elif?",
        },
        title: {
          es: "elif: más de dos caminos",
          en: "elif: more than two paths",
        },
        paragraphs: [
          {
            es: "elif es «si no, y además…». Prueba otra condición solo si las anteriores fueron falsas.",
            en: 'elif means "otherwise, and also...". It tries another condition only if the previous ones were false.',
          },
        ],
        code: 'x = 5\nif x > 10:\n    print("Grande")\nelif x > 3:\n    print("Medio")\nelse:\n    print("Chico")',
        output: "Medio",
        steps: [
          {
            code: "x > 10",
            description: {
              es: "5 es mayor que 10: falso.",
              en: "5 is greater than 10: false.",
            },
          },
          {
            code: "x > 3",
            description: {
              es: "5 es mayor que 3: verdadero, así que muestra Medio y el resto se salta.",
              en: "5 is greater than 3: true, so it displays Medio and skips the rest.",
            },
          },
        ],
        takeaway: {
          es: "Solo se ejecuta un camino: el primero cuya condición sea verdadera.",
          en: "Only one path runs: the first whose condition is true.",
        },
      },
    ],
  },
  "1.6": {
    intro: {
      es: "Repite instrucciones mientras una condición siga siendo verdadera.",
      en: "Repeat instructions while a condition stays true.",
    },
    goal: {
      es: "Crear un bucle while con un contador que sí cambia en cada vuelta.",
      en: "Create a while loop with a counter that does change on each pass.",
    },
    outcomes: [
      { es: "Repetir mientras dure algo", en: "Repeat while something lasts" },
      { es: "Cambiar el contador", en: "Change the counter" },
      { es: "Evitar bucles infinitos", en: "Avoid infinite loops" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué hace un bucle while?",
          en: "What does a while loop do?",
        },
        title: {
          es: "Repetir mientras sea verdadero",
          en: "Repeat while it is true",
        },
        paragraphs: [
          {
            es: "while repite su bloque mientras la condición sea verdadera. En cada vuelta, algo debe acercarse al final: normalmente, un contador que cambia.",
            en: "while repeats its block while the condition is true. On each pass, something must move toward the end: usually, a counter that changes.",
          },
        ],
        takeaway: {
          es: "Si el contador nunca cambia, el bucle nunca termina.",
          en: "If the counter never changes, the loop never ends.",
        },
      },
      {
        suggestion: {
          es: "¿Con qué valor termina x?",
          en: "What value does x end with?",
        },
        title: { es: "Contar hasta 3", en: "Count to 3" },
        paragraphs: [
          {
            es: "x empieza en 0 y suma 1 en cada vuelta. Cuando x llega a 3, la condición x < 3 es falsa y el bucle se detiene.",
            en: "x starts at 0 and adds 1 on each pass. When x reaches 3, the condition x < 3 is false and the loop stops.",
          },
        ],
        code: "x = 0\nwhile x < 3:\n    x = x + 1\nprint(x)",
        output: "3",
        steps: [
          {
            code: "x = x + 1",
            description: {
              es: "En cada vuelta, x vale uno más: 1, luego 2, luego 3.",
              en: "On each pass, x is one more: 1, then 2, then 3.",
            },
          },
          {
            code: "print(x)",
            description: {
              es: "Fuera del bucle, mostramos el valor final: 3.",
              en: "Outside the loop, display the final value: 3.",
            },
          },
        ],
        takeaway: {
          es: "El contador cambia dentro del bucle, un paso a la vez.",
          en: "The counter changes inside the loop, one step at a time.",
        },
      },
      {
        suggestion: {
          es: "¿Y si cuento hacia atrás?",
          en: "What if I count backwards?",
        },
        title: { es: "Contar hacia atrás", en: "Count backwards" },
        paragraphs: [
          {
            es: "También puedes restar. El bucle para cuando x ya no es mayor que 0.",
            en: "You can also subtract. The loop stops when x is no longer greater than 0.",
          },
        ],
        code: "x = 3\nwhile x > 0:\n    x = x - 1\nprint(x)",
        output: "0",
        takeaway: {
          es: "Suma o resta: lo importante es acercarse a la condición de salida.",
          en: "Add or subtract: what matters is moving toward the exit condition.",
        },
      },
    ],
  },
  "1.7": {
    intro: {
      es: "Recorre elementos uno a uno, sin escribir cada paso a mano.",
      en: "Go through items one by one, without writing each step by hand.",
    },
    goal: {
      es: "Usar for con listas y con range() para repetir sobre cada elemento.",
      en: "Use for with lists and with range() to repeat over each item.",
    },
    outcomes: [
      { es: "Recorrer una lista", en: "Loop over a list" },
      { es: "Usar range()", en: "Use range()" },
      { es: "Sumar con un acumulador", en: "Add up with an accumulator" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Para qué sirve un bucle for?",
          en: "What is a for loop for?",
        },
        title: { es: "Uno por uno, en orden", en: "One by one, in order" },
        paragraphs: [
          {
            es: "for toma cada elemento de una colección, en orden, y ejecuta su bloque una vez por elemento. La variable del bucle guarda el elemento actual.",
            en: "for takes each item of a collection, in order, and runs its block once per item. The loop variable stores the current item.",
          },
        ],
        code: "for numero in [1, 2, 3]:\n    print(numero)",
        output: "1\n2\n3",
        takeaway: {
          es: "La palabra in dice de dónde sale cada valor.",
          en: "The word in says where each value comes from.",
        },
      },
      {
        suggestion: {
          es: "¿Qué números da range(3)?",
          en: "What numbers does range(3) give?",
        },
        title: {
          es: "range(): números seguidos",
          en: "range(): consecutive numbers",
        },
        paragraphs: [
          {
            es: "range(3) produce 0, 1 y 2. Empieza en 0 y no incluye el número final.",
            en: "range(3) produces 0, 1 and 2. It starts at 0 and does not include the final number.",
          },
        ],
        code: "for x in range(3):\n    print(x)",
        output: "0\n1\n2",
        takeaway: {
          es: "range(3) son tres números: 0, 1 y 2.",
          en: "range(3) is three numbers: 0, 1 and 2.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo sumo todos los números del bucle?",
          en: "How do I add up all the numbers in the loop?",
        },
        title: { es: "Un acumulador: la suma", en: "An accumulator: the sum" },
        paragraphs: [
          {
            es: "Un acumulador empieza en 0 y va sumando cada valor. Al final guarda el total.",
            en: "An accumulator starts at 0 and adds each value. At the end it holds the total.",
          },
        ],
        code: "total = 0\nfor n in [1, 2, 3]:\n    total = total + n\nprint(total)",
        output: "6",
        steps: [
          {
            code: "total = total + n",
            description: {
              es: "Vuelta 1: 0 + 1 = 1. Vuelta 2: 1 + 2 = 3. Vuelta 3: 3 + 3 = 6.",
              en: "Pass 1: 0 + 1 = 1. Pass 2: 1 + 2 = 3. Pass 3: 3 + 3 = 6.",
            },
          },
          {
            code: "print(total)",
            description: {
              es: "Mostramos el total acumulado: 6.",
              en: "Display the accumulated total: 6.",
            },
          },
        ],
        takeaway: {
          es: "El acumulador se crea antes del bucle y se actualiza dentro.",
          en: "The accumulator is created before the loop and updated inside it.",
        },
      },
    ],
  },
  "1.8": {
    intro: {
      es: "Guarda varios valores juntos en una sola lista y accede a ellos por posición.",
      en: "Store several values together in one list and reach them by position.",
    },
    goal: {
      es: "Crear listas, agregar con append(), contar con len() y leer por índice.",
      en: "Create lists, add with append(), count with len() and read by index.",
    },
    outcomes: [
      { es: "Crear una lista", en: "Create a list" },
      { es: "Agregar un elemento", en: "Add an item" },
      { es: "Leer por posición", en: "Read by position" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Para qué sirve una lista?",
          en: "What is a list for?",
        },
        title: {
          es: "Varios valores, un nombre",
          en: "Several values, one name",
        },
        paragraphs: [
          {
            es: "Una lista guarda varios valores juntos, separados por comas y entre corchetes. Los valores pueden crecer con el tiempo.",
            en: "A list stores several values together, separated by commas and inside brackets. Values can grow over time.",
          },
        ],
        code: "a = [1, 2]\nprint(a)",
        output: "[1, 2]",
        takeaway: {
          es: "Los corchetes [ ] crean la lista; las comas separan los valores.",
          en: "Brackets [ ] create the list; commas separate the values.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo agrego un valor al final?",
          en: "How do I add a value at the end?",
        },
        title: {
          es: "append() agrega al final",
          en: "append() adds at the end",
        },
        paragraphs: [
          {
            es: "append() agrega un elemento al final de la lista. La variable original cambia: no hace falta asignar de nuevo.",
            en: "append() adds an item at the end of the list. The original variable changes: no reassignment is needed.",
          },
        ],
        code: "a = [1, 2]\na.append(3)\nprint(a)\nprint(len(a))",
        output: "[1, 2, 3]\n3",
        steps: [
          {
            code: "a.append(3)",
            description: {
              es: "Agrega el 3 al final: la lista pasa a tener tres elementos.",
              en: "Adds 3 at the end: the list now has three items.",
            },
          },
          {
            code: "len(a)",
            description: {
              es: "len() cuenta los elementos: 3.",
              en: "len() counts the items: 3.",
            },
          },
        ],
        takeaway: {
          es: "append() cambia la lista original; len() cuenta cuántos elementos hay.",
          en: "append() changes the original list; len() counts how many items there are.",
        },
      },
      {
        suggestion: {
          es: "¿Qué valor está en la posición 0?",
          en: "Which value is at position 0?",
        },
        title: { es: "Posiciones desde 0", en: "Positions start at 0" },
        paragraphs: [
          {
            es: "Cada elemento tiene una posición llamada índice. La primera es 0, la segunda es 1, y así sigue.",
            en: "Each item has a position called an index. The first is 0, the second is 1, and so on.",
          },
        ],
        code: "print([10, 20, 30][0])",
        output: "10",
        takeaway: {
          es: "El primer elemento siempre está en el índice 0.",
          en: "The first item is always at index 0.",
        },
      },
    ],
  },
  "1.9": {
    intro: {
      es: "Agrupa pasos en una función para reutilizarlos con otros datos.",
      en: "Group steps into a function to reuse them with other data.",
    },
    goal: {
      es: "Definir una función con def, recibir parámetros y devolver un resultado con return.",
      en: "Define a function with def, receive parameters and return a result with return.",
    },
    outcomes: [
      { es: "Crear una función", en: "Create a function" },
      { es: "Pasar datos de entrada", en: "Pass input data" },
      { es: "Devolver un resultado", en: "Return a result" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué guarda una función?",
          en: "What does a function store?",
        },
        title: {
          es: "Pasos con nombre propio",
          en: "Steps with their own name",
        },
        paragraphs: [
          {
            es: "Una función agrupa instrucciones bajo un nombre. La creas una vez con def y la usas cuantas veces quieras, con datos distintos.",
            en: "A function groups instructions under a name. You create it once with def and use it as many times as you like, with different data.",
          },
        ],
        code: "def double(x):\n    return x * 2\n\nprint(double(3))",
        output: "6",
        takeaway: {
          es: "def crea la función; llamarla por su nombre la ejecuta.",
          en: "def creates the function; calling it by name runs it.",
        },
      },
      {
        suggestion: {
          es: "¿Qué es el parámetro x?",
          en: "What is the parameter x?",
        },
        title: {
          es: "Parámetros: datos de entrada",
          en: "Parameters: input data",
        },
        paragraphs: [
          {
            es: "Los parámetros son los datos que la función recibe. Al llamarla, cada valor ocupa un parámetro, en orden.",
            en: "Parameters are the data the function receives. When you call it, each value fills a parameter, in order.",
          },
        ],
        code: 'def greet():\n    return "Hola"\n\nprint(greet())',
        output: "Hola",
        steps: [
          {
            code: "def greet():",
            description: {
              es: "Creamos la función greet, sin parámetros.",
              en: "Create the function greet, without parameters.",
            },
          },
          {
            code: 'return "Hola"',
            description: {
              es: "Al ejecutarla, devuelve el texto Hola.",
              en: "When it runs, it returns the text Hola.",
            },
          },
        ],
        takeaway: {
          es: "Al llamar double(3), el 3 llega como parámetro x.",
          en: "When you call double(3), the 3 arrives as parameter x.",
        },
      },
      {
        suggestion: {
          es: "¿Cuál es la diferencia entre return y print?",
          en: "What is the difference between return and print?",
        },
        title: {
          es: "return devuelve, print muestra",
          en: "return returns, print displays",
        },
        paragraphs: [
          {
            es: "return entrega un valor a quien llamó la función, para guardarlo o usarlo. print solo muestra en pantalla y no devuelve nada útil.",
            en: "return hands a value back to whoever called the function, to store or use it. print only displays on the screen and returns nothing useful.",
          },
        ],
        code: "def add(a, b):\n    return a + b\n\ntotal = add(2, 3)\nprint(total)",
        output: "5",
        takeaway: {
          es: "Si quieres usar el resultado después, la función debe devolverlo con return.",
          en: "If you want to use the result later, the function must return it with return.",
        },
      },
    ],
  },
  "1.10": {
    intro: {
      es: "Los errores son mensajes: aprende a leerlos para corregir tu código.",
      en: "Errors are messages: learn to read them to fix your code.",
    },
    goal: {
      es: "Reconocer errores comunes: paréntesis, comillas, nombres no creados y tipos mezclados.",
      en: "Recognize common errors: parentheses, quotes, names never created and mixed types.",
    },
    outcomes: [
      {
        es: "Cerrar paréntesis y comillas",
        en: "Close parentheses and quotes",
      },
      {
        es: "Crear el nombre antes de usarlo",
        en: "Create the name before using it",
      },
      {
        es: "No mezclar texto con números",
        en: "Do not mix text with numbers",
      },
    ],
    pages: [
      {
        suggestion: {
          es: '¿Por qué falla print("Hola" sin cerrar?',
          en: 'Why does print("Hola" unclosed fail?',
        },
        title: { es: "Lo que falta se nota", en: "What is missing shows" },
        paragraphs: [
          {
            es: "Todo lo que se abre se cierra: cada ( necesita su ) y cada comilla necesita su pareja. Si falta uno, Python no puede leer la instrucción.",
            en: "Everything that opens must close: each ( needs its ) and each quote needs its pair. If one is missing, Python cannot read the instruction.",
          },
        ],
        code: 'print("Hola")',
        output: "Hola",
        takeaway: {
          es: "Revisa paréntesis y comillas primero: son el error más común.",
          en: "Check parentheses and quotes first: they are the most common error.",
        },
      },
      {
        suggestion: {
          es: "¿Qué pasa si uso un nombre que nunca creé?",
          en: "What happens if I use a name I never created?",
        },
        title: {
          es: "Primero se crea, después se usa",
          en: "First create it, then use it",
        },
        paragraphs: [
          {
            es: "Un nombre solo existe después de guardar un valor en él. Si print() usa un nombre que nunca creaste, Python avisa con un NameError.",
            en: "A name only exists after storing a value in it. If print() uses a name you never created, Python warns with a NameError.",
          },
        ],
        code: 'mensaje = "Hola"\nprint(mensaje)',
        output: "Hola",
        takeaway: {
          es: "Guarda el valor antes de usar el nombre.",
          en: "Store the value before using the name.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué no puedo sumar texto y número?",
          en: "Why can't I add text and a number?",
        },
        title: {
          es: "Texto con texto, número con número",
          en: "Text with text, numbers with numbers",
        },
        paragraphs: [
          {
            es: 'print("tengo " + 3) falla: + no sabe unir un texto con un número. Convierte el número a texto con str(3), o el texto a número con int("3").',
            en: 'print("tengo " + 3) fails: + does not know how to join text with a number. Convert the number to text with str(3), or the text to a number with int("3").',
          },
        ],
        code: "numero = 3\nprint(numero + 2)",
        output: "5",
        steps: [
          {
            code: "numero = 3",
            description: {
              es: "Guardamos un número, sin comillas.",
              en: "Store a number, without quotes.",
            },
          },
          {
            code: "print(numero + 2)",
            description: {
              es: "Número más número: el resultado es 5.",
              en: "Number plus number: the result is 5.",
            },
          },
        ],
        takeaway: {
          es: "Ante un error, lee la última línea del mensaje: dice qué pasó y dónde.",
          en: "When faced with an error, read the last line of the message: it says what happened and where.",
        },
      },
    ],
  },
  "2.1": {
    intro: {
      es: "Ya conoces las listas. Ahora aprende a copiarlas sin compartirlas.",
      en: "You already know lists. Now learn to copy them without sharing them.",
    },
    goal: {
      es: "Distinguir b = a (mismo objeto) de b = a.copy() (lista nueva).",
      en: "Tell b = a (same object) apart from b = a.copy() (new list).",
    },
    outcomes: [
      {
        es: "Saber cuándo dos nombres comparten lista",
        en: "Know when two names share a list",
      },
      { es: "Copiar una lista con copy()", en: "Copy a list with copy()" },
      { es: "Predecir qué lista cambia", en: "Predict which list changes" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Por qué b.append(2) también cambia a?",
          en: "Why does b.append(2) also change a?",
        },
        title: {
          es: "Dos nombres, una misma lista",
          en: "Two names, one same list",
        },
        paragraphs: [
          {
            es: "En la Unidad 1 aprendiste que b = a no crea una copia: los dos nombres apuntan a la misma lista. Por eso, si b agrega un elemento, a también lo muestra.",
            en: "In Unit 1 you learned that b = a does not copy: both names point to the same list. So if b adds an item, a shows it too.",
          },
        ],
        code: "a = [1]\nb = a\nb.append(2)\nprint(a)",
        output: "[1, 2]",
        takeaway: {
          es: "Asignar un nombre no copia la lista: solo le pone otro nombre.",
          en: "Assigning a name does not copy the list: it only gives it another name.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo hago una copia de verdad?",
          en: "How do I make a real copy?",
        },
        title: { es: "copy(): una lista nueva", en: "copy(): a new list" },
        paragraphs: [
          {
            es: "a.copy() crea una lista nueva con los mismos valores. Ahora b tiene su propia lista y a no cambia cuando b crece.",
            en: "a.copy() creates a new list with the same values. Now b has its own list and a does not change when b grows.",
          },
        ],
        code: "a = [1]\nb = a.copy()\nb.append(2)\nprint(a)",
        output: "[1]",
        takeaway: {
          es: "copy() separa las listas: cada una cambia por su cuenta.",
          en: "copy() separates the lists: each one changes on its own.",
        },
      },
      {
        suggestion: {
          es: "¿Y si la lista tiene otra lista adentro?",
          en: "What if the list has another list inside?",
        },
        title: {
          es: "Ojo: la copia es superficial",
          en: "Watch out: the copy is shallow",
        },
        paragraphs: [
          {
            es: "copy() copia el primer nivel. Si adentro hay otra lista, esa parte interna sigue compartida. Es un detalle fino: por ahora basta saber que existe.",
            en: "copy() copies the first level. If there is another list inside, that inner part is still shared. It is a fine detail: for now, just knowing it exists is enough.",
          },
        ],
        code: "a = [[1]]\nb = a.copy()\nb[0].append(2)\nprint(a)",
        output: "[[1, 2]]",
        steps: [
          {
            code: "b = a.copy()",
            description: {
              es: "La lista exterior es nueva, pero la interior es la misma.",
              en: "The outer list is new, but the inner one is the same.",
            },
          },
          {
            code: "b[0].append(2)",
            description: {
              es: "Cambia la lista interior compartida, así que a también la ve.",
              en: "It changes the shared inner list, so a sees it too.",
            },
          },
        ],
        takeaway: {
          es: "copy() copia un nivel. Si necesitas copia total, se usa copy.deepcopy (lo verás en la Unidad 4).",
          en: "copy() copies one level. For a full copy, use copy.deepcopy (you will see it in Unit 4).",
        },
      },
    ],
  },
  "2.2": {
    intro: {
      es: "Tuplas que no cambian y sets que no repiten nada.",
      en: "Tuples that never change and sets that never repeat.",
    },
    goal: {
      es: "Crear tuplas con () y sets con {}, y agregar elementos con add().",
      en: "Create tuples with () and sets with {}, and add items with add().",
    },
    outcomes: [
      {
        es: "Usar una tupla como lista que no cambia",
        en: "Use a tuple like a list that cannot change",
      },
      {
        es: "Crear un set sin duplicados",
        en: "Create a set without duplicates",
      },
      { es: "Agregar un valor con add()", en: "Add a value with add()" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿En qué se diferencia una tupla de una lista?",
          en: "How is a tuple different from a list?",
        },
        title: {
          es: "Tupla: lista que no cambia",
          en: "Tuple: a list that cannot change",
        },
        paragraphs: [
          {
            es: "Una tupla se parece a una lista: guarda varios valores en orden. La diferencia: no puedes cambiarla después. Se escribe con paréntesis (1, 2).",
            en: "A tuple looks like a list: it stores several values in order. The difference: you cannot change it later. It is written with parentheses (1, 2).",
          },
        ],
        code: "print((1, 2)[0])",
        output: "1",
        takeaway: {
          es: "Tupla = valores en orden, que no cambian. Lista = sí cambian.",
          en: "Tuple = ordered values that do not change. List = they do change.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué len({1, 1, 2}) da 2?",
          en: "Why does len({1, 1, 2}) give 2?",
        },
        title: { es: "Set: sin repetidos", en: "Set: no repeats" },
        paragraphs: [
          {
            es: "Un set guarda valores únicos: si algo se repite, queda una sola vez. El orden no importa; lo que importa es que no haya duplicados.",
            en: "A set stores unique values: if something repeats, only one copy stays. Order does not matter; what matters is no duplicates.",
          },
        ],
        code: "print(len({1, 1, 2}))",
        output: "2",
        takeaway: {
          es: "Los sets eliminan duplicados automáticamente.",
          en: "Sets remove duplicates automatically.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo agrego un valor a un set?",
          en: "How do I add a value to a set?",
        },
        title: {
          es: "add() suma sin repetir",
          en: "add() adds without repeating",
        },
        paragraphs: [
          {
            es: "add() agrega un valor al set. Si el valor ya estaba, no pasa nada: el set sigue igual, sin duplicados.",
            en: "add() adds a value to the set. If the value was already there, nothing happens: the set stays the same, without duplicates.",
          },
        ],
        code: "s = {1}\ns.add(2)\nprint(len(s))\nprint(2 in s)",
        output: "2\nTrue",
        steps: [
          {
            code: "s.add(2)",
            description: {
              es: "Agrega el 2: el set ahora tiene 1 y 2.",
              en: "Adds 2: the set now has 1 and 2.",
            },
          },
          {
            code: "2 in s",
            description: {
              es: "in pregunta si un valor está en el set: True.",
              en: "in asks whether a value is in the set: True.",
            },
          },
        ],
        takeaway: {
          es: "Usa un set cuando solo importen los valores únicos, no el orden.",
          en: "Use a set when only the unique values matter, not the order.",
        },
      },
    ],
  },
  "2.3": {
    intro: {
      es: "Guarda valores con nombre: cada clave tiene un solo valor.",
      en: "Store values with a name: each key has a single value.",
    },
    goal: {
      es: "Crear diccionarios, leer con get() y saber que las claves no se repiten.",
      en: "Create dictionaries, read with get() and know keys never repeat.",
    },
    outcomes: [
      {
        es: "Crear un diccionario clave: valor",
        en: "Create a key: value dictionary",
      },
      {
        es: "Leer sin romper el programa con get()",
        en: "Read safely with get()",
      },
      {
        es: "Entender que una clave vale una vez",
        en: "Understand a key appears once",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cómo guardo un valor con nombre?",
          en: "How do I store a value with a name?",
        },
        title: {
          es: "Diccionario: clave y valor",
          en: "Dictionary: key and value",
        },
        paragraphs: [
          {
            es: 'Un diccionario guarda pares clave: valor, entre llaves {}. Para leer un valor, usas su clave: d["a"].',
            en: 'A dictionary stores key: value pairs, inside braces {}. To read a value, you use its key: d["a"].',
          },
        ],
        code: 'd = {"a": 1}\nprint(d["a"])',
        output: "1",
        takeaway: {
          es: "La clave es el nombre; el valor es lo que guarda.",
          en: "The key is the name; the value is what it stores.",
        },
      },
      {
        suggestion: {
          es: "¿Qué pasa si una clave no existe?",
          en: "What happens if a key does not exist?",
        },
        title: {
          es: "get() pregunta sin romper",
          en: "get() asks without breaking",
        },
        paragraphs: [
          {
            es: 'd["b"] falla si "b" no existe. d.get("b", 0) devuelve el segundo valor (0) cuando la clave no está, sin error.',
            en: 'd["b"] fails if "b" does not exist. d.get("b", 0) returns the second value (0) when the key is missing, with no error.',
          },
        ],
        code: 'print({"a": 2}.get("b", 0))',
        output: "0",
        takeaway: {
          es: "get(clave, defecto) es la forma segura de leer.",
          en: "get(key, default) is the safe way to read.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué len(d) sigue en 1 al repetir la clave?",
          en: "Why does len(d) stay at 1 when the key repeats?",
        },
        title: {
          es: "Una clave, un solo valor",
          en: "One key, one single value",
        },
        paragraphs: [
          {
            es: "Si asignas la misma clave otra vez, el valor se reemplaza. No hay dos entradas con la misma clave: la última gana.",
            en: "If you assign the same key again, the value is replaced. There are no two entries with the same key: the last one wins.",
          },
        ],
        code: 'd = {"a": 1}\nd["a"] = 3\nprint(len(d))\nprint(d["a"])',
        output: "1\n3",
        steps: [
          {
            code: 'd["a"] = 3',
            description: {
              es: 'Reemplaza el valor de "a": ya no vale 1, vale 3.',
              en: 'Replaces the value of "a": it is no longer 1, it is 3.',
            },
          },
          {
            code: "len(d)",
            description: {
              es: "Sigue habiendo una sola clave: el tamaño no crece.",
              en: "There is still a single key: the size does not grow.",
            },
          },
        ],
        takeaway: {
          es: "Las claves son únicas: repetir una clave reemplaza su valor.",
          en: "Keys are unique: repeating a key replaces its value.",
        },
      },
    ],
  },
  "2.4": {
    intro: {
      es: "Crea una lista nueva en una sola línea, sin bucle escrito a mano.",
      en: "Build a new list in one line, without a hand-written loop.",
    },
    goal: {
      es: "Leer una comprensión [x * 2 for x in range(3)] parte por parte.",
      en: "Read a comprehension [x * 2 for x in range(3)] part by part.",
    },
    outcomes: [
      { es: "Reconocer las tres partes", en: "Recognize the three parts" },
      { es: "Crear una lista transformada", en: "Create a transformed list" },
      {
        es: "Filtrar con if dentro de la comprensión",
        en: "Filter with if inside the comprehension",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Dónde está el bucle en una comprensión?",
          en: "Where is the loop in a comprehension?",
        },
        title: {
          es: "Un bucle disfrazado de lista",
          en: "A loop disguised as a list",
        },
        paragraphs: [
          {
            es: "Una comprensión crea una lista nueva recorriendo valores, como un for, pero en una línea. Tiene tres partes: qué guardar, de dónde sale cada x y, opcionalmente, una condición.",
            en: "A comprehension creates a new list by going through values, like a for, but in one line. It has three parts: what to store, where each x comes from and, optionally, a condition.",
          },
        ],
        takeaway: {
          es: "[qué guardar for variable in origen]: ese es el orden.",
          en: "[what to store for variable in source]: that is the order.",
        },
      },
      {
        suggestion: {
          es: "¿Qué lista crea [x * x for x in range(3)]?",
          en: "What list does [x * x for x in range(3)] create?",
        },
        title: { es: "Cada x, al cuadrado", en: "Each x, squared" },
        paragraphs: [
          {
            es: "range(3) da 0, 1 y 2. Para cada uno se calcula x * x y el resultado se guarda en la lista nueva.",
            en: "range(3) gives 0, 1 and 2. For each one, x * x is computed and the result is stored in the new list.",
          },
        ],
        code: "print([x * x for x in range(3)])",
        output: "[0, 1, 4]",
        steps: [
          {
            code: "for x in range(3)",
            description: {
              es: "x recorre 0, 1 y 2.",
              en: "x goes through 0, 1 and 2.",
            },
          },
          {
            code: "x * x",
            description: {
              es: "Se guarda 0, luego 1, luego 4.",
              en: "It stores 0, then 1, then 4.",
            },
          },
        ],
        takeaway: {
          es: "La comprensión no modifica la lista original: crea una nueva.",
          en: "The comprehension does not modify the original list: it creates a new one.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo me quedo solo con los pares?",
          en: "How do I keep only the even numbers?",
        },
        title: {
          es: "Filtrar con if al final",
          en: "Filter with if at the end",
        },
        paragraphs: [
          {
            es: "Un if al final de la comprensión descarta los valores que no cumplen la condición. x % 2 == 0 significa «x es par».",
            en: 'An if at the end of the comprehension discards values that do not meet the condition. x % 2 == 0 means "x is even".',
          },
        ],
        code: "print([x for x in range(4) if x % 2 == 0])",
        output: "[0, 2]",
        takeaway: {
          es: "El if de la comprensión filtra: solo pasan los que cumplen.",
          en: "The comprehension's if filters: only those that pass get in.",
        },
      },
    ],
  },
  "2.5": {
    intro: {
      es: "Funciones que aceptan muchos datos y datos con valor por defecto.",
      en: "Functions that accept many values and values with defaults.",
    },
    goal: {
      es: "Usar *args para recibir varios valores y valores por defecto al definir.",
      en: "Use *args to receive several values and defaults defined by you.",
    },
    outcomes: [
      {
        es: "Recibir varios valores con *args",
        en: "Receive several values with *args",
      },
      {
        es: "Dar un valor por defecto a un parámetro",
        en: "Give a parameter a default value",
      },
      {
        es: "Saber cuándo se evalúan los defectos",
        en: "Know when defaults are evaluated",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cómo recibo muchos números en una función?",
          en: "How does a function receive many numbers?",
        },
        title: {
          es: "*args: una lista de valores",
          en: "*args: a list of values",
        },
        paragraphs: [
          {
            es: "Con *args, todos los valores extra llegan juntos como una lista llamada args. La función no necesita saber cuántos serán.",
            en: "With *args, all extra values arrive together as a list called args. The function does not need to know how many there will be.",
          },
        ],
        code: "def f(*args):\n    return len(args)\n\nprint(f(1, 2, 3))",
        output: "3",
        steps: [
          {
            code: "def f(*args):",
            description: {
              es: "args guarda (1, 2, 3) como una lista de valores.",
              en: "args stores (1, 2, 3) as a list of values.",
            },
          },
          {
            code: "len(args)",
            description: {
              es: "Hay tres valores: devuelve 3.",
              en: "There are three values: it returns 3.",
            },
          },
        ],
        takeaway: {
          es: "El asterisco reúne todos los valores sobrantes en args.",
          en: "The asterisk gathers all remaining values into args.",
        },
      },
      {
        suggestion: {
          es: "¿Qué pasa si no paso un argumento?",
          en: "What happens if I pass no argument?",
        },
        title: { es: "Valor por defecto", en: "Default value" },
        paragraphs: [
          {
            es: "Un parámetro puede tener un valor por defecto: x=2. Si al llamar no pasas ese dato, se usa el defecto.",
            en: "A parameter can have a default value: x=2. If you do not pass that data when calling, the default is used.",
          },
        ],
        code: "def f(x=2):\n    return x + 1\n\nprint(f())\nprint(f(10))",
        output: "3\n11",
        takeaway: {
          es: "Con defecto, llamar sin dato también funciona.",
          en: "With a default, calling without data also works.",
        },
      },
      {
        suggestion: {
          es: "¿Cuándo se calcula el valor por defecto?",
          en: "When is the default value computed?",
        },
        title: {
          es: "El defecto se crea una vez, al definir",
          en: "The default is created once, at definition",
        },
        paragraphs: [
          {
            es: "Los valores por defecto se evalúan una sola vez, cuando se define la función, no en cada llamada. Por eso un defecto como [] sería compartido: evita defectos mutables.",
            en: "Default values are evaluated once, when the function is defined, not on each call. That is why a default like [] would be shared: avoid mutable defaults.",
          },
        ],
        code: "def f(x=2):\n    return x\n\nprint(f())\nprint(f())",
        output: "2\n2",
        takeaway: {
          es: "Defecto simple (un número) = seguro. Defecto lista [] = compartido, evítalo.",
          en: "Simple default (a number) = safe. List default [] = shared, avoid it.",
        },
      },
    ],
  },
  "2.6": {
    intro: {
      es: "Dónde busca Python el valor de un nombre, paso a paso.",
      en: "Where Python looks for a name's value, step by step.",
    },
    goal: {
      es: "Entender la búsqueda LEGB y cuándo una variable es local o global.",
      en: "Understand the LEGB search and when a variable is local or global.",
    },
    outcomes: [
      {
        es: "Seguir el orden: local, luego global",
        en: "Follow the order: local, then global",
      },
      {
        es: "Saber que asignar dentro crea un nombre local",
        en: "Know assigning inside creates a local name",
      },
      {
        es: "Cambiar la global con global",
        en: "Change the global with global",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Dónde busca Python primero un nombre?",
          en: "Where does Python look for a name first?",
        },
        title: {
          es: "LEGB: de adentro hacia afuera",
          en: "LEGB: from inside out",
        },
        paragraphs: [
          {
            es: "Python busca un nombre primero en el ámbito local (dentro de la función), luego en los ámbitos que la envuelven, después en el global del archivo y al final en los nombres ya incorporados. Por eso se llama LEGB.",
            en: "Python looks for a name first in the local scope (inside the function), then in enclosing scopes, then in the file's global scope and finally in built-in names. That is why it is called LEGB.",
          },
        ],
        takeaway: {
          es: "Local primero; si no está ahí, sigue hacia afuera.",
          en: "Local first; if it is not there, it keeps going outward.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué print(f(), x) muestra 2 y 1?",
          en: "Why does print(f(), x) show 2 and 1?",
        },
        title: {
          es: "Asignar adentro crea un nombre nuevo",
          en: "Assigning inside creates a new name",
        },
        paragraphs: [
          {
            es: "Si dentro de la función escribes x = 2, esa x es local: es otra variable, distinta de la global. Por eso f() devuelve 2 pero la x de afuera sigue valiendo 1.",
            en: "If inside the function you write x = 2, that x is local: it is another variable, different from the global one. So f() returns 2 but the outside x is still 1.",
          },
        ],
        code: "x = 1\ndef f():\n    x = 2\n    return x\n\nprint(f(), x)",
        output: "2 1",
        steps: [
          {
            code: "x = 2",
            description: {
              es: "Dentro de f, x es un nombre nuevo y local.",
              en: "Inside f, x is a new local name.",
            },
          },
          {
            code: "print(f(), x)",
            description: {
              es: "f() vale 2 (local); la x global sigue en 1.",
              en: "f() is 2 (local); the global x is still 1.",
            },
          },
        ],
        takeaway: {
          es: "Asignar dentro de una función crea un nombre local, aunque ya exista uno global igual.",
          en: "Assigning inside a function creates a local name, even if a global one already exists.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo cambio la variable global desde adentro?",
          en: "How do I change the global variable from inside?",
        },
        title: {
          es: "global: avisar antes de asignar",
          en: "global: announce before assigning",
        },
        paragraphs: [
          {
            es: "Si quieres que la asignación cambie la variable global, escribe global x antes. Sin esa frase, Python crea una local.",
            en: "If you want the assignment to change the global variable, write global x first. Without that phrase, Python creates a local one.",
          },
        ],
        code: "x = 1\ndef f():\n    global x\n    x = 2\n\nf()\nprint(x)",
        output: "2",
        steps: [
          {
            code: "global x",
            description: {
              es: "Avisa: «esta x es la global».",
              en: 'It announces: "this x is the global one".',
            },
          },
          {
            code: "x = 2",
            description: {
              es: "Ahora sí cambia la x de afuera.",
              en: "Now the outside x really changes.",
            },
          },
        ],
        takeaway: {
          es: "global se escribe antes de asignar, dentro de la función.",
          en: "global is written before assigning, inside the function.",
        },
      },
    ],
  },
  "2.7": {
    intro: {
      es: "Cuando algo falla a mitad de camino, atrapa el error y sigue.",
      en: "When something fails halfway, catch the error and keep going.",
    },
    goal: {
      es: "Usar try/except/else/finally para recuperarse de un error común.",
      en: "Use try/except/else/finally to recover from a common error.",
    },
    outcomes: [
      { es: "Atrapar un error con except", en: "Catch an error with except" },
      {
        es: "Ejecutar código solo si no hubo error (else)",
        en: "Run code only on success (else)",
      },
      { es: "Siempre limpiar con finally", en: "Always clean up with finally" },
    ],
    pages: [
      {
        suggestion: {
          es: '¿Cómo sigo si int("x") falla?',
          en: 'How do I continue if int("x") fails?',
        },
        title: {
          es: "try: intenta; except: atrapa",
          en: "try: attempt; except: catch",
        },
        paragraphs: [
          {
            es: "El bloque try contiene lo que puede fallar. Si falla con el tipo indicado, el programa salta a except y continúa, sin romperse.",
            en: "The try block holds what may fail. If it fails with the given type, the program jumps to except and continues, without breaking.",
          },
        ],
        code: 'try:\n    int("x")\nexcept ValueError:\n    print("bad")',
        output: "bad",
        steps: [
          {
            code: 'int("x")',
            description: {
              es: '"x" no es un número: surge un ValueError.',
              en: '"x" is not a number: a ValueError arises.',
            },
          },
          {
            code: 'print("bad")',
            description: {
              es: "except atrapa el error y muestra bad.",
              en: "except catches the error and shows bad.",
            },
          },
        ],
        takeaway: {
          es: "except nombra el tipo de error que atrapa, por ejemplo ValueError.",
          en: "except names the type of error it catches, for example ValueError.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo sé si salió bien?",
          en: "How do I know it worked?",
        },
        title: {
          es: "else: solo si no hubo error",
          en: "else: only when there was no error",
        },
        paragraphs: [
          {
            es: "El bloque else se ejecuta únicamente si el try terminó sin errores. Es el lugar para el «camino feliz» después de intentar algo riesgoso.",
            en: 'The else block runs only if try finished without errors. It is the place for the "happy path" after trying something risky.',
          },
        ],
        code: 'try:\n    x = 1\nexcept ValueError:\n    print("bad")\nelse:\n    print("ok")',
        output: "ok",
        takeaway: {
          es: "try sin error → else. try con error → except.",
          en: "try without error → else. try with error → except.",
        },
      },
      {
        suggestion: {
          es: "¿Y si quiero que algo pase siempre?",
          en: "What if I want something to always happen?",
        },
        title: {
          es: "finally: siempre, pase lo que pase",
          en: "finally: always, no matter what",
        },
        paragraphs: [
          {
            es: "finally se ejecuta al salir del try, haya habido error o no. Es el sitio para cerrar archivos, guardar cambios o soltar recursos.",
            en: "finally runs when leaving try, error or not. It is the place to close files, save changes or release resources.",
          },
        ],
        code: 'try:\n    int("x")\nexcept ValueError:\n    print("bad")\nfinally:\n    print("done")',
        output: "bad\ndone",
        takeaway: {
          es: "finally siempre corre: úsalo para limpiar, no para lógica principal.",
          en: "finally always runs: use it for cleanup, not main logic.",
        },
      },
    ],
  },
  "2.8": {
    intro: {
      es: "Lee y escribe archivos sin olvidarte de cerrarlos.",
      en: "Read and write files without forgetting to close them.",
    },
    goal: {
      es: "Usar with para abrir un archivo y leerlo; with lo cierra solo.",
      en: "Use with to open a file and read it; with closes it for you.",
    },
    outcomes: [
      {
        es: "Abrir y leer un archivo con with",
        en: "Open and read a file with with",
      },
      { es: "Saber que with cierra siempre", en: "Know with always closes" },
      { es: "Escribir texto en un archivo", en: "Write text to a file" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Por qué usar with y no solo open?",
          en: "Why use with and not just open?",
        },
        title: {
          es: "with abre y cierra por ti",
          en: "with opens and closes for you",
        },
        paragraphs: [
          {
            es: "with abre un archivo, te deja trabajar dentro de su bloque y lo cierra al salir, incluso si ocurre un error. Olvidar cerrar un archivo puede perder datos.",
            en: "with opens a file, lets you work inside its block and closes it on exit, even if an error occurs. Forgetting to close a file can lose data.",
          },
        ],
        code: 'from io import StringIO\nwith StringIO("hi") as f:\n    print(f.read())',
        output: "hi",
        takeaway: {
          es: "with ... as f: abre, trabajas, y al salir se cierra solo.",
          en: "with ... as f: it opens, you work, and on exit it closes by itself.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo leo solo una parte?",
          en: "How do I read only part of it?",
        },
        title: { es: "Leer por partes", en: "Read in parts" },
        paragraphs: [
          {
            es: "read(n) lee n caracteres. Aquí StringIO hace de archivo de ejemplo en memoria, sin tocar el disco.",
            en: "read(n) reads n characters. Here StringIO plays the role of an in-memory example file, without touching the disk.",
          },
        ],
        code: 'from io import StringIO\nf = StringIO("abc")\nprint(f.read(2))',
        output: "ab",
        steps: [
          {
            code: 'StringIO("abc")',
            description: {
              es: "Crea un archivo en memoria con el texto abc.",
              en: "Creates an in-memory file with the text abc.",
            },
          },
          {
            code: "f.read(2)",
            description: {
              es: "Lee los dos primeros caracteres: ab.",
              en: "Reads the first two characters: ab.",
            },
          },
        ],
        takeaway: {
          es: "read() sin número lee todo; read(2) lee dos caracteres.",
          en: "read() with no number reads everything; read(2) reads two characters.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo escribo en un archivo?",
          en: "How do I write to a file?",
        },
        title: { es: "Escribir con write()", en: "Write with write()" },
        paragraphs: [
          {
            es: 'Con el modo "w", write() escribe texto en el archivo. with garantiza que el archivo se cierre y los cambios se guarden al salir del bloque.',
            en: 'With mode "w", write() writes text into the file. with guarantees the file closes and the changes are saved on exiting the block.',
          },
        ],
        code: 'from io import StringIO\nf = StringIO()\nwith f as out:\n    out.write("hola")\n    print(f.getvalue())',
        output: "hola",
        takeaway: {
          es: 'open(nombre, "w") + write() + with = escritura segura.',
          en: 'open(name, "w") + write() + with = safe writing.',
        },
      },
    ],
  },
  "2.9": {
    intro: {
      es: "Trae herramientas de otros módulos sin reescribirlas.",
      en: "Bring tools from other modules without rewriting them.",
    },
    goal: {
      es: 'Usar import y from ... import, y reconocer __name__ == "__main__".',
      en: 'Use import and from ... import, and recognize __name__ == "__main__".',
    },
    outcomes: [
      { es: "Importar un módulo completo", en: "Import a whole module" },
      { es: "Importar solo una función", en: "Import just one function" },
      { es: "Reconocer el bloque principal", en: "Recognize the main block" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cómo uso las funciones de math?",
          en: "How do I use math's functions?",
        },
        title: {
          es: "import trae el módulo entero",
          en: "import brings the whole module",
        },
        paragraphs: [
          {
            es: "import math carga el módulo math. Sus funciones se usan con punto: math.isqrt(9). Nada más que escribir import.",
            en: "import math loads the math module. Its functions are used with a dot: math.isqrt(9). Nothing else to write.",
          },
        ],
        code: "import math\nprint(math.isqrt(9))",
        output: "3",
        takeaway: {
          es: "import math → se usa math.algo().",
          en: "import math → you use math.something().",
        },
      },
      {
        suggestion: {
          es: "¿Y si solo necesito una función?",
          en: "What if I only need one function?",
        },
        title: {
          es: "from ... import: solo lo que pides",
          en: "from ... import: only what you ask",
        },
        paragraphs: [
          {
            es: "from math import ceil trae solo ceil. Después lo llamas directamente, sin el math. delante.",
            en: "from math import ceil brings only ceil. Afterwards you call it directly, without the math. prefix.",
          },
        ],
        code: "from math import ceil\nprint(ceil(2.1))",
        output: "3",
        steps: [
          {
            code: "from math import ceil",
            description: {
              es: "Trae únicamente la función ceil.",
              en: "Brings only the ceil function.",
            },
          },
          {
            code: "ceil(2.1)",
            description: {
              es: "Redondea hacia arriba: 3.",
              en: "Rounds up: 3.",
            },
          },
        ],
        takeaway: {
          es: "from X import f → llamas f() a secas.",
          en: "from X import f → you call f() directly.",
        },
      },
      {
        suggestion: {
          es: '¿Qué significa __name__ == "__main__"?',
          en: 'What does __name__ == "__main__" mean?',
        },
        title: {
          es: "El bloque que solo corre al ejecutar",
          en: "The block that runs only when executed",
        },
        paragraphs: [
          {
            es: 'Cuando ejecutas un archivo directamente, su nombre especial __name__ vale "__main__". Si otro archivo lo importa, vale el nombre del módulo. Así separas ejemplo de uso real.',
            en: 'When you run a file directly, its special name __name__ is "__main__". If another file imports it, it is the module\'s name. That separates demo runs from real use.',
          },
        ],
        code: 'if __name__ == "__main__":\n    print("entry")',
        output: "entry",
        takeaway: {
          es: 'if __name__ == "__main__": corre solo al ejecutar el archivo, no al importarlo.',
          en: 'if __name__ == "__main__": runs only when the file is executed, not when imported.',
        },
      },
    ],
  },
  "2.10": {
    intro: {
      es: "Junta todo lo de la unidad en un programa pequeño y ordenado.",
      en: "Put the whole unit together in one small, tidy program.",
    },
    goal: {
      es: "Contar elementos con un diccionario y funciones pequeñas reutilizables.",
      en: "Count items with a dictionary and small reusable functions.",
    },
    outcomes: [
      {
        es: "Contar repeticiones con un diccionario",
        en: "Count repetitions with a dictionary",
      },
      {
        es: "Separar el trabajo en funciones pequeñas",
        en: "Split the work into small functions",
      },
      {
        es: "Combinar bucle, dict y función",
        en: "Combine loop, dict and function",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Por qué separar funciones pequeñas?",
          en: "Why split into small functions?",
        },
        title: {
          es: "Piezas pequeñas, programa claro",
          en: "Small pieces, clear program",
        },
        paragraphs: [
          {
            es: "Una función que hace una sola cosa se puede probar sola y se entiende de un vistazo. Separar facilita encontrar errores: cada pieza se revisa por separado.",
            en: "A function that does one thing can be tested alone and understood at a glance. Splitting makes bugs easy to find: each piece is checked on its own.",
          },
        ],
        code: "def total(xs):\n    return sum(xs)\n\nprint(total([2, 3]))",
        output: "5",
        takeaway: {
          es: "total() suma y devuelve; la llamada decide qué mostrar.",
          en: "total() adds and returns; the caller decides what to show.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo cuento cuántas veces aparece cada cosa?",
          en: "How do I count how many times each thing appears?",
        },
        title: {
          es: "Contar con un diccionario",
          en: "Count with a dictionary",
        },
        paragraphs: [
          {
            es: "Un diccionario guarda el conteo: cada vez que un elemento aparece, sumas 1 a su clave con d.get(x, 0) + 1 (0 si aún no estaba).",
            en: "A dictionary holds the count: each time an item appears, you add 1 to its key with d.get(x, 0) + 1 (0 if it was not there yet).",
          },
        ],
        code: 'd = {}\nfor x in ["a", "a"]:\n    d[x] = d.get(x, 0) + 1\nprint(d["a"])',
        output: "2",
        steps: [
          {
            code: 'd.get("a", 0) + 1',
            description: {
              es: "Primera vez: 0 + 1 = 1. Segunda vez: 1 + 1 = 2.",
              en: "First time: 0 + 1 = 1. Second time: 1 + 1 = 2.",
            },
          },
          {
            code: 'print(d["a"])',
            description: {
              es: 'El conteo final de "a" es 2.',
              en: 'The final count of "a" is 2.',
            },
          },
        ],
        takeaway: {
          es: "get con defecto 0 hace que contar no falle en la primera vez.",
          en: "get with default 0 makes counting work on the first pass.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo queda todo junto?",
          en: "How does it all fit together?",
        },
        title: {
          es: "Mini proyecto: contar palabras",
          en: "Mini project: count words",
        },
        paragraphs: [
          {
            es: "Ahora junta las piezas: una función que cuenta, un bucle que recorre y un diccionario que acumula. El programa principal solo llama y muestra.",
            en: "Now join the pieces: a counting function, a loop that goes through items and a dictionary that accumulates. The main program only calls and displays.",
          },
        ],
        code: 'def contar(items):\n    d = {}\n    for x in items:\n        d[x] = d.get(x, 0) + 1\n    return d\n\nprint(contar(["a", "b", "a"]))',
        output: "{'a': 2, 'b': 1}",
        takeaway: {
          es: "Función pequeña + bucle + diccionario = programa completo y legible.",
          en: "Small function + loop + dictionary = complete, readable program.",
        },
      },
    ],
  },
  "3.1": {
    intro: {
      es: "Valores que se calculan uno a uno, solo cuando los pides.",
      en: "Values computed one at a time, only when you ask for them.",
    },
    goal: {
      es: "Distinguir lista (todo ya) de generador (bajo demanda) y consumirlo una sola vez.",
      en: "Tell a list (everything now) from a generator (on demand) and consume it once.",
    },
    outcomes: [
      { es: "Explicar la evaluación perezosa", en: "Explain lazy evaluation" },
      {
        es: "Crear un generador con yield",
        en: "Create a generator with yield",
      },
      {
        es: "Saber que un generador se agota",
        en: "Know a generator runs out",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cuándo se calcula cada valor en un generador?",
          en: "When is each value computed in a generator?",
        },
        title: {
          es: "La lista calcula todo ya; el generador, al pedir",
          en: "A list computes everything now; a generator, on request",
        },
        paragraphs: [
          {
            es: "La comprensión de la Unidad 2 con corchetes crea la lista completa de inmediato. Con paréntesis, (x for x in ...), no crea nada todavía: es una fábrica que produce cada valor cuando alguien lo pide. Eso es evaluación perezosa.",
            en: "Unit 2's comprehension with brackets builds the whole list immediately. With parentheses, (x for x in ...), nothing is created yet: it is a factory that produces each value when asked. That is lazy evaluation.",
          },
        ],
        code: "g = (x * x for x in range(3))\nprint(next(g))",
        output: "0",
        takeaway: {
          es: "[...] = lista completa ya. (...) = valores bajo demanda.",
          en: "[...] = complete list now. (...) = values on demand.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué la segunda lista sale vacía?",
          en: "Why does the second list come out empty?",
        },
        title: {
          es: "Un generador se consume una vez",
          en: "A generator is consumed once",
        },
        paragraphs: [
          {
            es: "list(g) recorre el generador hasta el final y lo deja vacío. La segunda vez no queda nada por recorrer: un generador es de un solo uso, como una fila de tickets ya entregados.",
            en: "list(g) goes through the generator to the end and leaves it empty. The second time nothing is left to go through: a generator is single-use, like a row of tickets already handed out.",
          },
        ],
        code: "g = (x for x in range(3))\nprint(list(g))\nprint(list(g))",
        output: "[0, 1, 2]\n[]",
        steps: [
          {
            code: "list(g)",
            description: {
              es: "Primera vez: consume 0, 1 y 2; el generador queda vacío.",
              en: "First time: consumes 0, 1 and 2; the generator is left empty.",
            },
          },
          {
            code: "list(g)",
            description: {
              es: "Segunda vez: no queda nada, la salida es [].",
              en: "Second time: nothing remains, the output is [].",
            },
          },
        ],
        takeaway: {
          es: "Si necesitas recorrerlo dos veces, crea uno nuevo o guárdalo en una lista.",
          en: "If you need to go through it twice, create a new one or store it in a list.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo creo mi propio generador?",
          en: "How do I create my own generator?",
        },
        title: {
          es: "yield pausa la función y entrega un valor",
          en: "yield pauses the function and hands out a value",
        },
        paragraphs: [
          {
            es: "Una función con yield es un generador: cada yield entrega un valor y pausa la función; la siguiente llamada con next() reanuda justo ahí. La función recuerda dónde quedó.",
            en: "A function with yield is a generator: each yield hands out a value and pauses the function; the next next() call resumes right there. The function remembers where it stopped.",
          },
        ],
        code: "def g():\n    yield 1\n    yield 2\n\nprint(list(g()))",
        output: "[1, 2]",
        takeaway: {
          es: "yield = entregar un valor y pausar, no terminar.",
          en: "yield = hand out a value and pause, not finish.",
        },
      },
    ],
  },
  "3.2": {
    intro: {
      es: "Funciones que recuerdan variables de su entorno, incluso después de salir.",
      en: "Functions that remember variables from their surroundings, even after leaving.",
    },
    goal: {
      es: "Entender closures y captura tardía, y fijar un valor con el truco i=i.",
      en: "Understand closures and late binding, and fix a value with the i=i trick.",
    },
    outcomes: [
      {
        es: "Explicar qué captura un closure",
        en: "Explain what a closure captures",
      },
      {
        es: "Predecir la captura tardía en bucles",
        en: "Predict late binding in loops",
      },
      {
        es: "Fijar el valor actual con i=i",
        en: "Fix the current value with i=i",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cómo recuerda inner el valor de x?",
          en: "How does inner remember x's value?",
        },
        title: {
          es: "Closure: la función recuerda su entorno",
          en: "Closure: the function remembers its surroundings",
        },
        paragraphs: [
          {
            es: "Cuando una función interna usa una variable de la externa, esa variable queda «atrapada» en la interna. Aunque outer ya terminó, inner sigue pudiendo usar x: eso es un closure (cierre).",
            en: 'When an inner function uses a variable from the outer one, that variable stays "trapped" in the inner one. Even after outer finished, inner can still use x: that is a closure.',
          },
        ],
        code: "def outer(x):\n    def inner(y):\n        return x + y\n    return inner\n\nprint(outer(2)(3))",
        output: "5",
        steps: [
          {
            code: "outer(2)",
            description: {
              es: "Devuelve inner, que recuerda x = 2.",
              en: "Returns inner, which remembers x = 2.",
            },
          },
          {
            code: "inner(3)",
            description: {
              es: "Suma lo recordado (2) con lo recibido (3): 5.",
              en: "Adds the remembered (2) to the received (3): 5.",
            },
          },
        ],
        takeaway: {
          es: "El closure captura el nombre del entorno, no una copia del valor: si x cambia, inner lo ve.",
          en: "The closure captures the name from the surroundings, not a copy of the value: if x changes, inner sees it.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué fs[0]() vale 2 y no 0?",
          en: "Why is fs[0]() worth 2 and not 0?",
        },
        title: {
          es: "Captura tardía: todas ven el último valor",
          en: "Late binding: they all see the last value",
        },
        paragraphs: [
          {
            es: "En un bucle, las tres lambdas capturan el mismo nombre i, no su valor de cada vuelta. Cuando se ejecutan, el bucle ya terminó e i vale 2 para todas.",
            en: "In a loop, the three lambdas capture the same name i, not its value on each pass. When they run, the loop is over and i is 2 for all of them.",
          },
        ],
        code: "fs = [lambda: i for i in range(3)]\nprint(fs[0]())",
        output: "2",
        takeaway: {
          es: "Capturar un nombre ≠ capturar su valor de ese momento.",
          en: "Capturing a name ≠ capturing its value at that moment.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo fijo el valor de cada vuelta?",
          en: "How do I fix each pass's value?",
        },
        title: {
          es: "El truco i=i fija el valor actual",
          en: "The i=i trick fixes the current value",
        },
        paragraphs: [
          {
            es: "Si agregas un parámetro con defecto, lambda i=i: i, el defecto se evalúa en cada vuelta del bucle. Cada función guarda su propia copia del valor de ese momento.",
            en: "If you add a parameter with a default, lambda i=i: i, the default is evaluated on each loop pass. Each function keeps its own copy of that moment's value.",
          },
        ],
        code: "fs = [lambda i=i: i for i in range(3)]\nprint(fs[0](), fs[1](), fs[2]())",
        output: "0 1 2",
        takeaway: {
          es: "lambda i=i: i convierte la captura tardía en valor fijado.",
          en: "lambda i=i: i turns late binding into a fixed value.",
        },
      },
    ],
  },
  "3.3": {
    intro: {
      es: "Funciones que envuelven funciones: decoradores sin magia.",
      en: "Functions that wrap functions: decorators without magic.",
    },
    goal: {
      es: "Entender @deco como deco(f) y preservar metadatos con wraps.",
      en: "Understand @deco as deco(f) and preserve metadata with wraps.",
    },
    outcomes: [
      { es: "Leer @deco como una llamada", en: "Read @deco as a call" },
      { es: "Crear un decorador simple", en: "Create a simple decorator" },
      {
        es: "Preservar el nombre con wraps",
        en: "Preserve the name with wraps",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué hace exactamente el @?",
          en: "What exactly does the @ do?",
        },
        title: {
          es: "@deco(f) es deco(f), nada más",
          en: "@deco(f) is just deco(f)",
        },
        paragraphs: [
          {
            es: "Un decorador es una función que recibe otra función y devuelve una nueva (la envuelta). Escribir @deco antes de def f equivale a escribir f = deco(f) después. Sin sintaxis especial por debajo.",
            en: "A decorator is a function that receives another function and returns a new one (the wrapped one). Writing @deco before def f is equivalent to writing f = deco(f) afterwards. No special syntax underneath.",
          },
        ],
        code: "def deco(f):\n    return lambda: f() + 1\n\n@deco\ndef f():\n    return 2\n\nprint(f())",
        output: "3",
        steps: [
          {
            code: "@deco",
            description: {
              es: "Reemplaza f por deco(f): la versión que suma 1.",
              en: "Replaces f with deco(f): the version that adds 1.",
            },
          },
          {
            code: "f()",
            description: {
              es: "La original da 2; la envuelta devuelve 2 + 1 = 3.",
              en: "The original gives 2; the wrapped one returns 2 + 1 = 3.",
            },
          },
        ],
        takeaway: {
          es: "def f… con @deco arriba = f = deco(f).",
          en: "def f… with @deco above = f = deco(f).",
        },
      },
      {
        suggestion: {
          es: "¿Por qué hello.__name__ ya no sería hello?",
          en: "Why would hello.__name__ no longer be hello?",
        },
        title: {
          es: "El envoltorio tiene otro nombre",
          en: "The wrapper has a different name",
        },
        paragraphs: [
          {
            es: "Al envolver, el nombre público pasa a ser el de la función interna (w), no el de la original. Las herramientas que leen __name__ verían «w» y se confundirían con el nombre real de tu función.",
            en: "When wrapping, the public name becomes the inner function's (w), not the original's. Tools reading __name__ would see \"w\" and be confused about your function's real name.",
          },
        ],
        code: "def d(f):\n    def w():\n        return f()\n    return w\n\n@d\ndef hello():\n    return 1\n\nprint(hello.__name__)",
        output: "w",
        takeaway: {
          es: "Sin ayuda, el decorador «pierde» el nombre de la función original.",
          en: 'Without help, the decorator "loses" the original function\'s name.',
        },
      },
      {
        suggestion: {
          es: "¿Cómo se conserva el nombre original?",
          en: "How is the original name preserved?",
        },
        title: {
          es: "@wraps copia los metadatos",
          en: "@wraps copies the metadata",
        },
        paragraphs: [
          {
            es: "functools.wraps(f) copia nombre, documento y otros datos de f sobre el envoltorio w. Es el decorador que decora decoradores: se pone dentro del tuyo.",
            en: "functools.wraps(f) copies name, docstring and other data from f onto the wrapper w. It is the decorator that decorates decorators: it goes inside yours.",
          },
        ],
        code: "from functools import wraps\ndef d(f):\n    @wraps(f)\n    def w():\n        return f()\n    return w\n\n@d\ndef hello():\n    return 1\n\nprint(hello.__name__)",
        output: "hello",
        takeaway: {
          es: "Envuelve siempre con @wraps(f) para conservar nombre y documento.",
          en: "Always wrap with @wraps(f) to keep the name and docstring.",
        },
      },
    ],
  },
  "3.4": {
    intro: {
      es: "Bloques que se abren y se cierran solos, pase lo que pase adentro.",
      en: "Blocks that open and close by themselves, whatever happens inside.",
    },
    goal: {
      es: "Entender el protocolo __enter__/__exit__ y cuándo suprimir un error.",
      en: "Understand the __enter__/__exit__ protocol and when to suppress an error.",
    },
    outcomes: [
      {
        es: "Reconocer las dos mitades de with",
        en: "Recognize with's two halves",
      },
      {
        es: "Saber qué hace __exit__ con True/False",
        en: "Know what __exit__ does with True/False",
      },
      {
        es: "Usar nullcontext y suppress sin crear clases",
        en: "Use nullcontext and suppress without writing classes",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué pasa al entrar y salir de un with?",
          en: "What happens entering and leaving a with?",
        },
        title: {
          es: "with llama a __enter__ y __exit__",
          en: "with calls __enter__ and __exit__",
        },
        paragraphs: [
          {
            es: "Al entrar al bloque with, Python llama a __enter__ del objeto y guarda lo que devuelve (lo que va tras as). Al salir —bien o con error— llama a __exit__. Esa garantía es la que cierra archivos siempre.",
            en: "On entering a with block, Python calls the object's __enter__ and stores what it returns (what goes after as). On exit —success or error—it calls __exit__. That guarantee is what always closes files.",
          },
        ],
        code: 'class C:\n    def __enter__(self):\n        print("enter")\n        return self\n    def __exit__(self, *args):\n        print("exit")\n\nwith C():\n    print("inside")',
        output: "enter\ninside\nexit",
        steps: [
          {
            code: "__enter__",
            description: {
              es: "Al abrir el with: anuncia enter y entrega el objeto.",
              en: "On opening the with: it announces enter and hands over the object.",
            },
          },
          {
            code: "__exit__",
            description: {
              es: "Al salir del bloque: anuncia exit, haya pasado lo que haya.",
              en: "On leaving the block: it announces exit, whatever happened.",
            },
          },
        ],
        takeaway: {
          es: "__enter__ abre y entrega; __exit__ limpia y cierra, siempre.",
          en: "__enter__ opens and hands over; __exit__ cleans and closes, always.",
        },
      },
      {
        suggestion: {
          es: "¿Qué significa que __exit__ devuelva True?",
          en: "What does __exit__ returning True mean?",
        },
        title: {
          es: "True suprime el error; False lo deja seguir",
          en: "True suppresses the error; False lets it propagate",
        },
        paragraphs: [
          {
            es: "__exit__ recibe el error ocurrido (o None si no hubo). Si devuelve True, Python dice «ya lo manejé» y el programa sigue. Si devuelve False o None, el error continúa hacia afuera.",
            en: '__exit__ receives the error that occurred (or None if there was none). If it returns True, Python says "already handled" and the program continues. If it returns False or None, the error propagates outward.',
          },
        ],
        code: 'class C:\n    def __enter__(self):\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        return True\n\nwith C():\n    raise ValueError("boom")\nprint("ok")',
        output: "ok",
        takeaway: {
          es: "True = error resuelto en silencio. False/None = el error sigue subiendo.",
          en: "True = error silently handled. False/None = the error keeps propagating.",
        },
      },
      {
        suggestion: {
          es: "¿Y si no quiero crear una clase para esto?",
          en: "What if I don't want to write a class for this?",
        },
        title: {
          es: "Ayudas listas: nullcontext y suppress",
          en: "Ready-made helpers: nullcontext and suppress",
        },
        paragraphs: [
          {
            es: "contextlib ya trae gestores útiles: nullcontext(x) entrega x en un with sin hacer nada más, y suppress(E) suprime errores del tipo E dentro del bloque. Son el atajo para casos simples.",
            en: "contextlib already brings useful managers: nullcontext(x) hands over x in a with and does nothing else, and suppress(E) suppresses E-type errors inside the block. They are the shortcut for simple cases.",
          },
        ],
        code: 'from contextlib import suppress\nwith suppress(ValueError):\n    int("x")\nprint("ok")',
        output: "ok",
        steps: [
          {
            code: "suppress(ValueError)",
            description: {
              es: "Si adentro surge ValueError, lo traga en silencio.",
              en: "If a ValueError arises inside, it swallows it silently.",
            },
          },
          {
            code: 'print("ok")',
            description: {
              es: "El programa sigue: ok.",
              en: "The program continues: ok.",
            },
          },
        ],
        takeaway: {
          es: "nullcontext entrega un valor; suppress perdona un tipo de error.",
          en: "nullcontext hands over a value; suppress forgives one error type.",
        },
      },
    ],
  },
  "3.5": {
    intro: {
      es: "Objetos que juntan datos y comportamientos bajo un mismo molde.",
      en: "Objects that bundle data and behavior under one mold.",
    },
    goal: {
      es: "Crear una clase: __init__ recibe datos, self es la instancia, y la clase guarda lo común.",
      en: "Create a class: __init__ receives data, self is the instance, and the class holds what is shared.",
    },
    outcomes: [
      {
        es: "Definir __init__ y guardar atributos",
        en: "Define __init__ and store attributes",
      },
      {
        es: "Entender self como la instancia actual",
        en: "Understand self as the current instance",
      },
      {
        es: "Distinguir atributo de clase y de instancia",
        en: "Tell class and instance attributes apart",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué hace __init__ al crear el objeto?",
          en: "What does __init__ do when creating the object?",
        },
        title: {
          es: "__init__ guarda los datos iniciales",
          en: "__init__ stores the initial data",
        },
        paragraphs: [
          {
            es: "Una clase es un molde. __init__ corre cada vez que creas un objeto con C(valor): guarda los datos recibidos en self, que es el objeto recién creado.",
            en: "A class is a mold. __init__ runs each time you create an object with C(value): it stores the received data in self, which is the just-created object.",
          },
        ],
        code: "class C:\n    def __init__(self, x):\n        self.x = x\n\nprint(C(4).x)",
        output: "4",
        steps: [
          {
            code: "C(4)",
            description: {
              es: "Crea el objeto y llama a __init__ con x = 4.",
              en: "Creates the object and calls __init__ with x = 4.",
            },
          },
          {
            code: "self.x = x",
            description: {
              es: "Guarda el 4 en el atributo x de este objeto.",
              en: "Stores 4 in this object's x attribute.",
            },
          },
        ],
        takeaway: {
          es: "__init__(self, datos) prepara cada objeto nuevo con sus valores.",
          en: "__init__(self, data) prepares each new object with its values.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué C.n sigue valiendo 2?",
          en: "Why does C.n still equal 2?",
        },
        title: {
          es: "self es cada objeto; la clase es el molde",
          en: "self is each object; the class is the mold",
        },
        paragraphs: [
          {
            es: "self en un método es la instancia que recibe la llamada. Un atributo definido en la clase (n = 2) es compartido por todos; asignarlo en una instancia (a.n = 5) crea el suyo propio y no toca el de la clase.",
            en: "self in a method is the instance receiving the call. An attribute defined on the class (n = 2) is shared by all; assigning it on an instance (a.n = 5) creates its own and does not touch the class's.",
          },
        ],
        code: "class C:\n    n = 2\na = C()\na.n = 5\nprint(C.n)\nprint(a.n)",
        output: "2\n5",
        takeaway: {
          es: "Lo de la clase se comparte; lo asignado en la instancia es solo de esa instancia.",
          en: "Class attributes are shared; instance assignments belong only to that instance.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo agrego comportamiento al objeto?",
          en: "How do I add behavior to the object?",
        },
        title: {
          es: "Métodos: funciones pegadas a la clase",
          en: "Methods: functions attached to the class",
        },
        paragraphs: [
          {
            es: "Un método es una función definida dentro de la clase. Recibe self automáticamente al llamarlo desde un objeto: obj.metodo() pasa obj como self sin escribirlo.",
            en: "A method is a function defined inside the class. It receives self automatically when called from an object: obj.method() passes obj as self without writing it.",
          },
        ],
        code: "class C:\n    def __init__(self, x):\n        self.x = x\n    def double(self):\n        return self.x * 2\n\nprint(C(4).double())",
        output: "8",
        takeaway: {
          es: "obj.metodo() → self es obj, automáticamente.",
          en: "obj.method() → self is obj, automatically.",
        },
      },
    ],
  },
  "3.6": {
    intro: {
      es: "Dos formas de reutilizar: heredar de una clase o delegar en otra.",
      en: "Two ways to reuse: inherit from a class or delegate to another.",
    },
    goal: {
      es: "Usar herencia con super() y composición delegando trabajo a colaboradores.",
      en: "Use inheritance with super() and composition by delegating work to collaborators.",
    },
    outcomes: [
      {
        es: "Heredar y llamar a la clase padre con super()",
        en: "Inherit and call the parent with super()",
      },
      {
        es: "Reconocer una subclase con isinstance",
        en: "Recognize a subclass with isinstance",
      },
      {
        es: "Componer delegando en un objeto colaborador",
        en: "Compose by delegating to a helper object",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué significa class B(A)?",
          en: "What does class B(A) mean?",
        },
        title: {
          es: "Herencia: B es una A con extras",
          en: "Inheritance: B is an A with extras",
        },
        paragraphs: [
          {
            es: "class B(A) dice que B hereda de A: recibe sus métodos y atributos. Un objeto de B también es una A, y por eso isinstance(B(), A) es True.",
            en: "class B(A) says B inherits from A: it receives its methods and attributes. An object of B is also an A, which is why isinstance(B(), A) is True.",
          },
        ],
        code: "class A:\n    pass\nclass B(A):\n    pass\n\nprint(isinstance(B(), A))",
        output: "True",
        takeaway: {
          es: "B(A) hereda de A; todo B es también una A.",
          en: "B(A) inherits from A; every B is also an A.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo reutilizo el método del padre y lo mejoro?",
          en: "How do I reuse the parent's method and improve it?",
        },
        title: {
          es: "super(): pedir al padre que haga su parte",
          en: "super(): ask the parent to do its part",
        },
        paragraphs: [
          {
            es: "Si B redefine un método con el mismo nombre, su versión reemplaza a la de A. Con super() puedes llamar primero a la del padre y luego ajustar el resultado a tu manera.",
            en: "If B redefines a method with the same name, its version replaces A's. With super() you can call the parent's first and then adjust the result your way.",
          },
        ],
        code: "class A:\n    def f(self):\n        return 1\nclass B(A):\n    def f(self):\n        return super().f() + 1\n\nprint(B().f())",
        output: "2",
        steps: [
          {
            code: "super().f()",
            description: {
              es: "Llama al método f de A: devuelve 1.",
              en: "Calls A's f method: it returns 1.",
            },
          },
          {
            code: "super().f() + 1",
            description: {
              es: "B suma su propio toque: 2.",
              en: "B adds its own touch: 2.",
            },
          },
        ],
        takeaway: {
          es: "super().metodo() reutiliza lo del padre sin reescribirlo.",
          en: "super().method() reuses the parent's work without rewriting it.",
        },
      },
      {
        suggestion: {
          es: "¿Cuándo conviene componer en vez de heredar?",
          en: "When is composing better than inheriting?",
        },
        title: {
          es: "Composición: delegar en un colaborador",
          en: "Composition: delegate to a helper",
        },
        paragraphs: [
          {
            es: "Componer es guardar otro objeto adentro y usarlo: la clase no es ese objeto, lo tiene. Conviene cuando solo necesitas parte de su comportamiento, sin ser de ese tipo; heredar, cuando «es un» de verdad.",
            en: 'Composing is storing another object inside and using it: the class is not that object, it has it. It suits when you only need part of its behavior, without being that type; inheriting, when it truly "is a".',
          },
        ],
        code: 'class Motor:\n    def encender(self):\n        return "motor on"\nclass Auto:\n    def __init__(self):\n        self.motor = Motor()\n    def arrancar(self):\n        return self.motor.encender()\n\nprint(Auto().arrancar())',
        output: "motor on",
        takeaway: {
          es: "Herencia = «es un». Composición = «tiene un» y le delega.",
          en: 'Inheritance = "is a". Composition = "has a" and delegates to it.',
        },
      },
    ],
  },
  "3.7": {
    intro: {
      es: "Métodos especiales: nombres que Python llama solo, con doble guion bajo.",
      en: "Special methods: names Python calls by itself, with double underscores.",
    },
    goal: {
      es: "Reconocer __len__, __str__ y __repr__ y qué debería devolver cada uno.",
      en: "Recognize __len__, __str__ and __repr__ and what each should return.",
    },
    outcomes: [
      {
        es: "Hacer que len(obj) funcione con __len__",
        en: "Make len(obj) work with __len__",
      },
      {
        es: "Distinguir __str__ de __repr__",
        en: "Tell __str__ and __repr__ apart",
      },
      {
        es: "Saber que deben devolver texto (o entero)",
        en: "Know they must return text (or an integer)",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Por qué len(C()) devuelve 4?",
          en: "Why does len(C()) return 4?",
        },
        title: {
          es: "__len__: tu clase sabe su tamaño",
          en: "__len__: your class knows its size",
        },
        paragraphs: [
          {
            es: "Cuando escribes len(obj), Python busca y llama a __len__ del objeto. Si tu clase lo define devolviendo un entero, len() funciona con tus objetos como con una lista.",
            en: "When you write len(obj), Python looks up and calls the object's __len__. If your class defines it returning an integer, len() works on your objects like on a list.",
          },
        ],
        code: "class C:\n    def __len__(self):\n        return 4\n\nprint(len(C()))",
        output: "4",
        takeaway: {
          es: "len(obj) llama obj.__len__(); debe devolver un entero.",
          en: "len(obj) calls obj.__len__(); it must return an integer.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué print(C()) muestra hi?",
          en: "Why does print(C()) show hi?",
        },
        title: {
          es: "__str__: cómo se muestra a la persona",
          en: "__str__: how it shows to the person",
        },
        paragraphs: [
          {
            es: "print() y str() usan __str__ para obtener el texto visible de un objeto. Si no lo defines, Python muestra una dirección fea como <object at 0x...>; con __str__ muestras algo con sentido.",
            en: "print() and str() use __str__ to get an object's visible text. Without it, Python shows an ugly address like <object at 0x...>; with __str__ you show something meaningful.",
          },
        ],
        code: 'class C:\n    def __str__(self):\n        return "hi"\n\nprint(C())',
        output: "hi",
        takeaway: {
          es: "print(obj) usa __str__(obj): define la lectura humana.",
          en: "print(obj) uses __str__(obj): it defines the human reading.",
        },
      },
      {
        suggestion: {
          es: "¿Y __repr__ para qué sirve?",
          en: "And what is __repr__ for?",
        },
        title: {
          es: "__repr__: para depurar, sin adornos",
          en: "__repr__: for debugging, no frills",
        },
        paragraphs: [
          {
            es: "__repr__ busca dar una representación útil para quien depura: precisa, idealmente reconstruible. La consola interactiva y las listas usan __repr__ de sus elementos; __str__ es para la persona usuaria final. Si falta __str__, Python usa __repr__ como respaldo.",
            en: "__repr__ aims to give a representation useful for those debugging: precise, ideally reconstructible. The interactive console and lists use their elements' __repr__; __str__ is for the end user. If __str__ is missing, Python falls back to __repr__.",
          },
        ],
        code: 'class C:\n    def __repr__(self):\n        return "C()"\n\nprint([C()])\nprint(C())',
        output: "[C()]\nC()",
        takeaway: {
          es: "__str__ para leer; __repr__ para depurar con precisión.",
          en: "__str__ for reading; __repr__ for precise debugging.",
        },
      },
    ],
  },
  "3.8": {
    intro: {
      es: "El protocolo que permite recorrer cualquier cosa con for.",
      en: "The protocol that lets any object be looped over with for.",
    },
    goal: {
      es: "Entender __iter__/__next__ y la señal de fin StopIteration.",
      en: "Understand __iter__/__next__ and the end signal StopIteration.",
    },
    outcomes: [
      {
        es: "Distinguir iterable de iterador",
        en: "Tell iterable from iterator",
      },
      {
        es: "Saber que __iter__ se devuelve a sí mismo si ya es iterador",
        en: "Know __iter__ returns itself when already an iterator",
      },
      {
        es: "Señalar el fin con StopIteration",
        en: "Signal the end with StopIteration",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cuál es la diferencia entre iterable e iterador?",
          en: "What is the difference between iterable and iterator?",
        },
        title: {
          es: "Iterable entrega; iterador recorre",
          en: "Iterable hands over; iterator goes through",
        },
        paragraphs: [
          {
            es: "Un iterable (como una lista) puede entregar un iterador nuevo cada vez que se lo pides con iter(). El iterador es el que recuerda en qué posición va y entrega el siguiente valor con next().",
            en: "An iterable (like a list) can hand over a fresh iterator each time you ask with iter(). The iterator is the one remembering the current position and handing out the next value with next().",
          },
        ],
        code: "it = iter([4, 5])\nprint(next(it))\nprint(next(it))",
        output: "4\n5",
        takeaway: {
          es: "iter(x) crea el recorrador; next(it) pide el siguiente.",
          en: "iter(x) creates the walker; next(it) asks for the next.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo sabe for que ya terminó?",
          en: "How does for know it finished?",
        },
        title: {
          es: "StopIteration: la señal de fin",
          en: "StopIteration: the end signal",
        },
        paragraphs: [
          {
            es: 'Cuando el iterador no tiene más valores, next() lanza StopIteration. El bucle for atrapa esa señal y termina en silencio. Con next(it, "end") puedes pedir un valor por defecto en su lugar.',
            en: 'When the iterator has no values left, next() raises StopIteration. The for loop catches that signal and ends quietly. With next(it, "end") you can ask for a default value instead.',
          },
        ],
        code: 'it = iter([])\nprint(next(it, "end"))',
        output: "end",
        takeaway: {
          es: "Sin más valores → StopIteration; for lo entiende como «fin».",
          en: 'No more values → StopIteration; for understands it as "end".',
        },
      },
      {
        suggestion: {
          es: "¿Cómo escribo mi propio iterador?",
          en: "How do I write my own iterator?",
        },
        title: {
          es: "__iter__ y __next__: las dos piezas",
          en: "__iter__ and __next__: the two pieces",
        },
        paragraphs: [
          {
            es: "Un iterador define __iter__ devolviéndose a sí mismo y __next__ entregando el siguiente valor o lanzando StopIteration al agotarse. Con esas dos piezas, for ya puede recorrer tu clase.",
            en: "An iterator defines __iter__ returning itself and __next__ handing out the next value or raising StopIteration when exhausted. With those two pieces, for can already loop over your class.",
          },
        ],
        code: "class I:\n    def __init__(self):\n        self.n = 0\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.n >= 2:\n            raise StopIteration\n        self.n += 1\n        return self.n\n\nprint(list(I()))",
        output: "[1, 2]",
        takeaway: {
          es: "__iter__ devuelve self; __next__ entrega o lanza StopIteration.",
          en: "__iter__ returns self; __next__ hands out or raises StopIteration.",
        },
      },
    ],
  },
  "3.9": {
    intro: {
      es: "Anotar tipos ayuda a leer y a las herramientas, no a ejecutar.",
      en: "Annotating types helps reading and tooling, not execution.",
    },
    goal: {
      es: "Escribir def f(x: int) -> int y saber que no valida nada al correr.",
      en: "Write def f(x: int) -> int and know it validates nothing at runtime.",
    },
    outcomes: [
      {
        es: "Anotar parámetros y retorno con ->",
        en: "Annotate parameters and return with ->",
      },
      {
        es: "Saber que las anotaciones no validan en ejecución",
        en: "Know annotations do not validate at runtime",
      },
      {
        es: "Leer list[str] y inspeccionarlo con get_args",
        en: "Read list[str] and inspect it with get_args",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué significa def f(x: int) -> int?",
          en: "What does def f(x: int) -> int mean?",
        },
        title: {
          es: "Anotar entrada y salida",
          en: "Annotate input and output",
        },
        paragraphs: [
          {
            es: "La anotación x: int dice «se espera un entero»; la flecha -> int al final anuncia el tipo del retorno. Son documentación viva: editores y chequeos de tipos leen estas promesas.",
            en: 'The annotation x: int says "an integer is expected"; the arrow -> int at the end announces the return type. They are living documentation: editors and type checkers read these promises.',
          },
        ],
        code: "def f(x: int) -> int:\n    return x\n\nprint(f(3))",
        output: "3",
        takeaway: {
          es: "x: int anota la entrada; -> int anota el retorno.",
          en: "x: int annotates the input; -> int annotates the return.",
        },
      },
      {
        suggestion: {
          es: '¿Por qué f("hi") no da error?',
          en: 'Why doesn\'t f("hi") raise an error?',
        },
        title: {
          es: "Las anotaciones no vigilan la ejecución",
          en: "Annotations do not guard execution",
        },
        paragraphs: [
          {
            es: 'Python no comprueba las anotaciones al correr: si llamas f("hi") pese a anunciar int, la función devuelve "hi" sin quejarse. Quien vigila es una herramienta externa de chequeo de tipos, antes de ejecutar.',
            en: 'Python does not check annotations at runtime: if you call f("hi") despite announcing int, the function returns "hi" without complaining. The guard is an external type-checking tool, before running.',
          },
        ],
        code: 'def f(x: int) -> int:\n    return x\n\nprint(f("hi"))',
        output: "hi",
        takeaway: {
          es: "Anotar no valida: un chequeo de tipos externo sí puede avisarte.",
          en: "Annotating does not validate: an external type checker can warn you.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo leo list[str] por dentro?",
          en: "How do I read list[str] from inside?",
        },
        title: { es: "list[str] y get_args", en: "list[str] and get_args" },
        paragraphs: [
          {
            es: "list[str] significa «lista de textos». Con typing.get_args(list[str]) obtienes sus argumentos (str,), útiles para herramientas que inspeccionan tipos en tiempo de ejecución.",
            en: 'list[str] means "list of texts". With typing.get_args(list[str]) you get its arguments (str,), useful for tools inspecting types at runtime.',
          },
        ],
        code: "from typing import get_args\nprint(get_args(list[str])[0].__name__)",
        output: "str",
        takeaway: {
          es: "get_args revela el interior de una anotación como list[str].",
          en: "get_args reveals the inside of an annotation like list[str].",
        },
      },
    ],
  },
  "3.10": {
    intro: {
      es: "Probar tu código con assert y preparar casos reutilizables en pytest.",
      en: "Test your code with assert and reusable setups in pytest.",
    },
    goal: {
      es: "Escribir asserts claros y usar fixtures para preparar datos de prueba.",
      en: "Write clear asserts and use fixtures to prepare test data.",
    },
    outcomes: [
      {
        es: "Afirmar con assert y leer su error",
        en: "Assert with assert and read its error",
      },
      {
        es: "Preparar datos reutilizables con fixture",
        en: "Prepare reusable data with fixture",
      },
      {
        es: "Entender qué es un caso de prueba",
        en: "Understand what a test case is",
      },
    ],
    pages: [
      {
        suggestion: { es: "¿Qué hace assert?", en: "What does assert do?" },
        title: {
          es: "assert: «esto debe ser verdad»",
          en: 'assert: "this must be true"',
        },
        paragraphs: [
          {
            es: "assert comprueba una condición: si es falsa, el programa se detiene con AssertionError señalando justo esa línea. En pruebas, cada assert es una expectativa concreta y localizable.",
            en: "assert checks a condition: if false, the program stops with AssertionError pointing at that very line. In tests, each assert is a concrete, locatable expectation.",
          },
        ],
        code: 'assert 2 + 2 == 4\nprint("ok")',
        output: "ok",
        takeaway: {
          es: "assert falso → AssertionError con la línea exacta.",
          en: "False assert → AssertionError with the exact line.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo atrapó el error mi prueba?",
          en: "How did my test catch the error?",
        },
        title: {
          es: "Un assert que falla es información",
          en: "A failing assert is information",
        },
        paragraphs: [
          {
            es: "Cuando un assert falla no es un desastre: es el reporte de la prueba. Este ejemplo lo atrapa con try/except para mostrarlo como resultado «failed» en vez de romper el programa.",
            en: 'When an assert fails it is not a disaster: it is the test report. This example catches it with try/except to show it as a "failed" result instead of breaking the program.',
          },
        ],
        code: 'try:\n    assert 1 == 2\nexcept AssertionError:\n    print("failed")',
        output: "failed",
        takeaway: {
          es: "AssertionError atrapado = la prueba informa, no rompe.",
          en: "Caught AssertionError = the test reports, it does not break.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo preparo los mismos datos para varios tests?",
          en: "How do I prepare the same data for several tests?",
        },
        title: {
          es: "fixture: preparación reutilizable",
          en: "fixture: reusable preparation",
        },
        paragraphs: [
          {
            es: "En pytest, @pytest.fixture marca una función que prepara datos (una lista de ejemplo, una conexión) y se la entrega a cada test que la pida como parámetro. Así ningún test repite la preparación.",
            en: "In pytest, @pytest.fixture marks a function that prepares data (a sample list, a connection) and hands it to each test that asks for it as a parameter. So no test repeats the setup.",
          },
        ],
        code: "import pytest\n@pytest.fixture\ndef sample():\n    return [1, 2]",
        output: "",
        takeaway: {
          es: "@pytest.fixture prepara una vez; cada test recibe sus datos listos.",
          en: "@pytest.fixture prepares once; each test receives ready data.",
        },
      },
    ],
  },
  "3.11": {
    intro: {
      es: "Orden mínimo para que un proyecto se instale y se ejecute en otra máquina.",
      en: "The minimal order so a project installs and runs on another machine.",
    },
    goal: {
      es: "Usar entornos virtuales, rutas con pathlib/os.path y el bloque __main__.",
      en: "Use virtual environments, pathlib/os.path paths and the __main__ block.",
    },
    outcomes: [
      {
        es: "Aislar dependencias en un entorno virtual",
        en: "Isolate dependencies in a virtual environment",
      },
      {
        es: "Manipular rutas sin escribir separadores a mano",
        en: "Handle paths without hand-written separators",
      },
      {
        es: "Entrar por el bloque __main__",
        en: "Enter through the __main__ block",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Para qué sirve un entorno virtual?",
          en: "What is a virtual environment for?",
        },
        title: {
          es: "Cada proyecto, sus propias dependencias",
          en: "Each project, its own dependencies",
        },
        paragraphs: [
          {
            es: "Un entorno virtual (python -m venv .venv) crea una carpeta aislada con su propio Python y paquetes. Así, las librerías de un proyecto no chocan con las de otro ni con las del sistema.",
            en: "A virtual environment (python -m venv .venv) creates an isolated folder with its own Python and packages. So one project's libraries do not clash with another's or the system's.",
          },
        ],
        code: 'from pathlib import PurePath\nprint(PurePath("pkg/mod.py").suffix)',
        output: ".py",
        takeaway: {
          es: "venv aísla dependencias: cada proyecto, su entorno.",
          en: "venv isolates dependencies: each project, its own environment.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo saco el nombre del archivo de una ruta?",
          en: "How do I get the file name from a path?",
        },
        title: {
          es: "Rutas con pathlib u os.path",
          en: "Paths with pathlib or os.path",
        },
        paragraphs: [
          {
            es: 'Las rutas se manipulan con herramientas, no concatenando textos: separadores y detalles varían entre sistemas. PurePath("pkg/mod.py").suffix da la extensión; os.path.basename da el nombre final.',
            en: 'Paths are handled with tools, not by joining strings: separators and details vary across systems. PurePath("pkg/mod.py").suffix gives the extension; os.path.basename gives the final name.',
          },
        ],
        code: 'import os.path\nprint(os.path.basename("pkg/mod.py"))',
        output: "mod.py",
        takeaway: {
          es: "Para rutas usa pathlib/os.path, nunca comas escritas a mano.",
          en: "For paths use pathlib/os.path, never hand-written separators.",
        },
      },
      {
        suggestion: {
          es: "¿Dónde pongo el punto de entrada?",
          en: "Where do I put the entry point?",
        },
        title: {
          es: "__main__: la puerta del programa",
          en: "__main__: the program's door",
        },
        paragraphs: [
          {
            es: 'El bloque if __name__ == "__main__": corre solo cuando ejecutas el archivo directamente. Es el punto de entrada convencional: importar el módulo no ejecuta tu programa.',
            en: 'The if __name__ == "__main__": block runs only when you execute the file directly. It is the conventional entry point: importing the module does not run your program.',
          },
        ],
        code: 'if __name__ == "__main__":\n    print("entry")',
        output: "entry",
        takeaway: {
          es: "Programa directo → bloque __main__; importado → no corre.",
          en: "Run directly → __main__ block; imported → it does not run.",
        },
      },
    ],
  },
  "4.1": {
    intro: {
      es: "El modelo de objetos completo: qué se comparte y qué se copia de verdad.",
      en: "The full object model: what is shared and what is truly copied.",
    },
    goal: {
      es: "Distinguir asignación, copia superficial y deepcopy recursiva.",
      en: "Tell assignment, shallow copy and recursive deepcopy apart.",
    },
    outcomes: [
      {
        es: "Recordar que asignar no copia",
        en: "Remember assigning does not copy",
      },
      {
        es: "Usar copy() para el primer nivel",
        en: "Use copy() for the first level",
      },
      {
        es: "Usar deepcopy para copiar todo el árbol",
        en: "Use deepcopy to copy the whole tree",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué cambia entre b = a y b = a.copy()?",
          en: "What changes between b = a and b = a.copy()?",
        },
        title: {
          es: "Tres niveles de «copiar»",
          en: 'Three levels of "copying"',
        },
        paragraphs: [
          {
            es: "En la Unidad 2 viste copy() superficial: copia el primer nivel y comparte lo anidado. Aquí el mapa completo: asignar (b = a) comparte todo; copy() comparte lo interno; copy.deepcopy copia también lo interno, recursivamente.",
            en: "In Unit 2 you saw shallow copy(): it copies the first level and shares the nested parts. Here is the full map: assigning (b = a) shares everything; copy() shares the inside; copy.deepcopy also copies the inside, recursively.",
          },
        ],
        code: "a = [[1]]\nb = a.copy()\nb[0].append(2)\nprint(a)",
        output: "[[1, 2]]",
        takeaway: {
          es: "copy() superficial: la lista interna sigue siendo la misma.",
          en: "Shallow copy(): the inner list is still the same one.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo hago una copia totalmente independiente?",
          en: "How do I make a fully independent copy?",
        },
        title: {
          es: "deepcopy: copia recursiva",
          en: "deepcopy: recursive copy",
        },
        paragraphs: [
          {
            es: "copy.deepcopy(a) crea objetos nuevos también para cada nivel interno. Después puedes modificar la copia por dentro sin tocar el original: cada lista anidada es distinta.",
            en: "copy.deepcopy(a) creates new objects for every inner level too. Afterwards you can modify the copy inside without touching the original: each nested list is different.",
          },
        ],
        code: "import copy\na = [[1]]\nb = copy.deepcopy(a)\nb[0].append(2)\nprint(a)\nprint(b)",
        output: "[[1]]\n[[1, 2]]",
        steps: [
          {
            code: "copy.deepcopy(a)",
            description: {
              es: "Crea una copia completa: la lista interna también es nueva.",
              en: "Creates a complete copy: the inner list is new too.",
            },
          },
          {
            code: "b[0].append(2)",
            description: {
              es: "Modifica solo la copia; a sigue valiendo [[1]].",
              en: "Modifies only the copy; a is still [[1]].",
            },
          },
        ],
        takeaway: {
          es: "deepcopy = independencia total, nivel por nivel.",
          en: "deepcopy = total independence, level by level.",
        },
      },
      {
        suggestion: {
          es: "¿Cuándo uso cada una?",
          en: "When do I use each one?",
        },
        title: {
          es: "Regla práctica de elección",
          en: "Practical rule of thumb",
        },
        paragraphs: [
          {
            es: "Si solo cambiarás el primer nivel, copy() basta y es más barata. Si los datos anidados se deben poder modificar sin afectar al original, deepcopy. Y b = a úsalo solo cuando quieras compartir a propósito, documentándolo.",
            en: "If you will only change the first level, copy() is enough and cheaper. If nested data must be modifiable without affecting the original, deepcopy. And b = a only when you intentionally want to share, and say so.",
          },
        ],
        code: "import copy\na = [[1]]\nb = copy.copy(a)\nb.append([2])\nprint(a)\nprint(b)",
        output: "[[1]]\n[[1], [2]]",
        takeaway: {
          es: "Asignar comparte; copy() comparte adentro; deepcopy no comparte nada.",
          en: "Assigning shares; copy() shares inside; deepcopy shares nothing.",
        },
      },
    ],
  },
  "4.2": {
    intro: {
      es: "Atributos que se comportan como código: descriptores y __slots__.",
      en: "Attributes that behave like code: descriptors and __slots__.",
    },
    goal: {
      es: "Entender __get__/__set__ y limitar atributos con __slots__.",
      en: "Understand __get__/__set__ and limit attributes with __slots__.",
    },
    outcomes: [
      {
        es: "Explicar qué es un descriptor",
        en: "Explain what a descriptor is",
      },
      {
        es: "Usar property como descriptor listo",
        en: "Use property as a ready descriptor",
      },
      {
        es: "Limitar atributos con __slots__",
        en: "Limit attributes with __slots__",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué hace especial a un descriptor?",
          en: "What is special about a descriptor?",
        },
        title: {
          es: "Un descriptor intercepta el acceso",
          en: "A descriptor intercepts access",
        },
        paragraphs: [
          {
            es: "Un descriptor es un objeto de clase que define cómo se lee o escribe un atributo: __get__ para leer, __set__ para escribir, __delete__ para borrar. Cuando una clase lo tiene como atributo, cada acceso a ese nombre pasa por su código.",
            en: "A descriptor is a class object defining how an attribute is read or written: __get__ to read, __set__ to write, __delete__ to delete. When a class holds one as an attribute, every access to that name goes through its code.",
          },
        ],
        code: "class D:\n    def __get__(self, obj, owner=None):\n        return 3\nclass C:\n    x = D()\n\nprint(C().x)",
        output: "3",
        steps: [
          {
            code: "x = D()",
            description: {
              es: "El atributo x de la clase es un descriptor.",
              en: "The class attribute x is a descriptor.",
            },
          },
          {
            code: "C().x",
            description: {
              es: "Leer x llama a __get__ de D: devuelve 3.",
              en: "Reading x calls D's __get__: it returns 3.",
            },
          },
        ],
        takeaway: {
          es: "Descriptor = atributo cuyo acceso ejecuta tu código (__get__/__set__/__delete__).",
          en: "Descriptor = attribute whose access runs your code (__get__/__set__/__delete__).",
        },
      },
      {
        suggestion: {
          es: "¿Cómo uso un descriptor sin escribir uno?",
          en: "How do I use a descriptor without writing one?",
        },
        title: {
          es: "@property: el descriptor cotidiano",
          en: "@property: the everyday descriptor",
        },
        paragraphs: [
          {
            es: "property es el descriptor que ya viene listo: decoras un método con @property y su resultado se lee como atributo, sin paréntesis. Es lo que hay detrás de cada «atributo calculado».",
            en: 'property is the ready-made descriptor: you decorate a method with @property and its result is read like an attribute, without parentheses. It is what sits behind every "computed attribute".',
          },
        ],
        code: "class C:\n    @property\n    def x(self):\n        return 5\n\nprint(C().x)",
        output: "5",
        takeaway: {
          es: "@property convierte un método en atributo de solo lectura aparente.",
          en: "@property turns a method into an apparently read-only attribute.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo impido que un objeto tenga atributos nuevos?",
          en: "How do I prevent an object from gaining new attributes?",
        },
        title: {
          es: "__slots__: solo estos nombres, nada más",
          en: "__slots__: only these names, nothing else",
        },
        paragraphs: [
          {
            es: 'Sin __slots__, cada instancia puede recibir atributos inventados en cualquier momento. Con __slots__ = ("x",) solo existe x: cualquier otro nombre falla, y además cada objeto ocupa menos memoria.',
            en: 'Without __slots__, every instance can receive invented attributes at any time. With __slots__ = ("x",) only x exists: any other name fails, and each object also uses less memory.',
          },
        ],
        code: 'class C:\n    __slots__ = ("x",)\nc = C()\nc.x = 2\nprint(c.x)',
        output: "2",
        steps: [
          {
            code: '__slots__ = ("x",)',
            description: {
              es: "Declara los únicos atributos permitidos.",
              en: "Declares the only allowed attributes.",
            },
          },
          {
            code: "c.x = 2",
            description: {
              es: "x sí existe; c.y, por ejemplo, daría AttributeError.",
              en: "x does exist; c.y, for example, would give AttributeError.",
            },
          },
        ],
        takeaway: {
          es: "__slots__ cierra el conjunto de atributos y ahorra memoria.",
          en: "__slots__ closes the attribute set and saves memory.",
        },
      },
    ],
  },
  "4.3": {
    intro: {
      es: "Clases que crean clases. La idea es más simple de lo que parece.",
      en: "Classes that create classes. The idea is simpler than it looks.",
    },
    goal: {
      es: "Entender type() como creador de clases y metaclass= para elegirlo.",
      en: "Understand type() as a class creator and metaclass= to choose it.",
    },
    outcomes: [
      {
        es: "Crear una clase con type(nombre, bases, dict)",
        en: "Create a class with type(name, bases, dict)",
      },
      {
        es: "Saber que type(C) es type por defecto",
        en: "Know type(C) is type by default",
      },
      {
        es: "Elegir metaclase con metaclass=",
        en: "Choose a metaclass with metaclass=",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cómo se crea una clase sin la palabra class?",
          en: "How is a class created without the class keyword?",
        },
        title: {
          es: "type() fabrica clases",
          en: "type() manufactures classes",
        },
        paragraphs: [
          {
            es: "Toda clase es un objeto creado por type() con tres datos: nombre, clases padre y un diccionario de atributos y métodos. La palabra class es azúcar sobre esta llamada.",
            en: "Every class is an object created by type() with three data: name, parent classes and a dictionary of attributes and methods. The class keyword is sugar over this call.",
          },
        ],
        code: 'C = type("C", (), {"x": 3})\nprint(C().x)',
        output: "3",
        steps: [
          {
            code: 'type("C", (), {"x": 3})',
            description: {
              es: "Crea la clase C con atributo x = 3, sin heredar de nadie.",
              en: "Creates class C with attribute x = 3, inheriting from nobody.",
            },
          },
          {
            code: "C().x",
            description: {
              es: "Un objeto de esa clase lee x: 3.",
              en: "An object of that class reads x: 3.",
            },
          },
        ],
        takeaway: {
          es: 'class C es, por debajo, type("C", bases, atributos).',
          en: 'class C is, underneath, type("C", bases, attributes).',
        },
      },
      {
        suggestion: {
          es: "¿La metaclase de una clase normal cuál es?",
          en: "What is a normal class's metaclass?",
        },
        title: {
          es: "Por defecto, la metaclase es type",
          en: "By default, the metaclass is type",
        },
        paragraphs: [
          {
            es: 'Las clases son instancias de su metaclase; si no pides otra, la metaclase es type. Por eso type(C).__name__ es "type": la clase de las clases, en el caso común, es type.',
            en: 'Classes are instances of their metaclass; unless you ask otherwise, the metaclass is type. That is why type(C).__name__ is "type": the class of classes, in the common case, is type.',
          },
        ],
        code: "class C:\n    pass\n\nprint(type(C).__name__)",
        output: "type",
        takeaway: {
          es: "Sin metaclass= explícito, la metaclase de toda clase es type.",
          en: "Without an explicit metaclass=, every class's metaclass is type.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo elijo otra metaclase?",
          en: "How do I choose another metaclass?",
        },
        title: {
          es: "metaclass= controla la construcción",
          en: "metaclass= controls construction",
        },
        paragraphs: [
          {
            es: "Una metaclase es una clase (hija de type) que controla cómo se construyen las clases: puede registrarlas, validarlas o modificarlas al crearlas. Se elige una vez, en la definición: class C(metaclass=Meta).",
            en: "A metaclass is a class (subclass of type) controlling how classes are built: it can register, validate or modify them at creation. It is chosen once, at definition: class C(metaclass=Meta).",
          },
        ],
        code: "class Meta(type):\n    pass\nclass C(metaclass=Meta):\n    pass\n\nprint(type(C) is Meta)",
        output: "True",
        takeaway: {
          es: "class C(metaclass=Meta): Meta construye a C; si no, construye type.",
          en: "class C(metaclass=Meta): Meta builds C; otherwise, type builds it.",
        },
      },
    ],
  },
  "4.4": {
    intro: {
      es: "Generadores que delegan en otros generadores, sin perder valores.",
      en: "Generators that delegate to other generators, without losing values.",
    },
    goal: {
      es: "Usar yield from para reenviar un subgenerador y recibir su retorno.",
      en: "Use yield from to forward a subgenerator and receive its return value.",
    },
    outcomes: [
      {
        es: "Delegar la producción con yield from",
        en: "Delegate production with yield from",
      },
      {
        es: "Recibir el valor de retorno del subgenerador",
        en: "Receive the subgenerator's return value",
      },
      {
        es: "Entenderlo como reenvío del protocolo",
        en: "Understand it as protocol forwarding",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué ahorra yield from frente a un bucle?",
          en: "What does yield from save over a loop?",
        },
        title: {
          es: "yield from: delega y reenvía",
          en: "yield from: delegate and forward",
        },
        paragraphs: [
          {
            es: "yield from sub() hace que el generador actual reenvíe todo lo que el subgenerador produzca, como si fuera suyo. Sin bucles manuales ni listas intermedias: el protocolo completo (entregar valores, recibir envíos) pasa a través.",
            en: "yield from sub() makes the current generator forward everything the subgenerator produces, as if it were its own. No manual loops or intermediate lists: the whole protocol (handing values out, receiving sends in) passes through.",
          },
        ],
        code: "def g():\n    yield from [1, 2]\n\nprint(list(g()))",
        output: "[1, 2]",
        takeaway: {
          es: "yield from iterable = «produce tú, yo solo reenvío».",
          en: 'yield from iterable = "you produce, I just forward".',
        },
      },
      {
        suggestion: {
          es: "¿Puedo quedarme con lo que el subgenerador devuelve al final?",
          en: "Can I keep what the subgenerator returns at the end?",
        },
        title: {
          es: "El retorno del subgenerador llega a tu variable",
          en: "The subgenerator's return reaches your variable",
        },
        paragraphs: [
          {
            es: "Cuando el subgenerador termina con return X, la expresión yield from vale X. Es la única vía para recoger un valor final de un generador delegado; el return de un generador normal, en cambio, no se entrega como valor.",
            en: "When the subgenerator ends with return X, the yield from expression is worth X. It is the only way to collect a final value from a delegated generator; a normal generator's return, by contrast, is not handed out as a value.",
          },
        ],
        code: "def sub():\n    yield 1\n    return 7\ndef g():\n    x = yield from sub()\n    yield x\n\nprint(list(g()))",
        output: "[1, 7]",
        steps: [
          {
            code: "yield from sub()",
            description: {
              es: "Reenvía el 1 producido por sub().",
              en: "Forwards the 1 produced by sub().",
            },
          },
          {
            code: "x = yield from sub()",
            description: {
              es: "Al terminar sub() con return 7, x vale 7.",
              en: "When sub() ends with return 7, x is 7.",
            },
          },
        ],
        takeaway: {
          es: "yield from vale el return del subgenerador al agotarse.",
          en: "yield from is worth the subgenerator's return when it ends.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué delegar en vez de copiar el bucle?",
          en: "Why delegate instead of copying the loop?",
        },
        title: {
          es: "Delegar conserva pausa y envío",
          en: "Delegating preserves pausing and sending",
        },
        paragraphs: [
          {
            es: "Un bucle manual con yield dentro pierde lo que el llamador envía con .send() y obliga a reimplementar el protocolo. yield from delega el protocolo entero al subgenerador: valores, pausas y envíos atraviesan sin tocar tu código.",
            en: "A manual loop with yield inside loses what the caller sends with .send() and forces reimplementing the protocol. yield from delegates the whole protocol to the subgenerator: values, pauses and sends pass through untouched.",
          },
        ],
        code: 'def sub():\n    yield "a"\n    yield "b"\ndef g():\n    yield from sub()\n    yield "c"\n\nprint(list(g()))',
        output: "['a', 'b', 'c']",
        takeaway: {
          es: "yield from subgenerador: una sola delegación, protocolo intacto.",
          en: "yield from subgenerator: one delegation, protocol intact.",
        },
      },
    ],
  },
  "4.5": {
    intro: {
      es: "Esperar sin bloquear: varias tareas avanzan en un solo hilo.",
      en: "Waiting without blocking: several tasks advance on one thread.",
    },
    goal: {
      es: "Distinguir async def/await y correr con asyncio.run sin bloquear el hilo.",
      en: "Tell async def/await apart and run with asyncio.run without blocking the thread.",
    },
    outcomes: [
      {
        es: "Definir una corrutina con async def",
        en: "Define a coroutine with async def",
      },
      { es: "Ceder el control con await", en: "Yield control with await" },
      { es: "Arrancarla con asyncio.run", en: "Start it with asyncio.run" },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué cambia al escribir async def?",
          en: "What changes when writing async def?",
        },
        title: {
          es: "async def crea una corrutina que aún no corre",
          en: "async def creates a coroutine that has not run yet",
        },
        paragraphs: [
          {
            es: "Una función async def no se ejecuta al llamarla: devuelve una corrutina pendiente. Recién corre cuando un bucle de eventos la arranca, típicamente con asyncio.run(corutina), que la ejecuta hasta terminar y devuelve su resultado.",
            en: "An async def function does not run when called: it returns a pending coroutine. It only runs when an event loop starts it, typically asyncio.run(coroutine), which runs it to completion and returns its result.",
          },
        ],
        code: "import asyncio\nasync def f():\n    return 3\n\nprint(asyncio.run(f()))",
        output: "3",
        takeaway: {
          es: "async def no corre al llamar; asyncio.run la ejecuta y devuelve el valor.",
          en: "async def does not run on call; asyncio.run executes it and returns the value.",
        },
      },
      {
        suggestion: {
          es: "¿Qué hace await exactamente?",
          en: "What exactly does await do?",
        },
        title: {
          es: "await cede el control mientras espera",
          en: "await yields control while waiting",
        },
        paragraphs: [
          {
            es: "await pausa la corrutina actual sin bloquear el hilo: el bucle de eventos aprovecha para avanzar otras tareas mientras la operación esperada (una espera, una red) termina. Al completarse, la corrutina se reanuda.",
            en: "await pauses the current coroutine without blocking the thread: the event loop uses the time to advance other tasks while the awaited operation (a wait, a network call) finishes. On completion, the coroutine resumes.",
          },
        ],
        code: 'import asyncio\nasync def f():\n    await asyncio.sleep(0)\n    return "ok"\n\nprint(asyncio.run(f()))',
        output: "ok",
        takeaway: {
          es: "await = «espero acá, pero deja avanzar a otras».",
          en: 'await = "I wait here, but let others advance".',
        },
      },
      {
        suggestion: {
          es: "¿Cuándo conviene este modelo?",
          en: "When is this model worthwhile?",
        },
        title: {
          es: "Ideal para esperar IO, no para calcular",
          en: "Ideal for waiting on IO, not for computing",
        },
        paragraphs: [
          {
            es: "asyncio rinde cuando el programa pasa el tiempo esperando (red, disco, temporizadores): muchas tareas esperan en un solo hilo. Para cálculo pesado de CPU no acelera nada; ahí hacen falta procesos, como verás en la siguiente lección.",
            en: "asyncio shines when the program spends its time waiting (network, disk, timers): many tasks wait on a single thread. For heavy CPU work it speeds nothing up; there you need processes, as you will see next lesson.",
          },
        ],
        code: 'import asyncio\nasync def tarea(nombre):\n    await asyncio.sleep(0)\n    return nombre\n\nprint(asyncio.run(tarea("listo")))',
        output: "listo",
        takeaway: {
          es: "asyncio = esperas concurrentes en un hilo; CPU pesada = procesos.",
          en: "asyncio = concurrent waiting on one thread; heavy CPU = processes.",
        },
      },
    ],
  },
  "4.6": {
    intro: {
      es: "Hilos que esperan y procesos que sí calculan en paralelo.",
      en: "Threads that wait and processes that truly compute in parallel.",
    },
    goal: {
      es: "Distinguir ThreadPoolExecutor (espera) de ProcessPoolExecutor (CPU paralela).",
      en: "Tell ThreadPoolExecutor (waiting) from ProcessPoolExecutor (parallel CPU) apart.",
    },
    outcomes: [
      {
        es: "Entregar trabajo a un ThreadPoolExecutor",
        en: "Hand work to a ThreadPoolExecutor",
      },
      {
        es: "Reconocer el límite del GIL para CPU",
        en: "Recognize the GIL limit for CPU",
      },
      {
        es: "Elegir procesos para paralelismo real de CPU",
        en: "Choose processes for real CPU parallelism",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cómo delego trabajo a hilos?",
          en: "How do I delegate work to threads?",
        },
        title: {
          es: "ThreadPoolExecutor: reparte y recoge",
          en: "ThreadPoolExecutor: hands out and collects",
        },
        paragraphs: [
          {
            es: "Un pool de hilos recibe funciones con submit(funcion, argumentos...) y devuelve un futuro: su .result() espera y entrega el valor cuando termina. Es perfecto para trabajo que espera (IO), porque los hilos sí se liberan mientras esperan.",
            en: "A thread pool receives functions with submit(function, arguments...) and returns a future: its .result() waits and gives the value when done. It is perfect for waiting work (IO), because threads do free up while waiting.",
          },
        ],
        code: "from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(1) as p:\n    print(p.submit(abs, -3).result())",
        output: "3",
        steps: [
          {
            code: "p.submit(abs, -3)",
            description: {
              es: "Entrega abs(-3) a un hilo del pool y devuelve un futuro.",
              en: "Hands abs(-3) to a pool thread and returns a future.",
            },
          },
          {
            code: ".result()",
            description: {
              es: "Espera el resultado del futuro: 3.",
              en: "Waits for the future's result: 3.",
            },
          },
        ],
        takeaway: {
          es: "submit() entrega y no bloquea; .result() recoge al final.",
          en: "submit() hands out without blocking; .result() collects at the end.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué los hilos no aceleran el cálculo?",
          en: "Why don't threads speed up computation?",
        },
        title: {
          es: "El GIL: un solo hilo ejecuta Python a la vez",
          en: "The GIL: only one thread runs Python at a time",
        },
        paragraphs: [
          {
            es: "El Global Interpreter Lock permite ejecutar bytecode de Python en un solo hilo a la vez. Por eso dos hilos calculando no avanzan más rápido que uno: se turnan. En cambio, mientras esperan IO, sí liberan el turno.",
            en: "The Global Interpreter Lock allows only one thread to execute Python bytecode at a time. So two computing threads are no faster than one: they take turns. While waiting on IO, though, they do release their turn.",
          },
        ],
        code: "import threading\nprint(threading.current_thread().name)",
        output: "MainThread",
        takeaway: {
          es: "Hilos = bueno esperando IO; para CPU, el GIL los serializa.",
          en: "Threads = good at waiting on IO; for CPU, the GIL serializes them.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo logro paralelismo de CPU de verdad?",
          en: "How do I get real CPU parallelism?",
        },
        title: {
          es: "ProcessPoolExecutor: procesos aparte",
          en: "ProcessPoolExecutor: separate processes",
        },
        paragraphs: [
          {
            es: "Un proceso es un programa Python completo, con su propio intérprete y su propio GIL. ProcessPoolExecutor reparte el cálculo entre procesos que sí corren en paralelo en varios núcleos: es la vía para CPU pesada en Python tradicional.",
            en: "A process is a complete Python program, with its own interpreter and its own GIL. ProcessPoolExecutor splits computation across processes that truly run in parallel on several cores: it is the way for heavy CPU in traditional Python.",
          },
        ],
        code: 'from concurrent.futures import ProcessPoolExecutor\ndef cuadrado(n):\n    return n * n\n\nif __name__ == "__main__":\n    with ProcessPoolExecutor(2) as p:\n        print(list(p.map(cuadrado, [1, 2, 3])))',
        output: "[1, 4, 9]",
        takeaway: {
          es: "CPU paralela = procesos; esperas concurrentes = hilos o asyncio.",
          en: "Parallel CPU = processes; concurrent waiting = threads or asyncio.",
        },
      },
    ],
  },
  "4.7": {
    intro: {
      es: "Contratos de forma con Protocol y piezas genéricas con TypeVar.",
      en: "Shape contracts with Protocol and generic pieces with TypeVar.",
    },
    goal: {
      es: "Describir «qué debe poder hacer» un objeto sin exigir herencia, y reutilizar un tipo.",
      en: 'Describe "what an object must be able to do" without requiring inheritance, and reuse one type.',
    },
    outcomes: [
      {
        es: "Definir un contrato con Protocol",
        en: "Define a contract with Protocol",
      },
      {
        es: "Usar runtime_checkable sabiendo su límite",
        en: "Use runtime_checkable knowing its limit",
      },
      {
        es: "Reutilizar un tipo con TypeVar",
        en: "Reuse a type variable with TypeVar",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Qué clase satisface un Protocol?",
          en: "What class satisfies a Protocol?",
        },
        title: {
          es: "Protocol: forma, no herencia",
          en: "Protocol: shape, not inheritance",
        },
        paragraphs: [
          {
            es: "Un Protocol describe los métodos y atributos que algo debe tener. Cualquier clase con esa forma compatible lo satisface, sin heredar de él: importa el «qué hace», no el «de quién desciende».",
            en: 'A Protocol describes the methods and attributes something must have. Any class with that compatible shape satisfies it, without inheriting from it: what matters is "what it does", not "what it descends from".',
          },
        ],
        code: 'from typing import Protocol\nclass Saludable(Protocol):\n    def saludar(self) -> str: ...\nclass Persona:\n    def saludar(self) -> str:\n        return "hola"\n\ndef presentar(obj: Saludable) -> str:\n    return obj.saludar()\n\nprint(presentar(Persona()))',
        output: "hola",
        takeaway: {
          es: "Protocol = contrato de forma; se cumple teniendo los métodos, sin heredar.",
          en: "Protocol = shape contract; satisfied by having the methods, without inheriting.",
        },
      },
      {
        suggestion: {
          es: "¿Qué garantiza @runtime_checkable?",
          en: "What does @runtime_checkable guarantee?",
        },
        title: {
          es: "isinstance superficial, ojo con el límite",
          en: "Superficial isinstance, mind the limit",
        },
        paragraphs: [
          {
            es: "Con @runtime_checkable puedes usar isinstance contra un Protocol, pero en ejecución solo se verifica que existan los métodos, no sus firmas. Las firmas completas las chequea una herramienta de tipos, no el isinstance.",
            en: "With @runtime_checkable you can use isinstance against a Protocol, but at runtime it only checks that the methods exist, not their signatures. Full signatures are checked by a type tool, not by isinstance.",
          },
        ],
        code: "from typing import Protocol, runtime_checkable\n@runtime_checkable\nclass P(Protocol):\n    def __len__(self): ...\n\nprint(isinstance([], P))",
        output: "True",
        takeaway: {
          es: "runtime_checkable mira presencia de métodos; el chequeo fino es estático.",
          en: "runtime_checkable checks method presence; fine checking is static.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo escribo «devuelve lo mismo que recibe»?",
          en: 'How do I write "returns whatever it receives"?',
        },
        title: {
          es: "TypeVar: un tipo reutilizable T",
          en: "TypeVar: a reusable type T",
        },
        paragraphs: [
          {
            es: 'TypeVar("T") define una variable de tipo: «el tipo que sea T entra y T sale». Así, una función identidad o «el primer elemento» conserva el tipo concreto de cada llamada sin duplicar firmas.',
            en: 'TypeVar("T") defines a type variable: "whatever type T goes in, T comes out". So an identity or "first element" function keeps each call\'s concrete type without duplicating signatures.',
          },
        ],
        code: 'from typing import TypeVar\nT = TypeVar("T")\ndef identidad(valor: T) -> T:\n    return valor\n\nprint(identidad("hola"))\nprint(identidad(3))',
        output: "hola\n3",
        steps: [
          {
            code: 'T = TypeVar("T")',
            description: {
              es: "Declara la variable de tipo T.",
              en: "Declares the type variable T.",
            },
          },
          {
            code: "valor: T -> T",
            description: {
              es: "Lo que entra como T sale como ese mismo T.",
              en: "What goes in as T comes out as that same T.",
            },
          },
        ],
        takeaway: {
          es: "TypeVar liga entrada y salida: mismo tipo en ambos lados.",
          en: "TypeVar links input and output: same type on both sides.",
        },
      },
    ],
  },
  "4.8": {
    intro: {
      es: "Decoradores en pila, decoradores de clases y caché con lru_cache.",
      en: "Stacked decorators, class decorators and caching with lru_cache.",
    },
    goal: {
      es: "Predecir el orden de aplicación y decorar clases, además de cachear resultados.",
      en: "Predict application order and decorate classes, plus cache results.",
    },
    outcomes: [
      {
        es: "Aplicar decoradores de abajo hacia arriba",
        en: "Apply decorators bottom-up",
      },
      { es: "Decorar una clase entera", en: "Decorate a whole class" },
      {
        es: "Cachear con lru_cache para no recalcular",
        en: "Cache with lru_cache to avoid recomputing",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿En qué orden se aplican @plus y @twice?",
          en: "In what order do @plus and @twice apply?",
        },
        title: {
          es: "La pila se aplica de abajo hacia arriba",
          en: "The stack applies bottom-up",
        },
        paragraphs: [
          {
            es: "Con varios @, el más cercano a la función se aplica primero: @plus sobre @twice sobre f equivale a plus(twice(f)). Al llamar, el de arriba envuelve el resultado del de abajo.",
            en: "With several @, the one closest to the function applies first: @plus over @twice over f equals plus(twice(f)). When called, the top one wraps the lower one's result.",
          },
        ],
        code: "def plus(f):\n    return lambda: f() + 1\ndef twice(f):\n    return lambda: f() * 2\n@plus\n@twice\ndef f():\n    return 3\n\nprint(f())",
        output: "7",
        steps: [
          {
            code: "@twice (abajo)",
            description: {
              es: "Se aplica primero: 3 * 2 = 6.",
              en: "Applies first: 3 * 2 = 6.",
            },
          },
          {
            code: "@plus (arriba)",
            description: {
              es: "Envuelve lo anterior: 6 + 1 = 7.",
              en: "Wraps the previous result: 6 + 1 = 7.",
            },
          },
        ],
        takeaway: {
          es: "Orden de aplicación: de abajo hacia arriba, como paréntesis anidados.",
          en: "Application order: bottom-up, like nested parentheses.",
        },
      },
      {
        suggestion: {
          es: "¿Puedo decorar una clase completa?",
          en: "Can I decorate a whole class?",
        },
        title: {
          es: "Decorador de clases: tocar la clase al crearla",
          en: "Class decorator: touch the class at creation",
        },
        paragraphs: [
          {
            es: "Un decorador de clases recibe la clase y devuelve una clase (a menudo la misma, modificada). Sirve para registrarla, agregarle atributos o envolverla, una sola vez al definirla.",
            en: "A class decorator receives the class and returns a class (often the same, modified). It is used to register it, add attributes or wrap it, once at definition time.",
          },
        ],
        code: 'def d(cls):\n    cls.tag = "ok"\n    return cls\n@d\nclass C:\n    pass\n\nprint(C.tag)',
        output: "ok",
        takeaway: {
          es: "@decorador sobre class = decorador(clase) al momento de crearla.",
          en: "@decorator over class = decorator(class) at creation time.",
        },
      },
      {
        suggestion: {
          es: "¿Cómo evito recalcular lo mismo mil veces?",
          en: "How do I avoid recomputing the same thing a thousand times?",
        },
        title: {
          es: "lru_cache: memoria de resultados",
          en: "lru_cache: result memory",
        },
        paragraphs: [
          {
            es: "functools.lru_cache guarda el resultado de cada llamada por sus argumentos: la segunda vez con los mismos datos, devuelve la copia guardada sin ejecutar la función. En recursiones como Fibonacci, eso cambia un desastre exponencial por una tarea lineal.",
            en: "functools.lru_cache stores each call's result by its arguments: the second time with the same data, it returns the stored copy without running the function. In recursions like Fibonacci, that turns an exponential disaster into a linear task.",
          },
        ],
        code: "from functools import lru_cache\n@lru_cache\ndef f(x):\n    return x * x\n\nprint(f(4))\nprint(f(4))",
        output: "16\n16",
        steps: [
          {
            code: "f(4)",
            description: {
              es: "Primera vez: calcula 16 y lo guarda.",
              en: "First time: computes 16 and stores it.",
            },
          },
          {
            code: "f(4) otra vez",
            description: {
              es: "Devuelve el 16 guardado, sin recalcular.",
              en: "Returns the stored 16, without recomputing.",
            },
          },
        ],
        takeaway: {
          es: "@lru_cache memoriza por argumentos; ideal para funciones puras repetidas.",
          en: "@lru_cache memorizes by arguments; ideal for repeated pure functions.",
        },
      },
    ],
  },
  "4.9": {
    intro: {
      es: "Gestores de contexto avanzados: crear los tuyos y manejar muchos a la vez.",
      en: "Advanced context managers: create your own and manage many at once.",
    },
    goal: {
      es: "Convertir un generador en gestor con @contextmanager y agrupar con ExitStack.",
      en: "Turn a generator into a manager with @contextmanager and group with ExitStack.",
    },
    outcomes: [
      {
        es: "Crear un gestor con @contextmanager y yield",
        en: "Create a manager with @contextmanager and yield",
      },
      {
        es: "Agrupar recursos dinámicos con ExitStack",
        en: "Group dynamic resources with ExitStack",
      },
      {
        es: "Saber qué pasa si el bloque falla",
        en: "Know what happens when the block fails",
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Cómo convierto un generador en un with?",
          en: "How do I turn a generator into a with?",
        },
        title: {
          es: "@contextmanager: yield en el medio",
          en: "@contextmanager: yield in the middle",
        },
        paragraphs: [
          {
            es: "Con @contextmanager, el código antes del yield es la preparación (como __enter__), el valor del yield es lo que va tras as, y el código después del yield es la limpieza (como __exit__). Una sola función hace de las dos mitades.",
            en: "With @contextmanager, the code before the yield is the setup (like __enter__), the yield's value is what goes after as, and the code after the yield is the cleanup (like __exit__). One function does both halves.",
          },
        ],
        code: "from contextlib import contextmanager\n@contextmanager\ndef c():\n    yield 5\n\nwith c() as x:\n    print(x)",
        output: "5",
        steps: [
          {
            code: "@contextmanager",
            description: {
              es: "Marca la función generadora como fábrica de gestores.",
              en: "Marks the generator function as a manager factory.",
            },
          },
          {
            code: "yield 5",
            description: {
              es: "Entrega 5 como valor del as; al salir, sigue tras el yield.",
              en: "Hands over 5 as the as-value; on exit, it resumes after the yield.",
            },
          },
        ],
        takeaway: {
          es: "Antes del yield se prepara; tras el yield se limpia.",
          en: "Before the yield: setup. After the yield: cleanup.",
        },
      },
      {
        suggestion: {
          es: "¿Y si la cantidad de archivos no se conoce de antemano?",
          en: "What if the number of files is not known beforehand?",
        },
        title: {
          es: "ExitStack: muchos with en uno dinámico",
          en: "ExitStack: many withs in one dynamic block",
        },
        paragraphs: [
          {
            es: "ExitStack es un gestor que gestiona gestores: con enter_context() agregas recursos en tiempo de ejecución (incluso dentro de un bucle) y todos se cierran en orden inverso al salir, fallen o no los pasos intermedios.",
            en: "ExitStack is a manager that manages managers: with enter_context() you add resources at runtime (even inside a loop) and they all close in reverse order on exit, whatever intermediate steps did.",
          },
        ],
        code: "from contextlib import ExitStack, nullcontext\nwith ExitStack() as s:\n    x = s.enter_context(nullcontext(2))\n    print(x)",
        output: "2",
        takeaway: {
          es: "ExitStack cierra todo lo agregado, en reversa, siempre.",
          en: "ExitStack closes everything added, in reverse, always.",
        },
      },
      {
        suggestion: {
          es: "¿Qué pasa si adentro lanzo un error?",
          en: "What happens if I raise an error inside?",
        },
        title: {
          es: "La limpieza corre aun con excepción",
          en: "Cleanup runs even on exception",
        },
        paragraphs: [
          {
            es: "Si el bloque falla, el error se entrega en el punto del yield dentro de tu gestor (≈ __exit__): un try/finally alrededor del yield garantiza tu limpieza, y luego el error sigue su camino salvo que devuelvas supresión explícita.",
            en: "If the block fails, the error is thrown in at the yield point inside your manager (≈ __exit__): a try/finally around the yield guarantees your cleanup, and then the error continues on its way unless you explicitly suppress it.",
          },
        ],
        code: 'from contextlib import contextmanager\n@contextmanager\ndef c():\n    try:\n        yield 1\n    finally:\n        print("cleanup")\n\ntry:\n    with c():\n        raise ValueError("boom")\nexcept ValueError:\n    print("caught")',
        output: "cleanup\ncaught",
        steps: [
          {
            code: "raise ValueError",
            description: {
              es: "El with entrega el error en el yield de c().",
              en: "The with throws the error in at c()'s yield.",
            },
          },
          {
            code: "finally",
            description: {
              es: "La limpieza corre igual; después el error llega al except externo.",
              en: "Cleanup runs anyway; then the error reaches the outer except.",
            },
          },
        ],
        takeaway: {
          es: "try/finally alrededor del yield = limpieza garantizada.",
          en: "try/finally around the yield = guaranteed cleanup.",
        },
      },
    ],
  },
  "4.10": {
    intro: {
      es: "Trampas clásicas de Python avanzado y cómo detectarlas en tu código.",
      en: "Classic advanced Python traps and how to spot them in your code.",
    },
    goal: {
      es: "Evitar la lista por defecto compartida, la captura tardía y el alias sorpresa.",
      en: "Avoid the shared default list, late binding and surprise aliasing.",
    },
    outcomes: [
      {
        es: "Detectar un defecto mutable compartido",
        en: "Spot a shared mutable default",
      },
      { es: "Fijar valores de bucle con x=x", en: "Fix loop values with x=x" },
      {
        es: "Usar None como centinela de «sin valor»",
        en: 'Use None as a "no value" sentinel',
      },
    ],
    pages: [
      {
        suggestion: {
          es: "¿Por qué la segunda llamada recuerda la primera?",
          en: "Why does the second call remember the first?",
        },
        title: {
          es: "Trampa 1: el defecto [] se comparte",
          en: "Trap 1: the [] default is shared",
        },
        paragraphs: [
          {
            es: "Los valores por defecto se crean una vez, al definir la función (Unidad 2). Si el defecto es una lista, todas las llamadas comparten esa misma lista y acumulan cambios entre sí.",
            en: "Default values are created once, when the function is defined (Unit 2). If the default is a list, every call shares that same list and accumulates changes across calls.",
          },
        ],
        code: "def f(x=[]):\n    x.append(1)\n    return len(x)\n\nf()\nprint(f())",
        output: "2",
        steps: [
          {
            code: "f()",
            description: {
              es: "Primera llamada: la lista compartida pasa a tener 1 elemento.",
              en: "First call: the shared list now has 1 item.",
            },
          },
          {
            code: "f() otra vez",
            description: {
              es: "Agrega otro al mismo objeto: len vale 2. Sorpresa.",
              en: "Adds another to the same object: len is 2. Surprise.",
            },
          },
        ],
        takeaway: {
          es: "Defecto mutable = estado escondido entre llamadas.",
          en: "Mutable default = hidden state across calls.",
        },
      },
      {
        suggestion: {
          es: "¿Cuál es la forma correcta de «sin valor»?",
          en: 'What is the correct "no value" pattern?',
        },
        title: {
          es: "None centinela: crear la lista adentro",
          en: "None sentinel: create the list inside",
        },
        paragraphs: [
          {
            es: "Usa x=None como marca de «no pasó nada» y crea la lista nueva dentro del cuerpo, en cada llamada sin argumento. Cada llamada obtiene su propio objeto y nada se comparte.",
            en: 'Use x=None as a "nothing was passed" marker and create the new list inside the body, on each call without an argument. Each call gets its own object and nothing is shared.',
          },
        ],
        code: "def f(x=None):\n    if x is None:\n        x = []\n    x.append(1)\n    return x\n\nprint(f())\nprint(f())",
        output: "[1]\n[1]",
        takeaway: {
          es: "x=None + crear adentro = cada llamada, su propia lista.",
          en: "x=None + create inside = each call, its own list.",
        },
      },
      {
        suggestion: {
          es: "¿Por qué fs[0]() vale 0 acá pero 2 en la lección 3.2?",
          en: "Why is fs[0]() 0 here but 2 in lesson 3.2?",
        },
        title: {
          es: "Trampa 2: captura tardía vs fijada",
          en: "Trap 2: late vs fixed capture",
        },
        paragraphs: [
          {
            es: "Es el mismo fenómeno de la Unidad 3, ahora como trampa conocida: sin fijar, todas las lambdas ven el último valor del bucle; con lambda x=x, el defecto se evalúa en cada vuelta y cada función guarda su valor. Reconocer el patrón es la mitad de la solución.",
            en: "It is the same Unit 3 phenomenon, now as a known trap: unfixed, all lambdas see the loop's last value; with lambda x=x, the default is evaluated each pass and each function keeps its value. Recognizing the pattern is half the fix.",
          },
        ],
        code: "fs = [lambda x=x: x for x in range(3)]\nprint(fs[0]())",
        output: "0",
        takeaway: {
          es: "Si una lista de funciones «recuerda mal», busca captura tardía.",
          en: 'If a list of functions "remembers wrong", look for late binding.',
        },
      },
    ],
  },
};
