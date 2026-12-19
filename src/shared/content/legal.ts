import type { LocalizedText } from "./types";

export type LegalSlug = "privacy" | "cookies" | "terms" | "accessibility";

export interface LegalSection {
  heading: LocalizedText;
  paragraphs?: LocalizedText[];
  items?: LocalizedText[];
}

export interface LegalPage {
  slug: LegalSlug;
  href: string;
  title: LocalizedText;
  updated: string;
  intro: LocalizedText;
  sections: LegalSection[];
}

export const LEGAL_UPDATED = "2026-12-18";

const ISSUES_URL = "https://github.com/YonaZakkart/ariadne/issues";

const privacy: LegalPage = {
  slug: "privacy",
  href: "/privacidad",
  title: { es: "Política de privacidad", en: "Privacy policy" },
  updated: LEGAL_UPDATED,
  intro: {
    es: "Ariadne es un proyecto educativo creado para Ryze Hacks 2026. No requiere una cuenta ni correo. Puedes elegir un nombre y fotos para tu perfil; son opcionales y se guardan solo en este navegador.",
    en: "Ariadne is an educational project built for Ryze Hacks 2026. No account or email is required. You may choose a name and photos for your profile; they are optional and stored only in this browser.",
  },
  sections: [
    {
      heading: {
        es: "Qué se guarda en tu navegador",
        en: "What is stored in your browser",
      },
      paragraphs: [
        {
          es: "Para que la app recuerde tus ajustes y tu avance, guardamos estos datos solo en tu navegador:",
          en: "So the app remembers your settings and progress, we keep this data only in your browser:",
        },
      ],
      items: [
        {
          es: "**Preferencias** (`localStorage`): idioma, tema, modo lectura, lenguaje sencillo y lectura en voz alta.",
          en: "**Preferences** (`localStorage`): language, theme, reading mode, plain language and read aloud.",
        },
        {
          es: "**Perfil y progreso** (`localStorage`): nombre, foto de perfil, portada, título elegido, títulos obtenidos, diagnósticos, intentos de pruebas, repasos pendientes y lecciones completadas. El registro de lecciones hechas y sus fechas permite mostrar la actividad semanal y la racha. También se guardan los logros con sus fechas y la cantidad de invitaciones compartidas.",
          en: "**Profile and progress** (`localStorage`): name, profile photo, cover, selected and earned titles, diagnostics, test attempts, pending reviews and completed lessons. Lesson activity dates support the weekly chart and streak. Achievement award dates and the number of shared invitations are also stored.",
        },
        {
          es: "**Conversación con Yoro** (`localStorage`): mensajes y borrador de la última lección abierta. Cerrar el panel, recargar o ir a Inicio conserva la conversación; abrir otra lección la elimina. Al preguntar, se envían tu pregunta y un contexto breve al proveedor de IA para responder. Borrar mis datos elimina también esta copia local.",
          en: "**Yoro conversation** (`localStorage`): messages and draft for the last opened lesson. Closing the panel, reloading or visiting Home keeps the conversation; opening another lesson clears it. Asking sends your question and brief context to the AI provider for a reply. Delete my data also removes this local copy.",
        },
        {
          es: "**Datos de la pestaña** (`sessionStorage`): clave personal de Groq, si la agregas, y datos temporales de sesión. Se borran al cerrar la pestaña. Reiniciar progreso conserva el perfil, las preferencias, el registro de lecciones hechas y la racha; borra el progreso y los títulos.",
          en: "**Tab data** (`sessionStorage`): your personal Groq key, if added, and temporary session data. Removed when you close the tab. Resetting progress keeps your profile, preferences, activity and streak; it clears progress and titles.",
        },
        {
          es: "**Cookies**: la de idioma y, si usas el tutor, una de sesión anónima. El detalle está en la política de cookies.",
          en: "**Cookies**: the language cookie and, if you use the tutor, an anonymous session cookie. Details are in the cookie policy.",
        },
      ],
    },
    {
      heading: {
        es: "Qué se guarda en el servidor",
        en: "What is stored on the server",
      },
      paragraphs: [
        {
          es: "Cuando usas el tutor (meta, diagnóstico adaptativo y unidades), creamos una sesión anónima identificada por un número aleatorio. En ella guardamos tu idioma, la meta que escribas, tus respuestas a los ejercicios y tu nivel de dominio de cada concepto. Nada de eso está asociado a tu identidad.",
          en: "When you use the tutor (goal, adaptive diagnostic and units), we create an anonymous session identified by a random number. It stores your language, the goal you type, your exercise answers and your mastery of each concept. None of it is linked to your identity.",
        },
        {
          es: "Por favor, no escribas datos personales en la meta ni en tus respuestas.",
          en: "Please do not type personal data in your goal or your answers.",
        },
      ],
    },
    {
      heading: {
        es: "Proveedores que tratan datos",
        en: "Providers that process data",
      },
      items: [
        {
          es: "**Vercel** aloja la app. Como cualquier servidor web, registra datos técnicos de las peticiones (por ejemplo, la IP y el navegador) en sus registros de operación.",
          en: "**Vercel** hosts the app. Like any web server, it records technical request data (for example, IP address and browser) in its operational logs.",
        },
        {
          es: "**Neon** aloja la base de datos de las sesiones anónimas.",
          en: "**Neon** hosts the database of anonymous sessions.",
        },
        {
          es: "**Groq** y **Google AI Studio** generan las lecciones y corrigen las respuestas abiertas. Solo reciben el concepto, tu nivel, tu meta y el texto de tu respuesta, nunca un identificador tuyo.",
          en: "**Groq** and **Google AI Studio** generate lessons and grade open answers. They only receive the concept, your level, your goal and the text of your answer, never an identifier of yours.",
        },
      ],
      paragraphs: [
        {
          es: "No usamos analítica, publicidad ni rastreo, y no vendemos ni compartimos datos con fines de perfilado. Las fuentes tipográficas se sirven desde nuestro propio dominio.",
          en: "We use no analytics, advertising or tracking, and we do not sell or share data for profiling. Fonts are served from our own domain.",
        },
      ],
    },
    {
      heading: { es: "Cómo borrar tus datos", en: "How to delete your data" },
      paragraphs: [
        {
          es: "Abre **Accesibilidad** y pulsa **Borrar mis datos**. Se eliminan las preferencias y el progreso de este navegador y, si existe, la sesión anónima del servidor con todas sus respuestas. También puedes borrar los datos del sitio desde la configuración de tu navegador.",
          en: "Open **Accessibility** and press **Delete my data**. It removes the preferences and progress in this browser and, if one exists, the anonymous server session with all its answers. You can also clear the site data from your browser settings.",
        },
      ],
    },
    {
      heading: { es: "Tus derechos y contacto", en: "Your rights and contact" },
      paragraphs: [
        {
          es: "Como no tratamos datos que te identifiquen, la forma más directa de ejercer tus derechos de acceso o supresión es el botón anterior. Para cualquier duda, abre una incidencia en el repositorio del proyecto.",
          en: "Since we do not process data that identifies you, the most direct way to exercise your rights of access or erasure is the button above. For any question, open an issue in the project repository.",
        },
      ],
    },
  ],
};

const cookies: LegalPage = {
  slug: "cookies",
  href: "/cookies",
  title: { es: "Política de cookies", en: "Cookie policy" },
  updated: LEGAL_UPDATED,
  intro: {
    es: "Ariadne solo usa cookies estrictamente necesarias para funcionar. No hay cookies de analítica, publicidad ni de terceros, por eso no te mostramos un banner de consentimiento.",
    en: "Ariadne only uses cookies that are strictly necessary for it to work. There are no analytics, advertising or third-party cookies, which is why we do not show a consent banner.",
  },
  sections: [
    {
      heading: { es: "Cookies que usamos", en: "Cookies we use" },
      items: [
        {
          es: "`ariadne.locale`: guarda el idioma (`es` o `en`) para que el servidor muestre la página en tu idioma desde la primera carga. Dura un año.",
          en: "`ariadne.locale`: stores the language (`es` or `en`) so the server renders the page in your language from the first load. Lasts one year.",
        },
        {
          es: "`sid`: identificador aleatorio de la sesión anónima del tutor. Solo se crea si usas el tutor, no es accesible desde JavaScript (`HttpOnly`) y dura 30 días.",
          en: "`sid`: random identifier of the tutor's anonymous session. It is only created if you use the tutor, cannot be read from JavaScript (`HttpOnly`) and lasts 30 days.",
        },
      ],
    },
    {
      heading: {
        es: "Almacenamiento local",
        en: "Local storage",
      },
      paragraphs: [
        {
          es: "Además de las cookies, la app guarda tus preferencias y tu progreso en el almacenamiento local del navegador, con claves que empiezan por `ariadne.`. Nunca se envían al servidor.",
          en: "Besides cookies, the app keeps your preferences and progress in the browser's local storage, under keys that start with `ariadne.`. They are never sent to the server.",
        },
      ],
    },
    {
      heading: {
        es: "Cómo eliminarlas",
        en: "How to remove them",
      },
      paragraphs: [
        {
          es: "**Borrar mis datos**, en el panel de accesibilidad, elimina el almacenamiento local y la sesión del servidor. Las cookies también se pueden borrar desde la configuración del navegador; sin ellas la app vuelve a los valores por defecto.",
          en: "**Delete my data**, in the accessibility panel, removes local storage and the server session. Cookies can also be deleted from your browser settings; without them the app returns to its defaults.",
        },
        {
          es: "Si en el futuro añadimos cookies que no sean necesarias, actualizaremos esta página y pediremos tu consentimiento antes de usarlas.",
          en: "If we ever add cookies that are not necessary, we will update this page and ask for your consent before using them.",
        },
      ],
    },
  ],
};

const terms: LegalPage = {
  slug: "terms",
  href: "/terminos",
  title: { es: "Términos de uso", en: "Terms of use" },
  updated: LEGAL_UPDATED,
  intro: {
    es: "Al usar Ariadne aceptas estos términos. Son breves porque el servicio también lo es: un tutor gratuito de Python creado para un hackathon.",
    en: "By using Ariadne you accept these terms. They are short because the service is too: a free Python tutor built for a hackathon.",
  },
  sections: [
    {
      heading: { es: "Finalidad educativa", en: "Educational purpose" },
      paragraphs: [
        {
          es: "Ariadne sirve para aprender. Sus lecciones, ejercicios y diagnósticos no son asesoramiento profesional ni una certificación de conocimientos.",
          en: "Ariadne is for learning. Its lessons, exercises and diagnostics are not professional advice or a certification of knowledge.",
        },
      ],
    },
    {
      heading: {
        es: "Contenido generado con IA",
        en: "AI-generated content",
      },
      paragraphs: [
        {
          es: "Parte del contenido se adapta con modelos de lenguaje a partir de material curado. Puede contener errores: contrasta lo importante con la documentación oficial de Python.",
          en: "Part of the content is adapted by language models from curated material. It may contain mistakes: check anything important against the official Python documentation.",
        },
      ],
    },
    {
      heading: { es: "Código de ejemplo", en: "Example code" },
      paragraphs: [
        {
          es: "Los fragmentos de código son ilustrativos y se ofrecen tal cual, sin garantía. Revísalos antes de usarlos en un proyecto real y no los uses con fines ilícitos o para dañar sistemas de terceros.",
          en: "Code snippets are illustrative and provided as is, without warranty. Review them before using them in a real project and do not use them for unlawful purposes or to harm third-party systems.",
        },
      ],
    },
    {
      heading: { es: "Uso aceptable", en: "Acceptable use" },
      items: [
        {
          es: "No intentes saltarte los límites de uso, sobrecargar el servicio ni acceder a sesiones ajenas.",
          en: "Do not try to bypass usage limits, overload the service or access other people's sessions.",
        },
        {
          es: "No envíes datos personales, contenido ilegal ni instrucciones para manipular a los modelos.",
          en: "Do not submit personal data, unlawful content or instructions meant to manipulate the models.",
        },
      ],
    },
    {
      heading: {
        es: "Disponibilidad y responsabilidad",
        en: "Availability and liability",
      },
      paragraphs: [
        {
          es: "El servicio se ofrece «tal cual», sin garantía de disponibilidad continua. Puede cambiar o detenerse sin aviso. En la medida que permita la ley, el equipo no responde de daños derivados de su uso.",
          en: 'The service is provided "as is", with no guarantee of continuous availability. It may change or stop without notice. To the extent permitted by law, the team is not liable for damages arising from its use.',
        },
        {
          es: "Si cambiamos estos términos, actualizaremos la fecha de esta página.",
          en: "If we change these terms, we will update the date on this page.",
        },
      ],
    },
  ],
};

const accessibility: LegalPage = {
  slug: "accessibility",
  href: "/accesibilidad",
  title: {
    es: "Declaración de accesibilidad",
    en: "Accessibility statement",
  },
  updated: LEGAL_UPDATED,
  intro: {
    es: "Ariadne forma parte del track Accessible Education: queremos que cualquiera pueda aprender con ella, también con dislexia, baja visión o usando solo el teclado. Nuestro objetivo es cumplir el nivel AA de las WCAG 2.2.",
    en: "Ariadne is part of the Accessible Education track: we want anyone to learn with it, including people with dyslexia, low vision or who use only a keyboard. Our goal is to meet WCAG 2.2 level AA.",
  },
  sections: [
    {
      heading: { es: "Qué ofrece la app", en: "What the app offers" },
      items: [
        {
          es: "**Tema** oscuro, claro o el del sistema, con contraste AA comprobado en pruebas automáticas.",
          en: "**Theme**: dark, light or system, with AA contrast checked by automated tests.",
        },
        {
          es: "**Modo lectura**: fondo crema, tipografía Atkinson Hyperlegible y líneas más cortas.",
          en: "**Reading mode**: cream background, Atkinson Hyperlegible typeface and shorter lines.",
        },
        {
          es: "**Lenguaje sencillo**: textos de la interfaz más cortos y con menos tecnicismos.",
          en: "**Plain language**: shorter interface copy with fewer technical terms.",
        },
        {
          es: "**Lectura en voz alta** de lecciones y preguntas, con pausa y parada.",
          en: "**Read aloud** for lessons and questions, with pause and stop.",
        },
        {
          es: "Navegación completa con teclado, foco visible, áreas táctiles de al menos 44 px y respeto de `prefers-reduced-motion`.",
          en: "Full keyboard navigation, visible focus, touch targets of at least 44 px and support for `prefers-reduced-motion`.",
        },
      ],
    },
    {
      heading: { es: "Limitaciones conocidas", en: "Known limitations" },
      items: [
        {
          es: "El contenido de las lecciones solo está en español por ahora, aunque la interfaz cambie a inglés.",
          en: "Lesson content is only available in Spanish for now, even when the interface is in English.",
        },
        {
          es: "La lectura en voz alta depende de las voces que tenga instaladas tu navegador o sistema.",
          en: "Read aloud depends on the voices installed in your browser or system.",
        },
      ],
    },
    {
      heading: {
        es: "Cuéntanos qué falla",
        en: "Tell us what fails",
      },
      paragraphs: [
        {
          es: "Si encuentras una barrera, abre una incidencia en el repositorio del proyecto describiendo la página, el dispositivo y la tecnología de apoyo que usas. La revisaremos lo antes posible.",
          en: "If you find a barrier, open an issue in the project repository describing the page, the device and the assistive technology you use. We will review it as soon as possible.",
        },
      ],
    },
  ],
};

export const legalPages: Record<LegalSlug, LegalPage> = {
  privacy,
  cookies,
  terms,
  accessibility,
};

export const LEGAL_ORDER: readonly LegalSlug[] = [
  "privacy",
  "terms",
  "cookies",
  "accessibility",
];

export const LEGAL_CONTACT_URL = ISSUES_URL;
