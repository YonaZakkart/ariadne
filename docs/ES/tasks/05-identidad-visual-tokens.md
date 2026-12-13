# Tarea 05 — Identidad visual y tokens de diseño

**Estado**: Completada
**Versión**: 1.0.0
**Hito**: R00
**Responsable sugerido**: Carlos, Aristides o Evelin
**Rama**: `hito-0/identidad-visual`
**Depende de**: T01
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

Que el proyecto tenga cara antes de tener producto: paleta, tipografías, tokens y shell mínimo, aplicados de forma consistente.

## Alcance

- [ ] Tokens en `globals.css`: colores, radios, espaciado, sombras, tipografía.
- [ ] Paleta de `arquitectura/07-accesibilidad-i18n.md` §8, incluidos los cinco colores de estado del mapa.
- [ ] Fuentes con `next/font`: Inter (interfaz), Atkinson Hyperlegible (modo lectura), JetBrains Mono (código).
- [ ] Clase `.reading-mode` con sus variables, sin aplicar aún a ninguna pantalla.
- [ ] `layout.tsx` con shell mínimo, script inline de preferencias y `lang` dinámico.
- [ ] Página de inicio provisional con nombre, lema y selector ES/EN.
- [ ] Favicon, `manifest` básico y metadatos.
- [ ] Verificar contraste AA de los tokens de texto sobre fondo.

## Fuera de alcance

- Componentes del sistema (T09).
- Lógica de producto.

## Criterios de aceptación

- [ ] La página de inicio se ve correcta en 360 px y en 1440 px.
- [ ] El lema y el nombre están en ES y EN.
- [ ] Los tokens de estado del mapa tienen contraste suficiente sobre `--bg-surface`.
- [ ] Ningún color está escrito literal fuera de los tokens.

## Verificación

- Revisión visual en móvil y escritorio.
- Comprobación de contraste con el inspector del navegador.

## Notas / Riesgos

- Atkinson Hyperlegible debe cargarse con subsetting latino; si pesa demasiado, se carga solo cuando el modo lectura está activo.
- Los iconos de estado del mapa (para no depender del color) se definen aquí, aunque se usen en T14.

## Referencias

- `arquitectura/07-accesibilidad-i18n.md` §3 y §8
- `adr/v1.0(mvp)/03-producto-tracks-ai-accessible.md`
- `adr/v1.0(mvp)/02-producto-nombre-ariadne.md`
