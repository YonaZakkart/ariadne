# Tarea 02 — Proyecto Neon, esquema Drizzle y migración

**Estado**: Completada
**Versión**: 1.0.0
**Hito**: R00
**Responsable sugerido**: Yona
**Rama**: `hito-0/neon-esquema`
**Depende de**: T01
**Fecha inicio**: 2026-12-10
**Fecha fin**: 2026-12-10

## Objetivo

Una base de datos Neon creada, con las cuatro tablas aplicadas y una consulta de prueba que funciona desde el runtime de Next.js.

## Alcance

- [x] Proyecto Neon en `us-east-1` (AWS N. Virginia), `DATABASE_URL` en `.env.local`.
- [x] `drizzle.config.ts` configurado. Carga `.env.local` con `process.loadEnvFile` (nativo de Node 22), sin `dotenv`.
- [x] `src/db/schema.ts` con `sessions`, `path_items`, `mastery` y `attempts` según `arquitectura/02-modelo-datos.md`.
- [x] Índices: `(session_id, position)` en `path_items`, `(session_id, created_at desc)` en `attempts`.
- [x] Claves foráneas con `on delete cascade`.
- [x] `pnpm db:generate` y `pnpm db:migrate` aplicados.
- [x] `src/db/client.ts` con `@neondatabase/serverless`, cliente perezoso.
- [x] `/api/health` comprobando la conexión con un `select 1`.

## Fuera de alcance

- Repositorios y consultas de negocio (T08).
- Seed de contenido (el contenido es estático, no va en la base).

## Criterios de aceptación

- [x] Las cuatro tablas existen en Neon.
- [x] `/api/health` devuelve `db: "ok"` en local.
- [x] Borrar una fila de `sessions` elimina en cascada sus `path_items`, `mastery` y `attempts`.
- [x] Ninguna credencial está en el repositorio.

## Verificación

```text
pnpm db:generate → 4 tablas, 2 índices, 3 FK → drizzle/0000_*.sql
pnpm db:migrate  → migrations applied successfully
tablas           → attempts, mastery, path_items, sessions
cascade          → 1/1/1 antes de borrar la sesión → 0/0/0 después
GET /api/health  → {"db":"ok","latencyMs":1568} HTTP 200 (primera, cómputo dormido)
                 → {"db":"ok","latencyMs":128}  (tercera, caliente)
pnpm build       → /api/health marcado ƒ (Dynamic), no prerenderizado
```

## Notas / Riesgos

- **Latencia real medida**: 1568 ms en frío (cómputo suspendido tras 5 min), 437 ms la segunda y 128 ms en caliente. Ese ~1,5 s solo aparece tras inactividad; no se compensa con keep-alive porque Neon despierta solo.
- `drizzle-kit` advierte que el driver serverless «solo conecta a instancias remotas por websocket». La migración se aplicó igual; la advertencia es del CLI, no del runtime.
- `DATABASE_URL` incluye `channel_binding=require` y funciona con el driver HTTP. No se tocó.
- Las columnas de estado son `text`, no enums de Postgres: un enum obligaría a una migración por cada valor nuevo.
- `src/db/client.ts` crea el cliente de forma perezosa para que importar el módulo no lance en tiempo de build si falta la variable.

## Referencias

- `arquitectura/02-modelo-datos.md`
- `arquitectura/09-despliegue.md` §5
- `adr/v1.0(mvp)/08-datos-sesion-anonima.md`
