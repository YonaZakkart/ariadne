# Tarea 10 — Capa de IA

**Estado**: Completada
**Versión**: 1.0.0
**Hito**: R02
**Responsable sugerido**: Yona
**Rama**: `hito-2/capa-ia`
**Depende de**: T03, T07
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

El proveedor con cadena de respaldo, los esquemas que validan todo lo que devuelve el modelo y los prompts de los tres roles que usan LLM.

## Alcance

- [x] `ai/provider.ts` con `generateObject` y `streamText` sobre Groq → Gemini.
- [x] `isRetryable`: 429, 5xx y timeout caen al siguiente; 400 reintenta una vez con el error en el prompt.
- [x] `ai/schemas.ts` con `UnitSchema`, `ExerciseSchema` y `CriticVerdictSchema`.
- [x] Validación de `misconception` contra `allowedMisconceptions`.
- [x] `ai/prompts/teacher.ts` — explicación + ejercicio A (determinista) + ejercicio B (abierto) + rúbrica.
- [x] `ai/prompts/critic.ts` — veredicto criterio por criterio.
- [x] `ai/prompts/profile.ts` — `goalTag` + resumen en una frase.
- [x] `ai/budget.ts` con contador por sesión y por día.
- [x] `scripts/smoke-ai.ts` ampliado: genera una unidad real y la imprime validada.

## Fuera de alcance

- Endpoints (T11).
- Caché de lecciones (T11).

## Criterios de aceptación

- [x] `pnpm smoke:ai --unit 10` genera una unidad válida con dos formatos distintos.
- [x] Una etiqueta de malentendido fuera de la lista se descarta y queda en `null`.
- [x] Con la clave de Groq inválida, la llamada pasa a Gemini sin lanzar excepción.
- [x] Los prompts no superan ~1.500 tokens de entrada.

## Verificación

```bash
pnpm smoke:ai --unit 10
pnpm test -- ai
```

## Notas / Riesgos

- El Teacher y el Examiner comparten llamada: si se separan, el presupuesto de cuota se duplica.
- Si el modelo devuelve el mismo formato en A y B, la regla de dominio nunca se cumple. Hay que validarlo y reintentar.
- Los prompts se versionan en el repositorio; un cambio de prompt es un commit propio.

## Referencias

- `arquitectura/05-capa-ia.md`
- `adr/v1.0(mvp)/06-ia-cuatro-roles-coordinador-determinista.md`
- `adr/v1.0(mvp)/09-arquitectura-degradacion-cadena.md`


---

## Cierre — 2026-12-13

**Rama**: `hito-2/capa-ia`

- Esquemas `Exercise`, `Unit`, `CriticVerdict` y `Profile`, con validación de
  etiquetas y derivación de `correct`/`score`.
- Prompts de Teacher, Critic y Profile con presupuesto de ~1.500 tokens.
- `generateStructured`, `streamLesson`, `isRetryable` y reintento con el error
  anterior.
- Presupuesto por sesión/día y contador diario.
- `pnpm smoke:ai --unit 10` genera una unidad válida (`mcq` +
  `open_explanation`, ~487 tokens, Gemini tras 3 intentos).
- Con `GROQ_API_KEY` inválida pasa a Gemini sin excepción.
- 24 archivos de test y 160 pruebas; `typecheck`, `lint` y `build` verdes.
