# Tarea 09 — Componentes base y shell

**Estado**: Pendiente
**Versión**: 1.0.0
**Hito**: R01
**Responsable sugerido**: Carlos, Aristides o Evelin
**Rama**: `hito-1/componentes-base`
**Depende de**: T01, T05
**Fecha inicio**: —
**Fecha fin**: —

## Objetivo

El vocabulario visual del producto: componentes accesibles, estados de carga/error/vacío y el shell con cambio de idioma. Sin datos, sin flujo.

## Alcance

- [ ] shadcn adaptado a los tokens: `Button`, `Card`, `Input`, `RadioGroup`, `Badge`, `Progress`, `Dialog`, `Toast`, `Skeleton`.
- [ ] `AppShell` con header, nombre, cambio ES/EN y acceso a ajustes.
- [ ] `EmptyState`, `LoadingSkeleton`, `ErrorState` reutilizables.
- [ ] `next-intl` configurado en modo cookie, con `es.json` y `en.json` base.
- [ ] `LangSwitch` con cambio en caliente.
- [ ] `useSession` (hook de sesión) y `src/lib/api.ts` conectado a los mocks.
- [ ] Galería interna `/dev/components` para revisar todo sin datos.
- [ ] Todos los componentes navegables por teclado con foco visible.

## Fuera de alcance

- Pantallas del flujo (T12).
- Mapa (T14).
- Modo lectura aplicado (solo la clase existe desde T05).

## Criterios de aceptación

- [ ] `/dev/components` muestra todos los componentes en sus estados (normal, hover, foco, disabled).
- [ ] Ningún texto literal en el JSX: todo por `t()`.
- [ ] Todos los componentes tienen nombre accesible.
- [ ] Contraste AA en todos los estados.
- [ ] El cambio de idioma no recarga la página.

## Verificación

- Revisión visual en `/dev/components` en 360 px y escritorio.
- Navegación completa con teclado.

## Notas / Riesgos

- No crear componentes que no se vayan a usar en Hito 2 o 3. El tiempo es corto.
- La galería `/dev/components` no se enlaza desde la navegación pública.

## Referencias

- `arquitectura/01-estructura-proyecto.md`
- `arquitectura/07-accesibilidad-i18n.md`
- `convenciones.md` §8
