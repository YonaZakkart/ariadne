/** Yoro's rounded head silhouette, using Ariadne's gold/ivory brand details. */
export function Ariadne({ className = "size-10" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 48"
      className={`ariadne-mascot shrink-0 ${className}`}
      fill="none"
    >
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="45"
        rx="13"
        className="ariadne-mascot-shell fill-ink-800 stroke-gold-300"
        strokeWidth="1.5"
      />
      <rect
        x="6"
        y="7"
        width="52"
        height="32"
        rx="9"
        className="ariadne-mascot-face fill-ink-950 stroke-ink-700"
      />
      <rect
        x="15"
        y="19"
        width="12"
        height="7"
        rx="3.5"
        className="ariadne-mascot-eye fill-gold-300"
      />
      <rect
        x="37"
        y="19"
        width="12"
        height="7"
        rx="3.5"
        className="ariadne-mascot-eye fill-gold-300"
      />
      <circle cx="19" cy="21" r="1.5" className="fill-ink-100" />
      <circle cx="41" cy="21" r="1.5" className="fill-ink-100" />
      <path
        d="M13 21q7-9 15 0M36 21q7-9 15 0M14 19l-3-3m7 0-1-3m33 6 3-3m-7 0 1-3"
        className="stroke-ink-100"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M28 31q4 3 8 0"
        className="ariadne-mascot-smile stroke-gold-300"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
