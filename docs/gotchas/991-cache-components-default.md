# 991 — `create-next-app` 16 enables Cache Components by default

**Type**: trap
**State**: Resolved
**Date**: 2026-12-10
**Version**: 1.0.0
**Area**: architecture
**Detected in**: `next.config.ts`, while reviewing the `create-next-app@16`
scaffold

## Symptoms

`create-next-app` generates `next.config.ts` with `cacheComponents: true` and
`partialPrefetching: true`. With that configuration, a page that reads
`cookies()` or `headers()` cannot render without wrapping the dynamic part in
`<Suspense>`; the development overlay shows a **blocking-route** warning and the
build may fail.

## Reproduction

1. Default Next 16 scaffold.
2. A page that calls `const sid = (await cookies()).get("sid")`.
3. `pnpm dev` → `blocking-route` warning in the overlay.

## Impact

High for this project: **every** route reads the session cookie. Without
disabling it, each page would need a `Suspense` boundary around its whole content
with no benefit: there is no shared static content worth prerendering.

## Root cause

Cache Components changes the rendering model: components are prerendered by
default and runtime APIs (cookies, headers, `searchParams`) are deferred inside a
`Suspense`. It is designed for mostly static sites with dynamic islands. Ariadne
is the opposite.

## Fix

```ts
const nextConfig: NextConfig = {
  cacheComponents: false,
  partialPrefetching: false,
  // ...
};
```

A comment in `next.config.ts` explains why, so nobody re-enables it by accident.

## Verification

- `pnpm build` compiles and prerenders only `/` and `/_not-found`.
- `pnpm dev` responds HTTP 200 without `blocking-route` warnings.

## Prevention

- If the public landing page is prerendered later, enable `cacheComponents`
  **only** when that route does not read cookies.
- Do not trust `create-next-app` defaults: read `next.config.ts` on every
  scaffold.

## References

- `next.config.ts`
- `docs/tasks/01-scaffold-repository.md`
- Next.js caching and route-handler guides in `node_modules/next/dist/docs/`
