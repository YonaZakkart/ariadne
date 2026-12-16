export function ThreadMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        className="text-outline-strong"
      >
        <path d="M40 40H280V280H40V80H240V240H80V120H200V200H120V160H160" />
      </g>
      <path
        d="M300 60H60V260H260V100H100V220H220V140H140V180H170"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      />
      <circle cx="300" cy="60" r="4" className="fill-primary" />
      <circle cx="170" cy="180" r="6" className="fill-primary" />
    </svg>
  );
}
