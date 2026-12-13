# Ariadne

Plataforma de aprendizaje de Python con diagnóstico adaptativo, mapa de
aprendizaje y lecciones de refuerzo. La interfaz implementa los diseños del
proyecto Stitch incluidos en [`design/stitch`](design/stitch).

## Stack

- Next.js 16 (App Router, Turbopack) + React 19
- Tailwind CSS 4 con los tokens del sistema de diseño en `src/app/globals.css`
- TypeScript, Biome, Vitest
- Drizzle ORM + Neon, Vercel AI SDK (Groq / Google) para las siguientes fases

## Pantallas incluidas

| Ruta | Diseño de referencia |
| --- | --- |
| `/mapa` | Mapa de aprendizaje con módulos, lecciones completadas, repaso y bloqueadas |
| `/diagnostico` | Prueba diagnóstica de 10 preguntas con calibración de certeza |
| `/diagnostico/informe` | Informe con métricas, regla determinista del mentor y lecciones recomendadas |
| `/lecciones/[slug]` | Teoría de la lección con modo lectura y lectura en voz alta |
| `/lecciones/[slug]/quiz` | Quiz de comprobación con retroalimentación inmediata |
| `/progreso` | Resumen de avance por módulo |

La raíz `/` redirige a `/mapa`. Las respuestas del diagnóstico se guardan en
`sessionStorage` y alimentan el informe; si no hay respuestas guardadas se
muestra el informe de ejemplo de los diseños.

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
- `src/content/lessons.ts`: teoría y quizzes de las lecciones de refuerzo.
- `src/domain/diagnostic.ts`: cálculo de métricas, nivel y recomendaciones.
