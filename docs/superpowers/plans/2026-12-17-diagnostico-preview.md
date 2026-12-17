# Diagnóstico y alineación de Progreso

**Rama:** `hito-4/lecciones-yoro`. Misma preview. PR a main autorizado tras la iteración de resultados; sin merge.
**Referencia:** captura interna de Diagnóstico; tokens y fuentes del proyecto.

- Altura compartida: 4rem de margen superior del contenido en Progreso y
  Diagnóstico, por debajo de Inicio. Progreso conserva tarjeta/tamaños y reparte
  título/subtítulo horizontalmente con adaptación a móvil.
- Diagnóstico: panel de 600px centrado, selector de unidad como Figma y dificultad
  en rango accesible con márgenes. Conserva selección, muestreo y cantidades
  (10/15/20); la dificultad sigue sin modificar el banco de preguntas.
- Historial real: última entrada destacada en azul, fecha y acceso al resultado
  de esa evaluación; siguientes por unidad, Ver más si aplica, estado vacío.
- Test: mismo cuestionario visual y confianza de lecciones, encabezado únicamente
  Volver + unidad evaluada. Ariadne: SVG basado en la forma de Yoro con ojos
  dorados, delineado/pestañas y colores de marca.
- Se conservan contenido y normalización/calificación de diagnóstico/práctica:
  para C se responde el hueco, con código visible y campo específico; Python
  ejecutable permanece en las lecciones. No modificar API ni datos persistidos.
- Reutilizar cuestionario existente mediante modo opcional, mantener importación
  anterior como reexportación para evitar dos implementaciones divergentes.

Verificar historial seleccionado, abandono sin guardar, confianza/feedback con
Ariadne, idioma, muestreo por unidad/dificultad, C simbólico, persistencia de
baseline/práctica, regresión de lecciones, anchos y altura en Chromium/móvil.


## Evidencia de revisión

Chromium: Inicio a 32px, Progreso y Diagnóstico a 64px; panel de configuración
600px. Historial abre la entrada elegida; recorrido completo de 10 preguntas
guarda práctica sin reemplazar baseline ni completadas. Pruebas con Ariadne,
configuración y preguntas sin desbordamiento a 375px. Sin errores de página.
Revisión independiente sin bloqueos. Capturas: `/tmp/ariadne-diagnostic/`.

El banco se conserva por indicación del usuario. Se observó una incoherencia
previa en `3.11-C`: código sobre `__main__` con explicación de entornos virtuales;
queda pendiente de la revisión de contenido/feedback, fuera de este diseño.

Validación final: 301 pruebas en 48 archivos, lint, tipos y build de producción
correctos. Inicio, mapa, backend, stores y reglas de dominio permanecen intactos.
