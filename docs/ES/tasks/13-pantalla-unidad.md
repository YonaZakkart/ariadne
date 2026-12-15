# Tarea 13 — Pantalla de unidad

**Estado**: En curso
**Versión**: 1.0.0
**Hito**: R02
**Responsable sugerido**: Carlos, Aristides o Evelin
**Rama**: `hito-2/pantalla-unidad`
**Depende de**: T11, T12
**Fecha inicio**: 2026-12-15
**Fecha fin**: —

## Objetivo

La pantalla donde ocurre el aprendizaje: lección en streaming, dos ejercicios de formato distinto, declaración de confianza y retroalimentación con la etiqueta de malentendido.

## Alcance

- [ ] Render de la lección en streaming con cursor, sin saltos de layout.
- [ ] `ExerciseCard` para los cuatro formatos: `mcq`, `predict_output`, `open_explanation`, `code_write`.
- [ ] Selector de confianza **antes** de enviar; el botón de enviar está deshabilitado hasta elegir.
- [ ] Bloque de retroalimentación: correcto/incorrecto, criterio por criterio, etiqueta de malentendido y mensaje del Mentor.
- [ ] Botón de lectura en voz alta de la lección (visual en este hito; funcional en T16).
- [ ] Estado de "generando ejercicio" con esqueleto, para cuando tarde.
- [ ] Al terminar la unidad, acción de continuar o volver al prerrequisito.

## Fuera de alcance

- Mapa del hilo (T14).
- Modo lectura completo (T16).

## Criterios de aceptación

- [ ] La lección se ve progresivamente, sin que el texto salte al llegar.
- [ ] El resultado no se revela antes de la declaración de confianza.
- [ ] Los cuatro formatos se renderizan correctamente.
- [ ] Una respuesta incorrecta muestra la etiqueta y el mensaje del Mentor.
- [ ] Navegable solo con teclado.

## Verificación

- Unidad completa con los cuatro formatos.
- Prueba con respuesta correcta e incorrecta.
- Navegación con teclado.

## Notas / Riesgos

- El streaming en Next.js con `text/plain` requiere leer con `ReadableStream` y añadir al estado; no usar `await res.text()`.
- El esqueleto del ejercicio debe reservar altura para que el layout no salte cuando llega.

## Referencias

- `arquitectura/05-capa-ia.md` §5
- `arquitectura/03-dominio-mastery.md`
- `originals/ariadne-mvp.md` §4.3
