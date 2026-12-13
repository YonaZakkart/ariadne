# Ariadne

Plataforma de aprendizaje de Python con diagnóstico adaptativo, mapa de
aprendizaje y lecciones de refuerzo. La interfaz implementa los diseños del
proyecto Stitch incluidos en [`design/stitch`](design/stitch).

## Stack

- Next.js 16 (App Router, Turbopack) + React 19
- Tailwind CSS 4 con los tokens del sistema de diseño en `src/app/globals.css`
- Tipografías con `next/font`: Inter (interfaz), Atkinson Hyperlegible (modo
  lectura) y JetBrains Mono (código)
- TypeScript, Biome, Vitest
- Drizzle ORM + Neon, Vercel AI SDK (Groq / Google) para las siguientes fases

## Pantallas incluidas

| Ruta | Diseño de referencia |
| --- | --- |
| `/` | Portada provisional con nombre, lema bilingüe y selector ES/EN |
| `/mapa` | Mapa de aprendizaje con módulos, lecciones completadas, repaso y bloqueadas |
| `/diagnostico` | Prueba diagnóstica con calibración de certeza |
| `/diagnostico/informe` | Informe con métricas, regla determinista del mentor y lecciones recomendadas |
| `/lecciones/[slug]` | Teoría de la lección con modo lectura y lectura en voz alta |
| `/lecciones/[slug]/quiz` | Quiz de comprobación con retroalimentación inmediata |
| `/progreso` | Resumen de avance por módulo |

La portada guarda el idioma en `localStorage` y en la cookie
`ariadne.locale`; el `lang` del documento se renderiza en el servidor y se
actualiza en caliente. Las respuestas del diagnóstico se guardan en
`sessionStorage` y alimentan el informe; si no hay respuestas guardadas se
muestra el informe de ejemplo de los diseños.

## Identidad visual

`src/app/globals.css` concentra la paleta, la escala de espaciado, radios,
sombras y tipografía. Incluye los cinco estados del mapa
(`locked`, `available`, `in-progress`, `review`, `mastered`) con pares de color
y contenedor, y la clase `.reading-mode` con sus variables (fondo crema,
tipografía Atkinson, medida y interlineado). `src/app/tokens.test.ts` comprueba
el contraste AA de los tokens y evita colores literales en componentes y rutas.
El favicon está en `src/app/icon.svg` y el manifest en `src/app/manifest.ts`.


## Progreso

El avance es real y empieza en `0 / 9`. Cada quiz finalizado marca su lección
como completada, desbloquea la siguiente y actualiza el mapa, `/progreso` y las
recomendaciones del informe. El estado se guarda en `localStorage` con la clave
`ariadne.progress.v1`, por lo que se conserva entre recargas y pestañas del mismo
navegador. El currículo incluye las nueve lecciones de los tres módulos:

- `01.1` Tipos primitivos y modelo de objetos
- `01.2` Mutabilidad y referencias en memoria
- `01.3` Estructuras nativas, tuplas y contratos hashables
- `02.1` Comprensiones y evaluación perezosa
- `02.2` Ámbitos LEGB y cierres léxicos
- `02.3` Decoradores y protocolo de contexto
- `03.1` Descriptores, `__slots__` y metaclases
- `03.2` Concurrencia con asyncio y el GIL
- `03.3` Tipado estático con Protocol y TypeVar

## Desarrollo

```bash
corepack pnpm install
corepack pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Calidad

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

## Variables de entorno

Copia `.env.example` a `.env.local` y completa las credenciales de la base de
datos y de los proveedores de IA. La interfaz actual no necesita esas variables
para renderizar.

## Contenido

- `src/content/diagnostic.ts`: banco de preguntas del diagnóstico.
- `src/content/curriculum.ts`: módulos, lecciones y estados del mapa.
- `src/content/lessons.ts`: teoría y quizzes de las nueve lecciones.
- `src/domain/diagnostic.ts`: cálculo de métricas, nivel y recomendaciones.
- `src/lib/progress-storage.ts`: persistencia del progreso en `localStorage`.
