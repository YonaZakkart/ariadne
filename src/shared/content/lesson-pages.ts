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
};
