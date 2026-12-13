# Ariadne

Ariadne es una aplicación web para aprender Python que mide lo que realmente
entiendes y sigue el hilo desde cada error hasta el concepto que te falta.

Combina un diagnóstico adaptativo, un mapa de prerrequisitos y lecciones cortas.
Cuando una respuesta falla, Ariadne etiqueta el malentendido y señala la base que
conviene repasar, en lugar de limitarse a decir «inténtalo otra vez».

- **Demo**: <https://ariadne-studio.vercel.app/>
- **Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Drizzle, Neon y
  Vercel AI SDK (Groq y Google).
- **Idiomas**: interfaz en español e inglés. El banco de diagnóstico es bilingüe.
- **Accesibilidad**: temas oscuro, claro y de lectura, lenguaje sencillo, lectura
  en voz alta, navegación por teclado y contraste AA.

## Qué incluye

| Ruta | Propósito |
| --- | --- |
| `/` | Portada con la historia del producto y el acceso al diagnóstico |
| `/diagnostico` | Diagnóstico adaptativo con calibración de certeza |
| `/diagnostico/informe` | Informe, mensaje determinista del Mentor y recomendaciones |
| `/mapa` | Mapa de aprendizaje con estados por módulo y lección |
| `/lecciones/[slug]` | Teoría con modo lectura y lectura en voz alta |
| `/lecciones/[slug]/quiz` | Quiz de comprobación con retroalimentación inmediata |
| `/progreso` | Resumen de avance y reinicio |
| `/api/health` | Comprobación de base de datos y proveedores |

## Inicio rápido

```bash
pnpm install
pnpm dev
```

Abre <http://localhost:3000>. La interfaz actual no necesita credenciales para
renderizar. Copia `.env.example` a `.env.local` cuando necesites las
comprobaciones de backend o el smoke test de IA.

## Calidad

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Las pruebas cubren el contenido curado, el dominio del diagnóstico, el progreso
local, el contraste de los tokens en los tres temas, las preferencias y la cadena
de proveedores.

## Accesibilidad

El panel de accesibilidad está disponible en todas las pantallas. Guarda las
preferencias en `localStorage` y las aplica antes del primer render:

| Preferencia | Clave | Efecto |
| --- | --- | --- |
| Tema | `ariadne.theme` | `dark`, `light` o `system` |
| Modo lectura | `ariadne.reading-mode` | Fondo crema, Atkinson Hyperlegible, líneas cortas |
| Lenguaje sencillo | `ariadne.plain-language` | Copia más corta y simple |
| Lectura en voz alta | `ariadne.voice` | Muestra play, pausa y parada en las lecciones |
| Idioma | `ariadne.locale` | Español o inglés, también en cookie |

## Documentación

La documentación principal está en inglés:

- [`../README.md`](../README.md): guía pública del repositorio.
- [`../AGENTS.md`](../AGENTS.md): guía para contribuir.
- [`../adr/`](../adr/): decisiones de arquitectura y producto.
- [`../arquitectura/`](../arquitectura/): cómo funciona el sistema.
- [`../gotchas/`](../gotchas/): errores conocidos y trampas.
- [`../tasks/`](../tasks/): tareas y criterios de aceptación.
- [`tasks/`](tasks/): copia en español de las tareas.

## Variables de entorno

Consulta `.env.example`. Nunca se commitean claves reales. El endpoint de salud
trata una clave ausente como `unconfigured`; la interfaz no necesita ninguna
clave para renderizar.
