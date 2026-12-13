# Tarea 10 — Capa de IA

**Estado**: Pendiente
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

- [ ] `ai/provider.ts` con `generateObject` y `streamText` sobre Groq → Gemini.
- [ ] `isRetryable`: 429, 5xx y timeout caen al siguiente; 400 reintenta una vez con el error en el prompt.
- [ ] `ai/schemas.ts` con `UnitSchema`, `ExerciseSchema` y `CriticVerdictSchema`.
- [ ] Validación de `misconception` contra `allowedMisconceptions`.
- [ ] `ai/prompts/teacher.ts` — explicación + ejercicio A (determinista) + ejercicio B (abierto) + rúbrica.
- [ ] `ai/prompts/critic.ts` — veredicto criterio por criterio.
- [ ] `ai/prompts/profile.ts` — `goalTag` + resumen en una frase.
- [ ] `ai/budget.ts` con contador por sesión y por día.
- [ ] `scripts/smoke-ai.ts` ampliado: genera una unidad real y la imprime validada.

## Fuera de alcance

- Endpoints (T11).
- Caché de lecciones (T11).

## Criterios de aceptación

- [ ] `pnpm smoke:ai --unit 10` genera una unidad válida con dos formatos distintos.
- [ ] Una etiqueta de malentendido fuera de la lista se descarta y queda en `null`.
- [ ] Con la clave de Groq inválida, la llamada pasa a Gemini sin lanzar excepción.
- [ ] Los prompts no superan ~1.500 tokens de entrada.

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
