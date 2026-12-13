# Tarea 01 — Scaffold del repositorio y tooling

**Estado**: Completada
**Versión**: 1.0.0
**Hito**: R00
**Responsable sugerido**: Yona
**Rama**: `hito-0/scaffold`
**Depende de**: —
**Fecha inicio**: 2026-12-10
**Fecha fin**: 2026-12-10

## Objetivo

Un repositorio Next.js 16 con TypeScript estricto que compila, pasa lint, tipos y tests, con la estructura de carpetas acordada y las dependencias del stack instaladas.

## Alcance

- [x] Repositorio público en GitHub, licencia MIT pendiente (P-09 resuelto, archivo aún no creado), `.gitignore` con `.priv/`, `.env*`, `node_modules`, `.next`.
- [x] Next.js 16.5.1 (App Router, Turbopack) vía `create-next-app`.
- [x] TypeScript estricto: `strict`, `noUncheckedIndexedAccess`, alias `@/*`, `target: ES2022`.
- [x] Tailwind CSS 4.3.3 con `@tailwindcss/turbopack` y shadcn/ui inicializado (`components.json`).
- [x] Biome 2.4.2 con lint, formato e imports; sin ESLint ni Prettier.
- [x] Vitest 5 + Testing Library + jsdom + `tests/setup.ts`.
- [x] lefthook 2.3.2: `pre-commit` lint, `pre-push` typecheck + test.
- [x] Dependencias del stack: `zod`, `ai`, `@ai-sdk/groq`, `@ai-sdk/google`, `drizzle-orm`, `@neondatabase/serverless`, `drizzle-kit`, `next-intl`, `zustand`, `@xyflow/react`, `dagre`, `react-hook-form`, `sonner`, `lucide-react`, `motion`, `clsx`, `tailwind-merge`, `class-variance-authority`.
- [x] Estructura de carpetas de `arquitectura/01-estructura-proyecto.md`.
- [x] Scripts de `convenciones.md` §5 en `package.json`.
- [x] `.env.example` completo y no ignorado por git.

## Fuera de alcance

- Esquema de base de datos (T02).
- Componentes visuales (T05, T09).
- Contenido curado (T06).

## Criterios de aceptación

- [x] `pnpm dev` levanta la app (verificado: HTTP 200 en `localhost:3000`).
- [x] `pnpm build`, `pnpm lint`, `pnpm typecheck` y `pnpm test` pasan.
- [x] La estructura coincide con `arquitectura/01-estructura-proyecto.md`.
- [x] `.priv/` no aparece en `git status`.
- [x] No hay `any` en el código inicial.

## Verificación

```text
pnpm lint       → Checked 12 files. No fixes applied.
pnpm typecheck  → sin errores
pnpm test       → 1 archivo, 3 tests pasan
pnpm build      → ✓ Compiled. Rutas: / (estática), /_not-found
pnpm dev        → HTTP 200, HTML contiene "Ariadne"
```

CSS de Tailwind verificado: `.next/static/chunks/*.css` contiene las clases usadas en la página.

## Notas / Riesgos

- **`cacheComponents` desactivado** en `next.config.ts`. El scaffold de Next 16 lo activa por defecto, pero la app lee la cookie de sesión en todas las rutas; con Cache Components habría que envolver cada página en `Suspense`. Ver gotcha `991`.
- `pnpm` 12 bloquea scripts de instalación por defecto. `pnpm-workspace.yaml` declara `allowBuilds` para `@parcel/watcher`, `@swc/core`, `esbuild` y `lefthook`.
- Los scripts `db:*`, `smoke:ai` y `eval:critic` están declarados pero sus archivos llegan en T02, T03 y T18. No es deuda oculta: son las tareas inmediatas del mismo hito.
- Licencia MIT pendiente de crear el archivo `LICENSE`.

## Referencias

- `convenciones.md` §5–§7
- `arquitectura/01-estructura-proyecto.md`
- `adr/v1.0(mvp)/04-arquitectura-monolito-nextjs-neon.md`
- `gotchas/v1.0(mvp)/991-trampa-cache-components-por-defecto.md`
