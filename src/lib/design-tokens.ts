/**
 * Literal values that cannot live in CSS (metadata, manifest, generated SVG).
 * Component styles must use the Tailwind tokens from `globals.css`.
 */
export const DESIGN_TOKENS = {
  surface: "#0e1020",
  surfaceLight: "#f7f5ef",
  primary: "#e0b45c",
  primaryLight: "#a16207",
} as const;
