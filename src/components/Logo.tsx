/** TaxCheck PK logo: a check mark under a gold crescent and star. `bare` drops the green tile (for icons that bring their own background). */
export function LogoMark({ size = 44, bare = false, gradient = true }: { size?: number; bare?: boolean; gradient?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      {!bare && gradient && (
        <defs>
          <linearGradient id="tc-logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0a6b41" />
            <stop offset="1" stopColor="#04472b" />
          </linearGradient>
        </defs>
      )}
      {!bare && <rect width="64" height="64" rx="15" fill={gradient ? "url(#tc-logo-g)" : "#07593a"} />}
      <g transform="translate(6 -2) scale(.84)" fill="#f6c344">
        <path d="M36.41 11.02A13 13 0 1 0 47.65 29.76A11 11 0 1 1 36.41 11.02Z" />
        <polygon points="45.50,15.90 46.62,18.96 49.87,19.08 47.31,21.09 48.20,24.22 45.50,22.40 42.80,24.22 43.69,21.09 41.13,19.08 44.38,18.96" />
      </g>
      <path d="M15 42L26 53L49 30.5" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
