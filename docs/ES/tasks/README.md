# Tareas del MVP — 1.0.0

**Versión**: `1.0.0`
**Rango**: T01–T19
**Estado**: T01–T10 y T16 completadas

> Copia en español. La versión canónica y actualizada es [`../../tasks/`](../../tasks/).

> **Responsable sugerido** no es propiedad. Cualquiera del vertical puede tomar la tarea; el nombre indica quién tiene más contexto hoy. Ver `roadmap/v1.0(mvp)/00-guia-de-orden.md` §2.

## Índice

### Hito 0 — Base, conexiones y deploy (R00)

| N.º | Tarea | Responsable sugerido | Estado |
|---|---|---|---|
| T01 | `01-scaffold-repositorio.md` | Yona | Completada |
| T02 | `02-neon-esquema-drizzle.md` | Yona | Completada |
| T03 | `03-conexion-llm-smoke.md` | Yona | Completada |
| T04 | `04-deploy-vercel-health.md` | Yona / Evelin | Completada |
| T05 | `05-identidad-visual-tokens.md` | Carlos, Aristides o Evelin | Completada |

### Hito 1 — Contenido, dominio y API (R01)

| N.º | Tarea | Responsable sugerido | Estado |
|---|---|---|---|
| T06 | `06-contenido-curado.md` | Cualquiera del equipo | Completada (ver ADR 16) |
| T07 | `07-motor-dominio.md` | Yona | Completada |
| T08 | `08-api-contrato.md` | Yona | Completada |
| T09 | `09-componentes-base-shell.md` | Carlos, Aristides o Evelin | Completada |

### Hito 2 — Unidad, IA y flujo (R02)

| N.º | Tarea | Responsable sugerido | Estado |
|---|---|---|---|
| T10 | `10-capa-ia.md` | Yona | Completada |
| T11 | `11-unidad-evaluacion.md` | Yona | Completada |
| T12 | `12-pantallas-flujo.md` | Carlos, Aristides o Evelin | Pendiente |
| T13 | `13-pantalla-unidad.md` | Carlos, Aristides o Evelin | Pendiente |

### Hito 3 — Mapa, hilo y accesibilidad (R03)

| N.º | Tarea | Responsable sugerido | Estado |
|---|---|---|---|
| T14 | `14-mapa-hilo.md` | Carlos, Aristides o Evelin | Pendiente |
| T15 | `15-dashboard.md` | Carlos, Aristides o Evelin | Pendiente |
| T16 | `16-accesibilidad-i18n.md` | Carlos, Aristides o Evelin | Completada |

### Hito 4 — Endurecimiento y entrega (R04)

| N.º | Tarea | Responsable sugerido | Estado |
|---|---|---|---|
| T17 | `17-degradacion-limites.md` | Yona / Evelin | Pendiente |
| T18 | `18-evaluacion-critic-regresion.md` | Yona | Pendiente |
| T19 | `19-video-writeup-entrega.md` | Cualquiera del equipo | Pendiente |

## Orden de ejecución

```text
Hito 0   T01 ──► T02 ──► T04
               ├─► T03
               └─► T05

Hito 1   T06 ──► T07 ──► T08          (backend)
         T05 ──► T09                  (frontend, sin backend)

Hito 2   T07 + T08 ──► T10 ──► T11    (backend)
         T08 + T09 ──► T12 ──► T13    (frontend, contra mocks)
                        T13 requiere T11 para probarse real

Hito 3   T11 + T13 ──► T14 ──► T15    (frontend)
         T12…T15 ────► T16            (frontend)

Hito 4   T11 ──► T17 ──► T18          (backend)
         T17 + T18 ──► T19            (todo el equipo)
```

Regla: **el frontend nunca espera más de medio día**. Si T08 se atrasa, el frontend sigue con T09 o con T12 usando los fixtures.

Convenciones: `tasks/README.md`.
