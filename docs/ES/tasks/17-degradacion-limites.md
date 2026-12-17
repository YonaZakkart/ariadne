# Tarea 17 — Degradación y límites de uso

**Estado**: En curso — implementación y pruebas HTTP listas; revisión visual pendiente
**Versión**: 1.0.0
**Hito**: R04
**Responsable sugerido**: Yona / Evelin
**Rama**: `hito-4/degradacion`
**Depende de**: T11
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

Que la demo sobreviva a cualquier fallo de los servicios externos sin mostrar un error.

## Alcance

- [ ] Cadena completa Groq → Gemini → caché → estático, verificada de punta a punta.
- [ ] Modo local si Neon no responde: cola de reintento y chip en el header.
- [x] Límite por sesión (40) y por día (400) con mensajes correctos.
- [ ] «Usar mi propia clave» en ajustes, guardada en `sessionStorage`.
- [ ] Las cuatro pruebas de degradación documentadas y ejecutadas.
- [x] Revisión de logs: ninguna respuesta del estudiante ni identificador personal.

## Fuera de alcance

- Monitorización externa.
- Alertas automáticas.

## Criterios de aceptación

- [ ] Con `GROQ_API_KEY` inválida → sirve Gemini.
- [ ] Con ambas claves inválidas → sirve caché; la UI no rompe.
- [ ] Con `DATABASE_URL` inválida → modo local; el flujo continúa.
- [ ] Forzando 429 (límite a 1) → mensaje correcto, sin excepción.
- [ ] Ningún endpoint devuelve un 500 con cuerpo de stack trace.

## Verificación

```bash
# Las cuatro pruebas, una por una, con el resultado anotado.
```

## Notas / Riesgos

- Estas pruebas son parte del cierre del hito: si no se ejecutan, no se puede decir «terminado».
- El aviso al usuario es discreto; nunca un modal bloqueante.

## Referencias

- `arquitectura/08-degradacion-limites.md`
- `adr/v1.0(mvp)/09-arquitectura-degradacion-cadena.md`

## Avance backend — 2026-12-16

Alcance aprobado: backend, tests y documentación; sin cambios en frontend.
Cuotas reservadas en transacción PostgreSQL antes de generar, compartidas entre
instancias. Cada solicitud lógica consume una reserva aunque falle la cadena;
reintentos y respaldo comparten reserva. Calificación determinista no consume.

Se verificaron fallos controlados de proveedor (401 y ambos caídos), Neon caído
en handlers, caché/estático, 429 localizado y corte/timeout del stream. La prueba
en PostgreSQL temporal pasó 40 reservas concurrentes (límites 2 y 3), cambio UTC
y sesión inexistente. No se validó el transporte HTTP de Neon ni claves reales.

Aplicar `0003_tidy_stature.sql` antes de desplegar mediante `pnpm db:migrate`.
No se aplicaron migraciones a Neon. Continúan pendientes cola local, chip,
ajustes/soporte de clave propia y ensayo completo de navegador con servicios
caídos. La tarea completa sigue abierta. El build continúa bloqueado por
`Operation not permitted` al abrir el puerto de Turbopack.

Evidencia y comandos reproducibles: `docs/tasks/17-degradation-limits.md`.

## Verificación comunicada por el usuario

Tras el merge de PR #38, el usuario indicó que la comprobación en Neon no dio
error. El endpoint local `/api/health?probe=0` devolvió `db: ok` con 463 ms;
`groq` y `gemini` aparecieron como `skipped`, esperado al desactivar sus pruebas.
Esto acredita la conexión local, no la disponibilidad de los modelos ni un
build o despliegue correcto. Después, el agente ejecutó `pnpm build` con éxito en la rama T18: compilación
Turbopack, TypeScript y 24 páginas estáticas. El bloqueo anterior quedó resuelto.

Para cerrar T17 faltan: cola local e indicador frontend, clave propia
(frontend y backend), ensayos integrados de las cuatro degradaciones, transporte
Neon real para las reservas de cuota y verificación del despliegue de producción.
T18 puede avanzar con el evaluador del Critic; sus diez ejecuciones integradas
quedan pendientes de la integración de T17.

## Complemento implementado

Se implementaron aviso discreto de modo local, reintentos de borrado ligados a
la sesión original y clave personal Groq en Ajustes/sessionStorage. Los datos
del currículo siguen locales; no se sincronizan perfiles ni se repiten intentos
del estudiante. La clave usa exclusivamente Groq por petición, sin gastar la
cuota compartida. La teoría y ejemplos 1.1/1.2 se simplificaron con el mismo
layout. Se corrigió y probó el borrado seguro entre pestañas.

Las cuatro pruebas HTTP reales pasaron: Groq inválido a Gemini; ambas claves
inválidas a caché; límite1 a429 localizado; Neon inválido a caché/borrado pendiente
y recuperación sin borrar otra sesión. Se usaron sesiones sintéticas y se
eliminaron después. Evidencia en docs/tasks/17-degradation-limits.md.

280 tests, tipos y build correctos; lint conserva cuatro avisos CSS anteriores.
Faltan revisión visual/teclado a360px/escritorio y verificación de producción: no
hay navegador ni servicio DevTools instalado en este entorno. T17 sigue abierto
por ese cierre, no por código pendiente. La cola vive en sessionStorage y se
pierde al cerrar la pestaña; el aviso indica mantenerla abierta hasta el borrado.
