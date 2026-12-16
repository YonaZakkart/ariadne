import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-lg",
        "display-lg-mobile",
        "display-md",
        "display-md-mobile",
        "headline-lg",
        "headline-md",
        "title-md",
        "body-md",
        "body-sm",
        "label-lg",
        "label-sm",
        "mono-md",
        "mono-sm",
        "mono-xs",
        "reading-md",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scrollToTop() {
  if (typeof window === "undefined") return;
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
