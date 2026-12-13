# Tarea 04 — Deploy vacío en Vercel con `/api/health`

**Estado**: Completada
**Versión**: 1.0.0
**Hito**: R00
**Responsable sugerido**: Yona / Evelin
**Rama**: `hito-0/deploy`
**Depende de**: T01, T02, T03
**Fecha inicio**: 2026-12-10
**Fecha fin**: 2026-12-10

## Objetivo

Una URL pública que responde y reporta el estado de la base, de los dos proveedores de IA y de la versión desplegada. Es el criterio de «terminado» de todos los hitos siguientes.

## Alcance

- [x] Proyecto Vercel conectado al repositorio: https://ariadne-studio.vercel.app/
- [x] Variables de entorno configuradas en Vercel.
- [x] `GET /api/health` con comprobación real de `db`, `groq` y `gemini`.
- [x] `version` leída de `package.json` vía `src/lib/version.ts`.
- [x] Latencia por servicio y total.
- [x] `?probe=0` para saltar las llamadas al modelo.
- [x] Deploy de producción verde y verificado desde fuera.

## Fuera de alcance

- Dominio propio (P-08, opcional).
- Cualquier pantalla de producto.

## Criterios de aceptación

- [x] La URL de producción muestra la página provisional (HTTP 200, título «Ariadne»).
- [x] El CSS de Tailwind se sirve (5,5 KB con las clases de la página).
- [x] `/api/health` devuelve `{ db, groq, gemini, version }` en `ok`.
- [x] El build de Vercel no tarda más de 2 minutos.
- [x] `pnpm build` marca `/api/health` como `ƒ (Dynamic)`, no prerenderizado.

## Verificación

```text
Deployment (antes de esta tarea):
  GET /                    → HTTP 200, 0.74 s, <title>Ariadne</title>
  CSS                      → HTTP 200, 5530 bytes, contiene min-h-dvh / tracking-tight
  GET /api/health          → {"db":"ok","latencyMs":710} HTTP 200
  GET /api/health (2.ª)    → {"db":"ok","latencyMs":11}

Local (con esta tarea):
  GET /api/health          → db ok · groq ok · gemini ok · version 0.1.0 · 1906 ms
  GET /api/health?probe=0  → groq/gemini skipped · 138 ms

pnpm lint / typecheck / test (13) / build → todos verdes
```

## Notas / Riesgos

- **200 si la base responde, 503 si no.** Un LLM caído no hace que la app esté «no disponible»: la cadena de proveedores y la caché la mantienen sirviendo.
- **Clave ausente → `unconfigured`**, distinto de `error`. Ayuda a diagnosticar un entorno nuevo.
- **Texto vacío cuenta como `error`.** Un modelo de razonamiento con poco presupuesto devuelve `""` sin excepción; tratarlo como sano ocultaría justo el fallo del gotcha 992.
- Coste: ~20 tokens por proveedor en cada llamada completa. No la llama ningún usuario, solo quien verifica el despliegue. Para monitorización automática, `?probe=0`.

## Referencias

- `arquitectura/09-despliegue.md` §4
- `arquitectura/08-degradacion-limites.md`
- `gotchas/v1.0(mvp)/992-trampa-modelos-razonamiento-presupuesto.md`
