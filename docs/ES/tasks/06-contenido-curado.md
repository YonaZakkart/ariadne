# Tarea 06 — Contenido curado

**Estado**: Completada (con desviación documentada en ADR 16)
**Versión**: 1.0.0
**Hito**: R01
**Responsable sugerido**: Cualquiera del equipo
**Rama**: `hito-1/contenido-curado`
**Depende de**: T01
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

El activo más importante del repositorio: grafo de 18 conceptos, banco de 12 ítems de diagnóstico y taxonomía de 12 malentendidos, todo revisado y bilingüe.

## Alcance

- [ ] `src/content/concepts.json` con los 18 conceptos de `arquitectura/06-contenido-curado.md` §2.
- [ ] `baseExplanation` en ES y EN para cada concepto, a partir de documentación oficial de Python.
- [ ] `references` con enlaces **verificados a mano** a docs.python.org.
- [ ] `src/content/diagnostic.json` con 12 ítems (4 por dificultad), cada uno con su `misconceptionOnFail`.
- [ ] `src/content/misconceptions.json` con las 12 etiquetas y `prerequisiteConcepts`.
- [ ] `src/content/lessons-cache.json` vacío pero con el tipo definido.
- [ ] `content.test.ts`: DAG sin ciclos, prerrequisitos existentes, IDs contiguos, bilingüismo, `goalTags` no vacíos.
- [ ] Revisión cruzada: cada concepto lo revisa quien no lo escribió.

## Fuera de alcance

- Generar las 12 lecciones en caché (T11).
- Set de evaluación del Critic (T18).

## Criterios de aceptación

- [ ] `pnpm test` valida los cuatro archivos sin errores.
- [ ] Los 18 conceptos están completos en ambos idiomas.
- [ ] Cada ítem de diagnóstico tiene una única respuesta correcta inequívoca.
- [ ] Cada malentendido apunta a conceptos que existen en el grafo.
- [ ] Ningún enlace de `references` devuelve 404.

## Verificación

```bash
pnpm test -- content
```

## Notas / Riesgos

- **Regla de descarte**: si un ejercicio admite dos respuestas correctas, se descarta. Un banco ambiguo arruina la medición de dominio.
- Si el tiempo aprieta, se recorta a 6 conceptos para la demo (1, 2, 3, 7, 8, 10, 12) y se documenta como deuda.
- Adaption Labs puede ayudar a generar variantes de ítems; la revisión humana es obligatoria.

## Referencias

- `arquitectura/06-contenido-curado.md`
- `adr/v1.0(mvp)/07-contenido-python-curado.md`
- `adr/v1.0(mvp)/12-dominio-taxonomia-malentendidos.md`
