# Tarea 14 — Mapa de prerrequisitos y hilo

**Estado**: Pendiente
**Versión**: 1.0.0
**Hito**: R03
**Responsable sugerido**: Carlos, Aristides o Evelin
**Rama**: `hito-3/mapa-hilo`
**Depende de**: T11, T13
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

La pieza que se graba: el grafo que cambia de color y el hilo que traza el error hasta el prerrequisito.

## Alcance

- [ ] `MasteryMap` con `@xyflow/react` y layout jerárquico con Dagre.
- [ ] Vista principal: ruta activa + prerrequisitos directos.
- [ ] Vista secundaria `/map`: grafo completo, solo lectura.
- [ ] Color por estado con tokens de T05.
- [ ] Icono o patrón por estado, para no depender del color.
- [ ] `ThreadEdge` con trazo resaltado; animación solo si `prefers-reduced-motion` no está activo.
- [ ] Nodos como `button` con `aria-label` que incluye nombre y estado.
- [ ] Navegación con flechas entre nodos.
- [ ] Región `aria-live` que anuncia el hilo trazado.
- [ ] Import dinámico para no cargar React Flow fuera de `/map`.

## Fuera de alcance

- Edición del grafo.
- Animaciones complejas de entrada.

## Criterios de aceptación

- [ ] Al fallar con etiqueta, el hilo aparece y se anuncia.
- [ ] Al dominar un concepto, el nodo cambia de color sin recargar.
- [ ] El mapa es navegable con teclado.
- [ ] Sin `prefers-reduced-motion`, hay animación; con él, no.
- [ ] Los cinco estados se distinguen sin ver el color.
- [ ] El mapa no rompe el layout en 360 px (se hace scroll o se simplifica).

## Verificación

- Recorrido con fallo provocado en `for-range`.
- Navegación con teclado y lector de pantalla básico.
- Prueba con `prefers-reduced-motion: reduce`.

## Notas / Riesgos

- Con 18 nodos el grafo completo es ruido: la vista principal muestra solo lo relevante.
- El hilo llega resuelto del servidor (`MapData.thread`); el cliente no lo calcula.

## Referencias

- `arquitectura/04-hilo-prerrequisitos.md`
- `adr/v1.0(mvp)/13-ui-mapa-prerrequisitos.md`
- `arquitectura/07-accesibilidad-i18n.md` §6–§7
