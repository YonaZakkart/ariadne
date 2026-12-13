/**
 * Literal values that cannot live in CSS (metadata, manifest, generated SVG).
 * Component styles must use the Tailwind tokens from `globals.css`.
 */
export const DESIGN_TOKENS = {
  surface: "#0b0e14",
  primary: "#f59e0b",
} as const;
