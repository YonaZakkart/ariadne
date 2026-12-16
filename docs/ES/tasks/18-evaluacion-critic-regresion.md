# Tarea 18 — Evaluación del Critic y regresión

**Estado**: En curso — evaluador preparado; revisión humana de casos pendiente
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

- [ ] `content/eval/critic-cases.json` con 20 casos y veredicto humano.
- [ ] Distribución: 8 correctos, 12 incorrectos, ≥6 con malentendido etiquetable, 2 que deben devolver `null`.
- [ ] `scripts/eval-critic.ts` ejecutando el Critic real y comparando con el veredicto humano.
- [ ] `content/eval/REPORT.md` generado con la tabla y el porcentaje.
- [ ] Acuerdo ≥ 85 %. Si no, ajustar rúbrica y prompt — **nunca el set de casos**.
- [ ] Regresión de 10 ejecuciones con perfiles distintos, documentada en `history/v1.0(mvp)/`.

## Fuera de alcance

- Evaluación del Teacher (no hay criterio objetivo razonable en el plazo).

## Criterios de aceptación

- [ ] `pnpm eval:critic` produce un reporte reproducible.
- [ ] El acuerdo global es ≥ 85 %.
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

Preparados 20 casos sintéticos propuestos (8 correctos, 12 incorrectos). Falta
validación humana de los veredictos: no se ejecutó evaluación oficial ni se
inventó un porcentaje. Revisar `src/shared/content/eval/REVIEW.md`.
`pnpm eval:critic` bloquea llamadas antes de aprobación, luego compara la
normalización de producción y requiere 17/20 coincidencias en ambos campos.
Fallos de proveedor cuentan como desacuerdo. La regresión integrada de diez
perfiles sigue pendiente de T17 frontend.

La etiqueta permitida m08 de B-6 habla de *args, no de copias superficiales;
se documentó esa inconsistencia existente sin ampliar la taxonomía.

Verificación: 258 tests, typecheck y build correctos; lint sin errores nuevos. El comando de evaluación se bloqueó correctamente antes de llamar modelos por falta de revisión humana.
