import type { NextConfig } from "next";

// Cache Components is disabled on purpose: every route in Ariadne reads the
// session cookie, so the whole app is dynamic. Prerendering a static shell
// would only add Suspense boundaries around every page for no benefit.
const nextConfig: NextConfig = {
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
