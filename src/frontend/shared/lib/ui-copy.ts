"use client";

import type { Locale } from "@/frontend/shared/lib/locale";
import { usePreferences } from "@/frontend/shared/stores/preferences";

export interface HomeCopy {
  eyebrow: string;
  titleLead: string;
  titleThread: string;
  lede: string;
  primaryCta: string;
  secondaryCta: string;
  hint: string;
  stepsTitle: string;
  steps: { title: string; text: string }[];
  motifCaption: string;
}

export interface UiCopy {
  nav: {
    home: string;
    diagnostic: string;
    map: string;
    progress: string;
    settings: string;
  };
  common: {
    skipToContent: string;
    backToMap: string;
    progress: string;
    listen: string;
    pause: string;
    resume: string;
    stop: string;
    open: string;
    close: string;
    cancel: string;
  };
  settings: {
    title: string;
    description: string;
    theme: string;
    dark: string;
    light: string;
    system: string;
    reading: string;
    readingHint: string;
    plain: string;
    plainHint: string;
    voice: string;
    voiceHint: string;
    language: string;
    languageHint: string;
    reset: string;
    resetHint: string;
    resetConfirm: string;
    confirm: string;
    storageNote: string;
  };
  home: HomeCopy;
  lesson: {
    part1: string;
    part2: string;
    completed: string;
    reviewQuiz: string;
    startQuiz: string;
    verifyHint: string;
    correct: string;
    incorrect: string;
    conceptVerified: string;
    misconception: string;
    why: string;
    perfect: string;
    score: string;
    repeat: string;
    finish: string;
    next: string;
    reviewTheory: string;
    viewTheory: string;
    question: string;
    of: string;
    perfectText: string;
    retryText: string;
    diagnosticNote: string;
    item: string;
    confirmContinue: string;
    confirmReport: string;
    confidence: string;
    calibration: string;
    confidenceHint: string;
    confidenceLegend: string;
    selected: string;
    optionsLabel: string;
    feedbackLabel: string;
    theory: string;
    quiz: string;
  };
  unit: {
    title: string;
    lesson: string;
    lessonLoading: string;
    lessonError: string;
    exercises: string;
    exercise: string;
    exerciseLoading: string;
    exerciseError: string;
    formats: Record<
      "mcq" | "predict_output" | "open_explanation" | "code_write",
      string
    >;
    answer: string;
    confidence: string;
    confident: string;
    unsure: string;
    submit: string;
    submitting: string;
    answerRequired: string;
    confidenceRequired: string;
    feedback: string;
    correct: string;
    incorrect: string;
    criteria: string;
    mentor: string;
    misconception: string;
    mastery: string;
    nextExercise: string;
    continue: string;
    prerequisite: string;
    backToPath: string;
    retry: string;
    readAloud: string;
    streamStatus: string;
    completed: string;
    source: string;
  };
  map: {
    eyebrow: string;
    title: string;
    repeat: string;
    completed: string;
    reviewBadge: string;
    open: string;
    locked: string;
    footer: string;
    states: {
      locked: string;
      available: string;
      inProgress: string;
      review: string;
      mastered: string;
    };
  };
  progress: {
    eyebrow: string;
    title: string;
    reset: string;
    resetConfirm: string;
    back: string;
    total: string;
    completed: string;
    review: string;
    locked: string;
    breakdown: string;
  };
  report: {
    eyebrow: string;
    title: string;
    level: string;
    questions: string;
    topics: Record<string, string>;
    solid: string;
    solidHint: string;
    intuitive: string;
    intuitiveHint: string;
    blind: string;
    blindHint: string;
    mentor: string;
    recommendations: string;
    priority: string;
    suggested: string;
    completed: string;
    study: string;
    review: string;
    mentorBlind: string;
    mentorSolid: string;
    and: string;
    levels: { Basico: string; Intermedio: string; Avanzado: string };
  };
  flow: {
    goalLabel: string;
    goalPlaceholder: string;
    goalHint: string;
    goalSubmit: string;
    goalLoading: string;
    goalError: string;
    retry: string;
    empty: string;
    continuePath: string;
    pathEyebrow: string;
    pathTitle: string;
    pathDescription: string;
    pathLoading: string;
    pathError: string;
    pathEmpty: string;
    accept: string;
    skip: string;
    active: string;
    pending: string;
    done: string;
    skipped: string;
    pathStep: string;
  };
}

const ES: UiCopy = {
  nav: {
    home: "Inicio",
    diagnostic: "Diagnóstico",
    map: "Mapa",
    progress: "Progreso",
    settings: "Configuración",
  },
  common: {
    skipToContent: "Saltar al contenido",
    backToMap: "Volver al mapa",
    progress: "Progreso",
    listen: "Escuchar",
    pause: "Pausar",
    resume: "Continuar",
    stop: "Detener",
    open: "Abrir",
    close: "Cerrar",
    cancel: "Cancelar",
  },
  settings: {
    title: "Configuración",
    description: "Ajusta Ariadne a tu forma de leer.",
    theme: "Tema",
    dark: "Oscuro",
    light: "Claro",
    system: "Sistema",
    reading: "Modo lectura",
    readingHint: "Fuente Atkinson, fondo crema y líneas más cortas.",
    plain: "Lenguaje sencillo",
    plainHint: "Frases cortas y menos términos técnicos.",
    voice: "Lectura en voz alta",
    voiceHint: "Muestra el botón Escuchar en las lecciones.",
    language: "Idioma",
    languageHint: "Cambia la interfaz sin recargar la página.",
    reset: "Borrar mis datos",
    resetHint:
      "Elimina el progreso y las preferencias de este navegador, y tu sesión anónima del servidor.",
    resetConfirm: "¿Borrar tu progreso y tus preferencias de este navegador?",
    confirm: "Borrar",
    storageNote: "Las preferencias se guardan en este navegador.",
  },
  home: {
    eyebrow: "Python · diagnóstico adaptativo · sin registro",
    titleLead: "Sigue el hilo hasta",
    titleThread: "el concepto que no dominas",
    lede: "Ariadne no te pregunta qué sabes: te lo demuestra con ejercicios reales. Cuando fallas, rastrea el error hasta el prerrequisito que falta y lo dibuja en el mapa.",
    primaryCta: "Empezar diagnóstico",
    secondaryCta: "Ver el mapa",
    hint: "10 ítems · unos 8 minutos · sin datos personales",
    stepsTitle: "Cómo funciona",
    steps: [
      {
        title: "Diagnóstico por evidencia",
        text: "Diez ejercicios con código real y tu nivel de confianza. Nada de autoevaluación: código que se ejecuta o se predice.",
      },
      {
        title: "Ruta sobre el grafo",
        text: "Nueve lecciones con prerrequisitos. Se abren en orden, y el diagnóstico adelanta las que debes repasar.",
      },
      {
        title: "El hilo del error",
        text: "Un fallo se etiqueta con un malentendido y el mapa traza la línea hasta el concepto que lo causa.",
      },
    ],
    motifCaption: "El hilo de Ariadne: sale del laberinto, no lo rodea.",
  },
  lesson: {
    part1: "Parte 1: Teoría",
    part2: "Parte 2: Quiz de comprobación",
    completed: "Completada",
    reviewQuiz: "Repasar quiz",
    startQuiz: "Iniciar quiz",
    verifyHint:
      "Verifica el concepto con las preguntas rápidas antes de avanzar.",
    correct: "Correcto",
    incorrect: "Incorrecto",
    conceptVerified: "Concepto verificado",
    misconception: "Malentendido detectado",
    why: "¿Por qué ocurre esto en Python?",
    perfect: "Quiz perfecto",
    score: "Aciertos",
    repeat: "Repetir quiz",
    finish: "Finalizar y desbloquear la siguiente lección",
    next: "Siguiente pregunta",
    reviewTheory: "Repasar teoría",
    viewTheory: "Ver teoría",
    question: "Pregunta",
    of: "de",
    perfectText:
      "Dominas los conceptos de esta lección. Al finalizar se desbloqueará la siguiente.",
    retryText:
      "Puedes repetir el quiz para consolidar los conceptos fallados. Si finalizas ahora, la lección quedará completada igualmente.",
    diagnosticNote:
      "No verás si acertaste hasta el final para mantener la precisión del diagnóstico.",
    item: "Ítem",
    confirmContinue: "Confirmar y seguir",
    confirmReport: "Confirmar y ver informe",
    confidence: "¿Qué tan seguro estás de tu respuesta?",
    calibration: "Calibración diagnóstica",
    confidenceHint: "Tu nivel de certeza ajusta las recomendaciones de repaso",
    confidenceLegend: "Nivel de certeza",
    selected: "Seleccionada",
    optionsLabel: "Opciones de respuesta",
    feedbackLabel: "Retroalimentación técnica",
    theory: "Teoría",
    quiz: "Quiz",
  },
  unit: {
    title: "Unidad de aprendizaje",
    lesson: "Lección",
    lessonLoading: "La lección se está preparando…",
    lessonError:
      "No pudimos cargar la lección. Revisa tu conexión e inténtalo de nuevo.",
    exercises: "Ejercicios",
    exercise: "Ejercicio",
    exerciseLoading: "Generando ejercicios…",
    exerciseError: "No pudimos cargar los ejercicios. Vuelve a intentarlo.",
    formats: {
      mcq: "Opción múltiple",
      predict_output: "Predecir la salida",
      open_explanation: "Explicar con tus palabras",
      code_write: "Escribir código",
    },
    answer: "Tu respuesta",
    confidence: "Antes de enviar, ¿qué tan seguro estás?",
    confident: "Estoy seguro",
    unsure: "No estoy seguro",
    submit: "Enviar respuesta",
    submitting: "Revisando respuesta…",
    answerRequired: "Escribe o elige una respuesta para continuar.",
    confidenceRequired: "Elige tu nivel de seguridad antes de enviar.",
    feedback: "Retroalimentación",
    correct: "Respuesta correcta",
    incorrect: "Respuesta incorrecta",
    criteria: "Revisión por criterio",
    mentor: "Mensaje del Mentor",
    misconception: "Malentendido detectado",
    mastery: "Estado del concepto",
    nextExercise: "Continuar al siguiente ejercicio",
    continue: "Continuar a la siguiente unidad",
    prerequisite: "Volver al prerrequisito",
    backToPath: "Volver a la ruta",
    retry: "Reintentar",
    readAloud: "Leer la lección en voz alta",
    streamStatus: "La lección está llegando progresivamente.",
    completed: "Terminaste los dos ejercicios de esta unidad.",
    source: "Contenido de respaldo",
  },
  map: {
    eyebrow: "Currículo estructurado · Python 3.12",
    title: "Mapa de aprendizaje",
    repeat: "Repetir diagnóstico",
    completed: "lecciones completadas",
    reviewBadge: "Repaso sugerido",
    open: "Abrir",
    locked: "Bloqueada",
    footer:
      "Las lecciones se desbloquean en orden. Completa el quiz de cada lección para avanzar; las marcadas como repaso sugerido refuerzan los conceptos detectados en tu diagnóstico.",
    states: {
      locked: "Bloqueada",
      available: "Disponible",
      inProgress: "En progreso",
      review: "Repaso sugerido",
      mastered: "Dominada",
    },
  },
  progress: {
    eyebrow: "Mi progreso · Python 3.12",
    title: "Mi progreso",
    reset: "Reiniciar progreso",
    resetConfirm: "¿Reiniciar todo el progreso guardado en este navegador?",
    back: "Volver al mapa",
    total: "Avance total del currículo",
    completed: "completadas",
    review: "para repasar",
    locked: "bloqueadas",
    breakdown: "Desglose por módulo",
  },
  report: {
    eyebrow: "Informe diagnóstico",
    title: "Tu diagnóstico",
    level: "Nivel",
    questions: "preguntas",
    topics: {
      "tipos-primitivos": "identidad y tipos primitivos",
      mutabilidad: "mutabilidad de referencias",
      "tuplas-hashables": "elementos hashables en tuplas",
      comprensiones: "evaluación perezosa",
      "ambito-legb": "ámbitos y cierres léxicos",
      decoradores: "decoradores y contexto",
      descriptores: "descriptores y metaclases",
      "asyncio-gil": "concurrencia y GIL",
      "tipado-protocol": "tipado estructural",
    },
    solid: "Aciertos sólidos",
    solidHint: "Respuestas correctas con certeza alta",
    intuitive: "Aciertos por intuición",
    intuitiveHint: "Aciertos marcados como “Adivinando” o “Algo seguro”",
    blind: "Puntos ciegos",
    blindHint: "Errores respondidos con alta seguridad",
    mentor: "El Mentor · Regla determinista",
    recommendations: "Lecciones recomendadas según tus respuestas",
    priority: "Repaso prioritario",
    suggested: "Repaso sugerido",
    completed: "Completada",
    study: "Estudiar lección",
    review: "Repasar lección",
    mentorBlind:
      "Tu ruta inicia en el **Nivel {level}** porque resuelves con seguridad {solid} de {total} preguntas. Sin embargo, detectamos {blind} puntos ciegos con alta certeza en {topics}, por lo que marcamos esas lecciones base como repaso prioritario antes de avanzar.",
    mentorSolid:
      "Tu ruta inicia en el **Nivel {level}** porque resuelves con seguridad {solid} de {total} preguntas. No detectamos puntos ciegos con alta certeza: las recomendaciones se centran en consolidar los conceptos que respondiste con menor confianza.",
    and: " y ",
    levels: {
      Basico: "Básico",
      Intermedio: "Intermedio",
      Avanzado: "Avanzado",
    },
  },
  flow: {
    goalLabel: "¿Qué quieres aprender de Python?",
    goalPlaceholder: "Ej. Quiero entender async y el GIL",
    goalHint: "Escribe una meta concreta. No guardamos datos personales.",
    goalSubmit: "Empezar diagnóstico",
    goalLoading: "Preparando tu diagnóstico…",
    goalError: "No pudimos iniciar tu sesión. Puedes intentarlo de nuevo.",
    retry: "Intentar de nuevo",
    empty: "Todavía no hay datos para mostrar.",
    continuePath: "Ver mi ruta",
    pathEyebrow: "Ruta personalizada · Python 3.12",
    pathTitle: "Tu ruta de aprendizaje",
    pathDescription:
      "El Mentor ordenó estos conceptos según tu meta y sus prerrequisitos.",
    pathLoading: "Construyendo tu ruta…",
    pathError:
      "No pudimos cargar tu ruta. Revisa tu conexión e inténtalo de nuevo.",
    pathEmpty: "Completa tu meta y diagnóstico para construir una ruta.",
    accept: "Empezar aquí",
    skip: "Saltar",
    active: "Actual",
    pending: "Pendiente",
    done: "Completado",
    skipped: "Saltado",
    pathStep: "Concepto",
  },
};

const ES_PLAIN: UiCopy = {
  ...ES,
  lesson: {
    ...ES.lesson,
    verifyHint: "Haz las preguntas cortas antes de seguir.",
    diagnosticNote: "No verás si acertaste hasta el final.",
    confidence: "¿Qué tan seguro estás?",
    confidenceHint: "Tu seguridad cambia las recomendaciones.",
    why: "¿Por qué pasa esto?",
    perfectText: "Ya entiendes esta lección. Al terminar se abre la siguiente.",
    retryText:
      "Puedes repetir el quiz. Si terminas, la lección queda completada.",
    finish: "Terminar y abrir la siguiente lección",
    confirmContinue: "Confirmar y seguir",
    confirmReport: "Confirmar y ver el informe",
  },
  map: {
    ...ES.map,
    footer:
      "Las lecciones se abren en orden. Termina el quiz de una lección para pasar a la siguiente.",
  },
  report: {
    ...ES.report,
    solidHint: "Respuestas correctas y con seguridad alta.",
    intuitiveHint: "Respuestas correctas con poca seguridad.",
    blindHint: "Respuestas incorrectas con seguridad alta.",
    mentorBlind:
      "Empiezas en el **Nivel {level}**. Aciertas con seguridad {solid} de {total} preguntas. Encontramos {blind} errores con seguridad alta en {topics}. Por eso esas lecciones se repasan primero.",
    mentorSolid:
      "Empiezas en el **Nivel {level}**. Aciertas con seguridad {solid} de {total} preguntas. No encontramos errores con seguridad alta. Las recomendaciones repasan lo que respondiste con menos seguridad.",
  },
  settings: {
    ...ES.settings,
    description: "Elige cómo quieres leer y escuchar la app.",
    readingHint: "Letra más fácil de leer y fondo color crema.",
    plainHint: "Frases cortas y palabras fáciles.",
    voiceHint: "Añade un botón para escuchar la lección.",
    languageHint: "Cambia el idioma de la app.",
    resetHint: "Borra tu avance, tus ajustes y tu sesión anónima.",
  },
  home: {
    ...ES.home,
    eyebrow: "Aprende Python paso a paso",
    titleLead: "Encuentra lo que",
    titleThread: "todavía no entiendes",
    lede: "Ariadne te hace preguntas cortas. Si fallas, te muestra qué tema necesitas repasar. Después te lleva a una lección corta.",
    hint: "10 preguntas · 8 minutos · sin registro",
    stepsTitle: "Cómo te ayuda",
    steps: [
      {
        title: "Primero te conoce",
        text: "Resuelves 10 ejercicios cortos. Así sabemos qué sabes y qué te falta.",
      },
      {
        title: "Te ordena el camino",
        text: "Las lecciones van de lo fácil a lo difícil. Nunca empiezas por algo que necesita otra base.",
      },
      {
        title: "Te muestra el error",
        text: "Si fallas, el mapa te enseña qué tema anterior tienes que repasar.",
      },
    ],
    motifCaption: "El hilo te saca del laberinto.",
  },
};

const EN: UiCopy = {
  nav: {
    home: "Home",
    diagnostic: "Diagnostic",
    map: "Map",
    progress: "Progress",
    settings: "Settings",
  },
  common: {
    skipToContent: "Skip to content",
    backToMap: "Back to map",
    progress: "Progress",
    listen: "Listen",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    open: "Open",
    close: "Close",
    cancel: "Cancel",
  },
  settings: {
    title: "Settings",
    description: "Adjust Ariadne to how you read.",
    theme: "Theme",
    dark: "Dark",
    light: "Light",
    system: "System",
    reading: "Reading mode",
    readingHint: "Atkinson font, cream background and shorter lines.",
    plain: "Plain language",
    plainHint: "Shorter sentences and fewer technical terms.",
    voice: "Read aloud",
    voiceHint: "Shows a Listen button on lessons.",
    language: "Language",
    languageHint: "Switch the interface without reloading.",
    reset: "Delete my data",
    resetHint:
      "Removes progress and preferences from this browser, and your anonymous server session.",
    resetConfirm: "Delete your progress and preferences from this browser?",
    confirm: "Delete",
    storageNote: "Preferences stay in this browser.",
  },
  home: {
    eyebrow: "Python · adaptive diagnostic · no sign-up",
    titleLead: "Follow the thread to",
    titleThread: "the concept you're missing",
    lede: "Ariadne doesn't ask what you know: it proves it with real exercises. When you fail, it traces the error back to the missing prerequisite and draws it on the map.",
    primaryCta: "Start diagnostic",
    secondaryCta: "View the map",
    hint: "10 items · about 8 minutes · no personal data",
    stepsTitle: "How it works",
    steps: [
      {
        title: "Evidence-based diagnostic",
        text: "Ten exercises with real code and your confidence level. No self-assessment: code you run or predict.",
      },
      {
        title: "Path over the graph",
        text: "Nine lessons with prerequisites. They open in order, and the diagnostic brings forward the ones to review.",
      },
      {
        title: "The thread of the error",
        text: "A mistake is tagged with a misconception, and the map traces the line back to the concept that causes it.",
      },
    ],
    motifCaption:
      "Ariadne's thread: it leaves the maze instead of walking around it.",
  },
  lesson: {
    part1: "Part 1: Theory",
    part2: "Part 2: Check quiz",
    completed: "Completed",
    reviewQuiz: "Review quiz",
    startQuiz: "Start quiz",
    verifyHint: "Check the concept with the quick questions before moving on.",
    correct: "Correct",
    incorrect: "Incorrect",
    conceptVerified: "Concept verified",
    misconception: "Misconception detected",
    why: "Why does this happen in Python?",
    perfect: "Perfect quiz",
    score: "Correct",
    repeat: "Retry quiz",
    finish: "Finish and unlock the next lesson",
    next: "Next question",
    reviewTheory: "Review theory",
    viewTheory: "View theory",
    question: "Question",
    of: "of",
    perfectText:
      "You have mastered this lesson's concepts. Finishing will unlock the next lesson.",
    retryText:
      "You can retry the quiz to consolidate the concepts you missed. Finishing now still completes the lesson.",
    diagnosticNote:
      "You won't see whether you were right until the end, to keep the diagnostic accurate.",
    item: "Item",
    confirmContinue: "Confirm and continue",
    confirmReport: "Confirm and see report",
    confidence: "How sure are you of your answer?",
    calibration: "Diagnostic calibration",
    confidenceHint: "Your confidence adjusts the review recommendations",
    confidenceLegend: "Confidence level",
    selected: "Selected",
    optionsLabel: "Answer options",
    feedbackLabel: "Technical feedback",
    theory: "Theory",
    quiz: "Quiz",
  },
  unit: {
    title: "Learning unit",
    lesson: "Lesson",
    lessonLoading: "Preparing the lesson…",
    lessonError:
      "We couldn't load the lesson. Check your connection and try again.",
    exercises: "Exercises",
    exercise: "Exercise",
    exerciseLoading: "Generating exercises…",
    exerciseError: "We couldn't load the exercises. Please try again.",
    formats: {
      mcq: "Multiple choice",
      predict_output: "Predict the output",
      open_explanation: "Explain in your own words",
      code_write: "Write code",
    },
    answer: "Your answer",
    confidence: "Before you submit, how sure are you?",
    confident: "I'm sure",
    unsure: "I'm not sure",
    submit: "Submit answer",
    submitting: "Checking your answer…",
    answerRequired: "Write or choose an answer to continue.",
    confidenceRequired: "Choose your confidence level before submitting.",
    feedback: "Feedback",
    correct: "Correct answer",
    incorrect: "Incorrect answer",
    criteria: "Criterion by criterion",
    mentor: "Mentor message",
    misconception: "Misconception detected",
    mastery: "Concept status",
    nextExercise: "Continue to the next exercise",
    continue: "Continue to the next unit",
    prerequisite: "Return to the prerequisite",
    backToPath: "Back to the path",
    retry: "Try again",
    readAloud: "Read the lesson aloud",
    streamStatus: "The lesson is arriving progressively.",
    completed: "You finished both exercises in this unit.",
    source: "Fallback content",
  },
  map: {
    eyebrow: "Structured curriculum · Python 3.12",
    title: "Learning map",
    repeat: "Retake diagnostic",
    completed: "lessons completed",
    reviewBadge: "Suggested review",
    open: "Open",
    locked: "Locked",
    footer:
      "Lessons unlock in order. Complete each lesson's quiz to move on; lessons marked as suggested review reinforce the concepts found in your diagnostic.",
    states: {
      locked: "Locked",
      available: "Available",
      inProgress: "In progress",
      review: "Suggested review",
      mastered: "Mastered",
    },
  },
  progress: {
    eyebrow: "My progress · Python 3.12",
    title: "My progress",
    reset: "Reset progress",
    resetConfirm: "Reset all progress saved in this browser?",
    back: "Back to map",
    total: "Overall curriculum progress",
    completed: "completed",
    review: "to review",
    locked: "locked",
    breakdown: "Breakdown by module",
  },
  report: {
    eyebrow: "Diagnostic report",
    title: "Your diagnostic",
    level: "Level",
    questions: "questions",
    topics: {
      "tipos-primitivos": "primitive types and identity",
      mutabilidad: "reference mutability",
      "tuplas-hashables": "hashable elements in tuples",
      comprensiones: "lazy evaluation",
      "ambito-legb": "scopes and lexical closures",
      decoradores: "decorators and context",
      descriptores: "descriptors and metaclasses",
      "asyncio-gil": "concurrency and the GIL",
      "tipado-protocol": "structural typing",
    },
    solid: "Solid correct answers",
    solidHint: "Correct answers marked with high confidence",
    intuitive: "Intuitive correct answers",
    intuitiveHint: "Correct answers marked “Guessing” or “Somewhat sure”",
    blind: "Blind spots",
    blindHint: "Wrong answers marked with high confidence",
    mentor: "The Mentor · Deterministic rule",
    recommendations: "Lessons recommended from your answers",
    priority: "Priority review",
    suggested: "Suggested review",
    completed: "Completed",
    study: "Study lesson",
    review: "Review lesson",
    mentorBlind:
      "Your path starts at **Level {level}** because you confidently solve {solid} of {total} questions. However, we found {blind} blind spots with high confidence in {topics}, so those foundation lessons are marked as priority review before moving on.",
    mentorSolid:
      "Your path starts at **Level {level}** because you confidently solve {solid} of {total} questions. We found no high-confidence blind spots: the recommendations focus on consolidating the concepts you answered with less confidence.",
    and: " and ",
    levels: {
      Basico: "Beginner",
      Intermedio: "Intermediate",
      Avanzado: "Advanced",
    },
  },
  flow: {
    goalLabel: "What do you want to learn in Python?",
    goalPlaceholder: "E.g. I want to understand async and the GIL",
    goalHint: "Write a concrete goal. We do not store personal data.",
    goalSubmit: "Start diagnostic",
    goalLoading: "Preparing your diagnostic…",
    goalError: "We could not start your session. Try again.",
    retry: "Try again",
    empty: "There is no data to show yet.",
    continuePath: "See my path",
    pathEyebrow: "Personalized path · Python 3.12",
    pathTitle: "Your learning path",
    pathDescription:
      "The Mentor ordered these concepts around your goal and their prerequisites.",
    pathLoading: "Building your path…",
    pathError:
      "We could not load your path. Check your connection and try again.",
    pathEmpty: "Complete your goal and diagnostic to build a path.",
    accept: "Start here",
    skip: "Skip",
    active: "Current",
    pending: "Pending",
    done: "Completed",
    skipped: "Skipped",
    pathStep: "Concept",
  },
};

const EN_PLAIN: UiCopy = {
  ...EN,
  lesson: {
    ...EN.lesson,
    verifyHint: "Answer the short questions before moving on.",
    diagnosticNote: "You won't see if you were right until the end.",
    confidence: "How sure are you?",
    confidenceHint: "Your confidence changes the recommendations.",
    why: "Why does this happen?",
    perfectText: "You understand this lesson. Finishing opens the next one.",
    retryText: "You can retry the quiz. Finishing still completes the lesson.",
    finish: "Finish and open the next lesson",
    confirmContinue: "Confirm and continue",
    confirmReport: "Confirm and see the report",
  },
  map: {
    ...EN.map,
    footer:
      "Lessons open in order. Finish a lesson's quiz to move to the next one.",
  },
  report: {
    ...EN.report,
    solidHint: "Correct answers with high confidence.",
    intuitiveHint: "Correct answers with low confidence.",
    blindHint: "Wrong answers with high confidence.",
    mentorBlind:
      "You start at **Level {level}**. You confidently solve {solid} of {total} questions. We found {blind} high-confidence mistakes in {topics}. Those lessons are reviewed first.",
    mentorSolid:
      "You start at **Level {level}**. You confidently solve {solid} of {total} questions. We found no high-confidence mistakes. The recommendations review what you answered with less confidence.",
  },
  settings: {
    ...EN.settings,
    description: "Choose how you want to read and listen to the app.",
    readingHint: "Easier letters and a cream background.",
    plainHint: "Short sentences and easy words.",
    voiceHint: "Adds a button to listen to the lesson.",
    languageHint: "Change the app language.",
    resetHint:
      "Deletes your progress, your settings and your anonymous session.",
  },
  home: {
    ...EN.home,
    eyebrow: "Learn Python step by step",
    titleLead: "Find what",
    titleThread: "you don't understand yet",
    lede: "Ariadne asks you short questions. If you fail, it shows which topic to review. Then it takes you to a short lesson.",
    hint: "10 questions · 8 minutes · no sign-up",
    stepsTitle: "How it helps",
    steps: [
      {
        title: "First it gets to know you",
        text: "You solve 10 short exercises. That shows what you know and what is missing.",
      },
      {
        title: "It orders the path",
        text: "Lessons go from easy to hard. You never start with something that needs another base.",
      },
      {
        title: "It shows the error",
        text: "If you fail, the map shows which earlier topic to review.",
      },
    ],
    motifCaption: "The thread leads you out of the maze.",
  },
};

export function getUiCopy(locale: Locale, plainLanguage: boolean): UiCopy {
  if (locale === "en") return plainLanguage ? EN_PLAIN : EN;
  return plainLanguage ? ES_PLAIN : ES;
}

export function useUiCopy(): UiCopy {
  const preferences = usePreferences();
  return getUiCopy(preferences.locale, preferences.plainLanguage);
}
