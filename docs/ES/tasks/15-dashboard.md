# Tarea 15 — Dashboard y siguiente paso

**Estado**: Pendiente
**Versión**: 1.0.0
**Hito**: R03
**Responsable sugerido**: Carlos, Aristides o Evelin
**Rama**: `hito-3/dashboard`
**Depende de**: T14
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

Una vista que responda en un vistazo: qué domino, qué estoy practicando y cuál es el siguiente paso, con la razón.

## Alcance

- [ ] Resumen: conceptos dominados, en práctica y pendientes.
- [ ] Tarjeta de siguiente paso con el mensaje del Mentor y enlace a la unidad.
- [ ] Lista compacta de la ruta con estado por concepto.
- [ ] Estado vacío para una sesión sin diagnóstico, con CTA a empezar.
- [ ] Acceso al mapa completo.
- [ ] Todo por `t()`, en ES y EN.

## Fuera de alcance

- Gráficos y analítica (fuera de alcance declarado).
- Métricas históricas.

## Criterios de aceptación

- [ ] El siguiente paso coincide con lo que devuelve `/api/attempt` en el último intento.
- [ ] El estado vacío no parece un error.
- [ ] Se ve correcto en 360 px y escritorio.
- [ ] Navegable con teclado.

## Verificación

- Sesión nueva → estado vacío.
- Sesión con dos unidades completadas → resumen correcto.

## Notas / Riesgos

- No añadir métricas que no se puedan explicar en el video. Menos es más.

## Referencias

- `originals/ariadne-mvp.md` §5
- `arquitectura/04-hilo-prerrequisitos.md` §3
