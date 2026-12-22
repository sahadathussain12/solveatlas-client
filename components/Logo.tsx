// SolveAtlas logo mark: teal globe with an amber compass needle.
// Same artwork as app/icon.svg (the favicon), kept simple so it
// stays readable at small sizes in the navbar and footer.

export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="SolveAtlas logo"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="solveatlas-logo-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#solveatlas-logo-bg)" />
      {/* Globe */}
      <circle cx="32" cy="32" r="19" fill="none" stroke="#ffffff" strokeWidth="3.5" />
      <ellipse cx="32" cy="32" rx="8.5" ry="19" fill="none" stroke="#ffffff" strokeWidth="2.6" />
      <path d="M13.8 26h36.4M13.8 38h36.4" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      {/* Compass needle */}
      <path d="M41 23 35.5 35.5 23 41l5.5-12.5z" fill="#fbbf24" />
      <circle cx="32" cy="32" r="3" fill="#ffffff" />
    </svg>
  );
}
