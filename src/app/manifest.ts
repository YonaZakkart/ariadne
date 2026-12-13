import type { MetadataRoute } from "next";

import { DESIGN_TOKENS } from "@/lib/design-tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ariadne · PySistemas",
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
    ],
  };
}
