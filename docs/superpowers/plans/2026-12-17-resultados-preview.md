# Resultados y PR de integración

**Base:** main `e0eda67`, que incluye el PR #44 (`chore/redesign`).
**Rama:** `hito-4/lecciones-yoro`; rebase autorizado por el usuario, sin conflictos.
Los nueve archivos del merge se conservan idénticos a main.

- Etiqueta de dificultad seleccionada del mismo color que su barra; otras neutras.
- Resultados compartidos basados en la plantilla interna `resultados.html`:
  anillo de promedio ponderado, correctas/incorrectas, errores con alta confianza,
  temas visibles ordenados por numeración, chips por pregunta con ✓/✕ y confianza.
- Reutilizar `evaluationScore` y `evidenceScore` para total, tema y pregunta.
  Verde >=80%, naranja >=50% y <80%, rojo <50%. No cambiar aprobado de lección
  (70%), persistencia ni motor. Los colores señalan repaso, no desbloqueos.
- Diagnóstico: un botón Ir al mapa. Lección: solo Siguiente y Volver al mapa.
  Siguiente conduce a la lección pendiente lista, repasa si falta aprobar y
  retorna al mapa si el siguiente contenido aún no está disponible.
- Prueba de referencia de 15 respuestas: 88% total, tema 1.7=50%, 1.9=70%;
  ambos naranja y cada error conserva su chip rojo. Verificar orden 1.2/1.10.
- Comprobar histórico, inglés, cero respuestas, regresión de pruebas, móvil,
  nuevo main y build. Subir rebase con lease y abrir PR a main; no mergear.


## Evidencia

307 pruebas en 49 archivos, lint y tipos correctos. Chromium: etiqueta/barra de
color coincidente, referencia de 15 respuestas al 88%, 1.7 al 50% y 1.9 al 70%
en naranja, error seguro rojo. Recorrido de lección con Python real, resultado
100%, solo Siguiente/Volver al mapa y siguiente 1.2. Sin desbordamiento a 375px
ni errores de página. Revisión independiente sin bloqueos.
Capturas locales: `/tmp/ariadne-results/`.

Build de producción correcto tras el rebase. La integración mantiene intactos
los archivos recién mergeados de landing, marca, sidebar, legales y preferencias.
