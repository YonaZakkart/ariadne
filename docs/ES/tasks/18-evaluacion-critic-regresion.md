# Tarea 18 — Evaluación del Critic y regresión

**Estado**: En curso — evaluación real completada; regresión integrada pendiente
**Versión**: 1.0.0
**Hito**: R04
**Responsable sugerido**: Yona
**Rama**: `hito-4/evaluacion-critic`
**Depende de**: T11, T17
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

Tener evidencia numérica de que el Critic califica bien, y de que el flujo completo aguanta diez ejecuciones seguidas.

## Alcance

- [x] `src/shared/content/eval/critic-cases.json` con 20 casos y veredicto humano.
- [x] Distribución: 8 correctos, 12 incorrectos, ≥6 con malentendido etiquetable, 2 que deben devolver `null`.
- [x] `scripts/eval-critic.ts` ejecutando el Critic real y comparando con el veredicto humano.
- [x] `src/shared/content/eval/REPORT.md` generado con la tabla y el porcentaje.
- [x] Acuerdo ≥ 85 %. Si no, ajustar rúbrica y prompt — **nunca el set de casos**.
- [ ] Regresión de 10 ejecuciones con perfiles distintos, documentada en `history/v1.0(mvp)/`.

## Fuera de alcance

- Evaluación del Teacher (no hay criterio objetivo razonable en el plazo).

## Criterios de aceptación

- [x] `pnpm eval:critic` produce un reporte reproducible.
- [x] El acuerdo global es ≥ 85 %.
- [ ] Las 10 ejecuciones de regresión pasan sin errores y con rutas coherentes.
- [ ] El reporte está commiteado y enlazado desde el write-up.

## Verificación

```bash
pnpm eval:critic
```

## Notas / Riesgos

- Ajustar los casos para que pasen es hacer trampa y se nota en el write-up.
- Si el acuerdo se queda en 80 %, es aceptable documentarlo con honestidad: un jurado valora más la medición que el número.

## Referencias

- `arquitectura/05-capa-ia.md` §8
- `arquitectura/10-estrategia-pruebas.md` §5–§6
- `originals/ariadne-mvp.md` §6

## Avance del evaluador

Preparados y aprobados 20 casos sintéticos (8 correctos, 12 incorrectos).
La aprobación humana está registrada y la medición real alcanzó 20/20 (100%).
Revisar `src/shared/content/eval/REVIEW.md` y `REPORT.md`. El evaluador conserva
el bloqueo para referencias no aprobadas; en esta corrida ya estaba aprobada.
La regresión integrada de diez perfiles sigue pendiente de T17 frontend.

La etiqueta permitida m08 de B-6 habla de *args, no de copias superficiales;
se documentó esa inconsistencia existente sin ampliar la taxonomía.

Verificación: 258 tests, typecheck y build correctos; lint sin errores nuevos. El comando de evaluación se bloqueó correctamente antes de llamar modelos por falta de revisión humana.

## Aprobación y medición real

YonaZakkart aprobó los 20 veredictos en la conversación el 2026-12-16. Se
registró la aprobación y se congelaron las respuestas y valores esperados.
La ejecución real obtuvo 20/20 (100%) en correct, misconception y coincidencia
conjunta; ningún caso sin respuesta. Groq atendió 13 y Gemini 7 por respaldo.
El primer intento en sandbox falló por conectividad; la ejecución con permiso
de red produjo el reporte. No se cambiaron casos para mejorar el resultado.

Reporte: `src/shared/content/eval/REPORT.md`. Faltan diez ejecuciones integradas
y enlace desde el write-up T19. La reducción de dificultad de las evaluaciones
del estudiante es trabajo de contenido aparte; no altera esta referencia del
Critic para mejorar su score.
