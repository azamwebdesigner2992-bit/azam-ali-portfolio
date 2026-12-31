// Logo 4 "AI Orbit": circular purple badge, orbit ring around the
// letter A with a node dot, matching the approved demo navbar.
export default function Logo({ size = 54 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Azam Ali logo" className="shrink-0">
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="0.55" stopColor="#9333ea" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
        <radialGradient id="logo-shine" cx="0.32" cy="0.26" r="0.9">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="url(#logo-gradient)" />
      <circle cx="32" cy="32" r="31" fill="url(#logo-shine)" />
      <ellipse
        cx="32"
        cy="32"
        rx="25"
        ry="10.5"
        fill="none"
        stroke="#e9d5ff"
        strokeOpacity="0.85"
        strokeWidth="2.4"
        transform="rotate(-24 32 32)"
      />
      <path d="M32 15 L45 49 H38 L32 31.5 L26 49 H19 Z" fill="#ffffff" />
      <circle cx="53" cy="19" r="3.6" fill="#f0abfc" />
    </svg>
  );
}
