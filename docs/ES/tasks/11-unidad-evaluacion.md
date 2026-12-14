# Tarea 11 — Unidad, evaluación y caché

**Estado**: Completada
**Versión**: 1.0.0
**Hito**: R02
**Responsable sugerido**: Yona
**Rama**: `hito-2/unidad-evaluacion`
**Depende de**: T08, T10
**Fecha inicio**: 2026-12-14
**Fecha fin**: 2026-12-14

## Objetivo

Que una unidad completa funcione por API: lección en streaming, dos ejercicios, declaración de confianza, calificación, actualización de dominio y decisión del Mentor.

## Alcance

- [x] `POST /api/unit/[conceptId]/lesson` — streaming `text/plain`, primera palabra < 2 s.
- [x] `POST /api/unit/[conceptId]/exercises` — `generateObject`, en paralelo con la lección.
- [x] `POST /api/attempt` — calificación determinista o Critic, `applyAttempt`, `mentor`, persistencia.
- [x] Escritura atómica de `attempts` + `mastery` + `path_items`.
- [x] Caché: `content/lessons-cache.json` con las 12 entradas de la ruta de demo, revisadas a mano.
- [x] Respaldo: si el proveedor devuelve `null`, servir caché; si no hay caché, texto estático.
- [x] Respuesta de `/api/attempt` con `next.action`, `next.conceptId`, `next.thread` y `next.message`.

## Fuera de alcance

- Pantalla de unidad (T13).
- Mapa (T14).

## Criterios de aceptación

- [x] La lección streamea y se ve progresivamente en `curl -N`.
- [x] Dos aciertos de formato distinto con confianza alta dejan el concepto en `mastered`.
- [x] Un fallo con etiqueta devuelve `next.action = "thread"` y un `thread` con el camino correcto.
- [x] Con ambas claves inválidas, la lección se sirve de caché y el endpoint responde `200`.
- [x] El tiempo de `/api/attempt` con ejercicio determinista es < 300 ms.

## Verificación

```bash
curl -N -X POST localhost:3000/api/unit/10/lesson -d '{"locale":"es"}'
curl -X POST localhost:3000/api/unit/10/exercises -d '{"locale":"es"}'
curl -X POST localhost:3000/api/attempt -d '{...}'
```

## Notas / Riesgos

- La escritura atómica con el driver HTTP de Neon: usar una transacción del driver o una sola sentencia.
- La caché se genera con el propio Teacher y se corrige a mano; una entrada de caché con un error conceptual es peor que no tener caché.

## Referencias

- `arquitectura/05-capa-ia.md` §5–§7
- `arquitectura/08-degradacion-limites.md`
- `arquitectura/03-dominio-mastery.md`

## Resultado

Verificado el 2026-12-14 con `next start` contra Neon y los proveedores reales:
la lección streamea (primer byte 0,43–1,39 s), dos formatos con confianza alta
dejan el concepto en `mastered`, una etiqueta `m05` del Critic devuelve
`thread` hacia el concepto 3, con ambas claves inválidas la lección sale de caché
con `200` y el intento determinista responde en 0,25–0,31 s. Decisiones en
`docs/adr/18-unit-attempt-contract.md`.
