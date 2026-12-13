# Tarea 03 — Conexión al LLM y smoke test de proveedores

**Estado**: Completada
**Versión**: 1.0.0
**Hito**: R00
**Responsable sugerido**: Yona
**Rama**: `hito-0/conexion-llm`
**Depende de**: T01
**Fecha inicio**: 2026-12-10
**Fecha fin**: 2026-12-10

## Objetivo

Comprobar hoy, y no el día de la entrega, que las claves de Groq y Gemini funcionan, que el modelo responde y cuánto tarda.

## Alcance

- [x] Claves creadas en Groq y Google AI Studio.
- [x] `GROQ_API_KEY` y `GOOGLE_GENERATIVE_AI_API_KEY` en `.env.local`.
- [x] `scripts/smoke-ai.ts` que prueba cada modelo candidato en texto, salida estructurada y streaming.
- [x] `ai/provider.ts` con la cadena, `classifyError` y `withFallback`.
- [x] Script `pnpm smoke:ai` en `package.json`, con `--env-file-if-exists=.env.local`.
- [x] Modelos configurables por entorno (`GROQ_MODEL`, `GEMINI_MODEL`).
- [x] Límites reales de la cuenta comprobados con la tabla de medición.

## Fuera de alcance

- Esquemas y prompts reales (T10).
- Presupuesto y contadores (T10).

## Criterios de aceptación

- [x] `pnpm smoke:ai` responde con los cinco modelos.
- [x] Se conoce la latencia real de cada uno desde la máquina del equipo.
- [x] Los modelos elegidos están documentados en el ADR 14 y en `arquitectura/05-capa-ia.md`.
- [x] Ninguna clave está en el repositorio ni se imprime en consola.

## Verificación

```text
pnpm smoke:ai
  ✓ groq/openai/gpt-oss-120b          texto 982 ms  estruc. 766 ms  stream 535 ms  131 tok
  ✓ groq/openai/gpt-oss-20b           texto 585 ms  estruc. 631 ms  stream 392 ms  121 tok
  ✓ groq/qwen/qwen3.8-27b             texto 327 ms  estruc. 603 ms  stream 615 ms   24 tok
  ✓ google/gemini-flash-lite-latest   texto 925 ms  estruc.1019 ms  stream 617 ms   10 tok
  ✓ google/gemini-3.5-flash-lite      texto 919 ms  estruc. 774 ms  stream 1278 ms  10 tok
  Primario: groq/qwen/qwen3.8-27b
  Respaldo: google/gemini-flash-lite-latest

pnpm test → 13 tests (10 nuevos de provider)
```

## Notas / Riesgos

- **Hallazgo principal**: `gpt-oss-120b` y `gpt-oss-20b` son modelos de razonamiento. Con `maxOutputTokens: 20` devolvían texto vacío con éxito aparente. Ver gotcha 992.
- **Decisión de modelo**: qwen3.8-27b por consumo (24 vs 131 tokens). Con 200K tokens/día, la diferencia es ~250 vs ~1.000 recorridos de demo.
- **Riesgo aceptado**: la calidad del Critic con un modelo de 27B no se conoce hasta T18. Si no llega al 85 %, se cambia `GROQ_MODEL` a `openai/gpt-oss-120b` sin tocar código.
- Los modelos `gemini-2.5-flash-lite` y `gemini-2.0-flash-lite` devuelven 404: ya no están disponibles para cuentas nuevas.

## Referencias

- `adr/v1.0(mvp)/05-ia-proveedor-groq-gemini.md`
- `adr/v1.0(mvp)/14-ia-modelo-primario-qwen.md`
- `arquitectura/05-capa-ia.md` §2
- `gotchas/v1.0(mvp)/992-trampa-modelos-razonamiento-presupuesto.md`
