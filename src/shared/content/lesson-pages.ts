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
};
