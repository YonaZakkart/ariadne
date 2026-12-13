# Tarea 17 — Degradación y límites de uso

**Estado**: Pendiente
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
- [ ] Límite por sesión (40) y por día (400) con mensajes correctos.
- [ ] «Usar mi propia clave» en ajustes, guardada en `sessionStorage`.
- [ ] Las cuatro pruebas de degradación documentadas y ejecutadas.
- [ ] Revisión de logs: ninguna respuesta del estudiante ni identificador personal.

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
