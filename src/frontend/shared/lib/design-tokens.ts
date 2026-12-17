/**
 * Literal values that cannot live in CSS (metadata, manifest, generated SVG).
 * Keep in sync with semantic tokens in src/app/globals.css.
 */
export const DESIGN_TOKENS = {
  bg: "#0e1020", // ink-950
  bgSecondary: "#171a2e", // ink-900
  accent: "#c9962f", // gold-500
  textPrimary: "#eceef5", // ink-100
} as const;
