/**
 * Lightweight animated geometric fallback shown on mobile viewports,
 * reduced-motion users, or devices without WebGL support.
 */
export function Hero3DFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* Atmospheric multi-stop core glow */}
      <div
        className="absolute h-64 w-64 rounded-full opacity-55 blur-3xl sm:h-80 sm:w-80"
        style={{
          background:
            'radial-gradient(circle at 38% 35%, rgba(168,85,247,0.55), rgba(59,130,246,0.32) 55%, transparent 75%)',
        }}
      />

      {/* Counter-rotating geometric orbital rings */}
      <svg
        viewBox="0 0 360 360"
        className="relative h-[270px] w-[270px] sm:h-[340px] sm:w-[340px]"
        fill="none"
      >
        <defs>
          <linearGradient id="orb-ring-a" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A855F7" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#60A5FA" stopOpacity="0.4" />
            <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.15" />
          </linearGradient>
          <radialGradient id="orb-core-grad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.9" />
            <stop offset="32%" stopColor="#7C3AED" stopOpacity="0.65" />
            <stop offset="72%" stopColor="#1D4ED8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#05050B" stopOpacity="0.95" />
          </radialGradient>
        </defs>

        <g className="animate-orbit-slow origin-center" style={{ transformOrigin: '180px 180px' }}>
          <ellipse
            cx="180"
            cy="180"
            rx="150"
            ry="66"
            transform="rotate(-24 180 180)"
            stroke="url(#orb-ring-a)"
            strokeWidth="1.2"
          />
          <circle cx="322" cy="142" r="3.5" fill="#93C5FD" />
        </g>

        <g className="animate-orbit-reverse origin-center" style={{ transformOrigin: '180px 180px' }}>
          <ellipse
            cx="180"
            cy="180"
            rx="132"
            ry="52"
            transform="rotate(38 180 180)"
            stroke="rgba(167,139,250,0.45)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="62" cy="138" r="3" fill="#C4B5FD" />
        </g>

        {/* Faceted dark sculptural center orb */}
        <circle cx="180" cy="180" r="74" fill="url(#orb-core-grad)" />
        <polygon
          points="180,118 232,149 232,211 180,242 128,211 128,149"
          stroke="rgba(224,212,255,0.45)"
          strokeWidth="1"
          fill="rgba(255,255,255,0.03)"
        />
        <polygon
          points="180,136 216,158 216,202 180,224 144,202 144,158"
          stroke="rgba(96,165,250,0.4)"
          strokeWidth="0.9"
          fill="none"
        />
        <line x1="180" y1="118" x2="180" y2="242" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
        <line x1="128" y1="149" x2="232" y2="211" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
        <line x1="232" y1="149" x2="128" y2="211" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
