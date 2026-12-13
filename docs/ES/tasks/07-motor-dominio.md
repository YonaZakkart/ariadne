# Tarea 07 — Motor de dominio

**Estado**: Pendiente
**Versión**: 1.0.0
**Hito**: R01
**Responsable sugerido**: Yona
**Rama**: `hito-1/dominio`
**Depende de**: T06
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

Las reglas puras del producto: dominio, derivación de ruta, decisión del Mentor, trazado del hilo, calificación determinista y diagnóstico adaptativo. Sin IO, con tests.

## Alcance

- [ ] `domain/types.ts` con todos los tipos compartidos (`MasteryStatus`, `ExerciseFormat`, `PathItem`, `AttemptResult`, `MapData`…).
- [ ] `domain/mastery.ts` — `applyAttempt` con las cinco condiciones de la regla.
- [ ] `domain/path.ts` — derivación, cierre de prerrequisitos, orden topológico, salto de dominados.
- [ ] `domain/mentor.ts` — decisión de siguiente paso y `threadTo`.
- [ ] `domain/grade.ts` — `mcq` y `predict_output` con normalización.
- [ ] `domain/diagnostic.ts` — regla adaptativa y estimación de nivel.
- [ ] Plantillas de mensaje del Mentor en `i18n/es.json` y `en.json` (namespace `mentor`).
- [ ] Tests: los 11 de `mastery`, los 5 de `path`, los 6 de `mentor`, los 3 de `thread`, los 3 de `grade`.

## Fuera de alcance

- Llamadas al modelo (T10).
- Persistencia (T08).

## Criterios de aceptación

- [ ] `pnpm test -- domain` pasa con todos los casos descritos.
- [ ] `domain/` no importa `ai/`, `db/`, `content/` ni `app/`.
- [ ] Las funciones no mutan sus argumentos.
- [ ] Las frases del Mentor existen en `es` y `en`.

## Verificación

```bash
pnpm test -- domain
pnpm typecheck
```

## Notas / Riesgos

- El trazado del hilo es la pieza que más se ve en la demo: si elige el prerrequisito equivocado, la demo pierde el sentido. Los 6 casos de prueba de `mentor.test.ts` son el mínimo.
- `threadTo` usa BFS sobre aristas invertidas; si hay empate, gana el camino con IDs menores (determinista).

## Referencias

- `arquitectura/03-dominio-mastery.md`
- `arquitectura/04-hilo-prerrequisitos.md`
- `arquitectura/10-estrategia-pruebas.md` §3
- `adr/v1.0(mvp)/11-dominio-regla-mastered.md`
