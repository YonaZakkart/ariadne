import type { MetadataRoute } from "next";

import { DESIGN_TOKENS } from "@/frontend/shared/lib/design-tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ariadne",
    short_name: "Ariadne",
    description:
      "Diagnóstico adaptativo, mapa de prerrequisitos y lecciones de Python que siguen el hilo hasta el concepto que necesitas reforzar.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: DESIGN_TOKENS.surface,
    theme_color: DESIGN_TOKENS.surface,
    lang: "es",
    dir: "ltr",
    categories: ["education", "productivity"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
