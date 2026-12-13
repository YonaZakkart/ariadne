# Tarea 12 — Pantallas de meta, diagnóstico y ruta

**Estado**: Pendiente
**Versión**: 1.0.0
**Hito**: R02
**Responsable sugerido**: Carlos, Aristides o Evelin
**Rama**: `hito-2/pantallas-flujo`
**Depende de**: T08, T09
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

El primer tercio del recorrido, navegable y con estados de carga, error y vacío. Se construye contra los mocks y se prueba contra el backend real al cerrar.

## Alcance

- [ ] `/` — entrada de meta con ejemplos sugeridos, selector de idioma y CTA.
- [ ] `/diagnostic` — un ítem a la vez, barra de progreso, sin revelar aciertos hasta el final.
- [ ] `/path` — lista de módulos, aceptar, saltar, justificación del Mentor.
- [ ] `src/lib/api.ts` con `NEXT_PUBLIC_USE_MOCKS=1` durante el desarrollo.
- [ ] Estados: cargando, error recuperable, vacío.
- [ ] Persistencia del progreso en `localStorage` como respaldo.
- [ ] Todo el texto por `t()`, en ES y EN.

## Fuera de alcance

- Pantalla de unidad (T13).
- Mapa (T14).
- Reordenar módulos (P2).

## Criterios de aceptación

- [ ] El recorrido meta → diagnóstico → ruta funciona con mocks y con backend real.
- [ ] Recargar en `/diagnostic` conserva el progreso.
- [ ] Sin conexión, la pantalla muestra el estado de error recuperable y no rompe.
- [ ] Navegable solo con teclado.
- [ ] Los tres estados se ven correctos en 360 px.

## Verificación

- Recorrido completo en local con `NEXT_PUBLIC_USE_MOCKS=1`.
- Recorrido completo con mocks apagados.
- Navegación con teclado.

## Notas / Riesgos

- El diagnóstico no debe mostrar si acertó hasta el final; si se muestra, el estudiante puede corregir y la estimación pierde valor.
- Un fixture inventado es un bug futuro: se copia del contrato o de la respuesta real.

## Referencias

- `roadmap/v1.0(mvp)/00-guia-de-orden.md` §6–§7
- `arquitectura/04-hilo-prerrequisitos.md` §2
- `arquitectura/07-accesibilidad-i18n.md`
