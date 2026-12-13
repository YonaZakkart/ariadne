# Tarea 16 — Accesibilidad e internacionalización

**Estado**: Completada
**Versión**: 1.0.0
**Hito**: R03
**Responsable sugerido**: Carlos, Aristides o Evelin
**Rama**: `hito-3/accesibilidad`
**Depende de**: T12, T13, T14, T15
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

Que el segundo track sea real y demostrable: modo lectura, lenguaje sencillo, lectura en voz alta, cambio de idioma en caliente y navegación por teclado en todo el flujo.

## Alcance

- [ ] Modo lectura completo: tipografía, interletraje, interlineado, ancho, alineación, fondo crema.
- [ ] Lenguaje sencillo: cambia la instrucción del prompt y simplifica la UI.
- [ ] Lectura en voz alta con `speechSynthesis`: play, pausa, parada; se detiene al cambiar de página.
- [ ] `/settings`: idioma, modo lectura, lenguaje sencillo, voz y «borrar mis datos».
- [ ] Cambio ES/EN en caliente en todo el flujo, sin perder estado.
- [ ] Skip link, foco visible, toasts con `role="status"`.
- [ ] Verificación de contraste AA en todos los tokens.
- [ ] `prefers-reduced-motion` respetado en todo.

## Fuera de alcance

- Voz sintetizada propia.
- Traducción automática de contenido libre.

## Criterios de aceptación

- [ ] El modo lectura no rompe ningún layout en 360 px ni en escritorio.
- [ ] El cambio de idioma conserva la unidad en curso.
- [ ] El flujo completo se recorre solo con teclado.
- [ ] La lectura en voz alta funciona con voz `es-ES` y `en-US`.
- [ ] «Borrar mis datos» devuelve al inicio y limpia la sesión.
- [ ] Checklist de `arquitectura/07-accesibilidad-i18n.md` §10 completo.

## Verificación

- Recorrido completo con teclado.
- Prueba con cada modo de accesibilidad activado.
- Comprobación de contraste.

## Notas / Riesgos

- En Linux puede no haber voces instaladas (P-11). Si no hay voces decentes, la función se queda pero no se muestra en el video.
- El modo lectura no altera los bloques de código.

## Referencias

- `arquitectura/07-accesibilidad-i18n.md`
- `adr/v1.0(mvp)/03-producto-tracks-ai-accessible.md`
- `originals/ariadne-definicion-v2.md` §6
