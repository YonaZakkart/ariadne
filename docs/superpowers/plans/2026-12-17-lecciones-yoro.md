# Progreso, Yoro y pruebas de lección

**Objetivo:** Aplicar el diseño detallado por el usuario a Progreso, tutor y tests,
conservando tokens, tipografías y el trabajo de Inicio, Diagnóstico y Mapa.
**Base:** main `8525229`. **Rama:** `hito-4/lecciones-yoro`.

## Diseño e implementación

- Progreso conserva tamaño, unidad, título y descripción. Número a la derecha;
  objetivo y logros en dos columnas dentro de su caja. Acciones redondeadas,
  agrupadas hacia la derecha: Ver lección (primario, libro) y prueba (lápiz).
- Yoro usa las capas originales de cabeza del HTML proporcionado. Dos variantes
  de chat seleccionables: avatar izquierdo por respuesta o avatar derecho solo
  en la última respuesta. Conversación explícitamente de muestra; sin API/IA.
- Tests exclusivos de lección: progreso segmentado, opciones con letras, lectura
  de código y terminal, editor restablecible y confianza con rango accesible.
  Verificar congela la respuesta y habilita Siguiente tras el feedback de Yoro.
  El diagnóstico conserva su cuestionario original y su política de evaluación.
- Python real en worker de navegador con Pyodide fijado a 314.0.8, carga desde
  CDN al pulsar Run Code. Plazos de carga/ejecución, cancelación al desmontar,
  salida limitada y errores recuperables. No ejecución Python en el servidor.
  Se compara la salida con la solución de referencia y se conserva el historial
  y el cálculo de confianza existente. Error de carga no cuenta como respuesta.
- Feedback preparado para respuestas cerradas y lectura de salida; completar
  código muestra salida real/error, salida esperada si falla y explicación.

## Pasos

- [x] Tarjeta de Progreso y textos ES/EN; comprobar que Mapa no cambia.
- [x] Cabeza de Yoro y variantes del chat; probar alternancia y contexto.
- [x] Runtime Python con límites y cancelación; pruebas de errores/tiempo/salida.
- [x] Nueva vista de test, integrada solo en lecciones; verificar secuencia,
  bloqueo de edición tras verificar, confianza, almacenamiento y repetición.
- [x] Lint, tipos, pruebas y build. Revisión y preview en la nueva rama.

## Verificación y límites

Revisar carga CDN fallida, bucle infinito, código editado después de ejecutar,
respuesta final con almacenamiento bloqueado, y navegación durante la carga.
El chat no ofrece respuestas reales; los ejemplos están rotulados como tales.
La primera ejecución requiere conexión para descargar Python. Fuentes:
[workers](https://pyodide.org/en/stable/usage/webworker.html) y
[streams](https://pyodide.org/en/stable/usage/streams.html).


## Evidencia

295 pruebas, lint, tipos y build de producción correctos. Chromium real: recorrido de lección 1.1,
respuesta incorrecta de opción múltiple, salida escrita, solución Python equivalente
(`puntos = 5 + 5`), evaluación guardada sin perder historial, SyntaxError real,
bucle infinito cortado a los 5 s, editor disponible para restablecer/reintentar
y resultado 5 tras reintento. Salida del worker limitada; viewport 375 px sin
desbordamientos en lección, pruebas ni Progreso. Revisión independiente sin
bloqueos. Capturas de revisión locales en `/tmp/ariadne-previews/`.

El ajuste móvil de Progreso tiene CSS local: conserva el escritorio y no toca
el Sidebar compartido. Se mantiene sin PR/merge durante la revisión del diseño.


La página `/progreso` habilita carga explícita de ejemplo solo con
`VERCEL_ENV=preview` o `NODE_ENV=development`, sin historial, baseline,
lecciones completadas ni vistas previas. No sobrescribe progreso existente.
Así una URL nueva puede revisarse sin depender del onboarding de otras vistas.
