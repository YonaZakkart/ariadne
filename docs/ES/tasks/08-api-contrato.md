# Tarea 08 — API y contrato congelado

**Estado**: Pendiente
**Versión**: 1.0.0
**Hito**: R01
**Responsable sugerido**: Yona
**Rama**: `hito-1/api`
**Depende de**: T02, T07
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

Los cinco endpoints del flujo inicial funcionando, con el contrato escrito y los fixtures publicados. Esto es lo que desbloquea a Carlos en el Hito 2.

## Alcance

- [ ] Repositorios: `sessions.repo.ts`, `path.repo.ts`, `mastery.repo.ts`, `attempts.repo.ts`.
- [ ] `POST /api/session` — crea sesión y cookie `httpOnly`, `Secure`, `SameSite=Lax`.
- [ ] `DELETE /api/session` — borra en cascada y elimina la cookie.
- [ ] `POST /api/goal` — clasifica la meta en `goalTag` y devuelve `summary`.
- [ ] `POST /api/diagnostic` — ítem a ítem, con la regla adaptativa de `domain/diagnostic.ts`.
- [ ] `POST /api/path` — deriva la ruta y devuelve `items` + `rationale`.
- [ ] `PATCH /api/path` — aceptar, saltar y reordenar.
- [ ] `src/lib/mocks/*.json` — una respuesta por endpoint, copiada del contrato.
- [ ] `src/lib/api.ts` con el switch `NEXT_PUBLIC_USE_MOCKS`.
- [ ] Contrato de `roadmap/v1.0(mvp)/00-guia-de-orden.md` §7 actualizado si cambió.

## Fuera de alcance

- Unidad, lección y evaluación (T11).
- Autenticación (no existe).

## Criterios de aceptación

- [ ] Los cinco endpoints responden correctamente desde `curl`.
- [ ] Un `sessionId` inexistente devuelve `401` con código estable, no un 500.
- [ ] El contrato y los fixtures coinciden exactamente con las respuestas reales.
- [ ] Carlos confirma por escrito (en el PR) que puede trabajar con los mocks.

## Verificación

```bash
curl -X POST localhost:3000/api/session
curl -X POST localhost:3000/api/goal -d '{"goalText":"Quiero analizar datos","locale":"es"}'
curl -X POST localhost:3000/api/diagnostic
curl -X POST localhost:3000/api/path
```

## Notas / Riesgos

- **El contrato se congela al cerrar esta tarea.** Cambiarlo después requiere avisar a Carlos y actualizar los fixtures el mismo día.
- Si el clasificador de meta con LLM falla, hay un respaldo por palabras clave: nunca bloquea el flujo.

## Referencias

- `roadmap/v1.0(mvp)/00-guia-de-orden.md` §7
- `arquitectura/02-modelo-datos.md`
- `arquitectura/04-hilo-prerrequisitos.md`
