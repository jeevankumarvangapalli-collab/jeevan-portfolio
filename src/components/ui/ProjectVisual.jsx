import { useState } from 'react';

/**
 * Displays the bespoke generated 16:9 dark-mode 3D concept render for each project,
 * with a bespoke sculptural isometric hub artwork for Student Hub (or if an image fails).
 */
export function ProjectVisual({
  image,
  title,
  accent = 'purple',
  aspectClass = 'aspect-[16/10]',
  showBadge = true,
  priority = false,
}) {
  const [failed, setFailed] = useState(false);
  const accentHex = accent === 'blue' ? '#60A5FA' : '#A78BFA';

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden bg-[#05060B]`}
    >
      {image && !failed ? (
        <img
          src={image}
          alt={`${title} dark 3D concept visualization`}
          width={1344}
          height={756}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
      ) : (
        /* Bespoke luminous isometric smoked-glass cluster artwork */
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#04050B] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
          <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
          <div
            className="pointer-events-none absolute h-52 w-52 rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(59,130,246,0.55) 0%, rgba(139,92,246,0.45) 50%, transparent 75%)',
            }}
            aria-hidden="true"
          />
          <svg viewBox="0 0 640 400" className="relative h-full w-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="hub-top-blue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="hub-top-purple" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D8B4FE" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="hub-side-dark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#161829" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#070811" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="hub-link" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* Orbital connecting filaments */}
            <ellipse cx="320" cy="206" rx="190" ry="74" stroke="url(#hub-link)" strokeOpacity="0.32" strokeWidth="1.2" />
            <ellipse cx="320" cy="206" rx="140" ry="52" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 6" strokeWidth="1" />

            {/* Connection rays from core to satellite glass cubes */}
            <path d="M320 206 L176 168 M320 206 L464 166 M320 206 L210 264 M320 206 L432 262 M320 206 L320 108" stroke="url(#hub-link)" strokeOpacity="0.55" strokeWidth="1.3" />

            {/* Central Luminous Smoked-Glass Core Cube */}
            <g transform="translate(320, 198)">
              <polygon points="0,-58 56,-28 0,2 -56,-28" fill="url(#hub-top-blue)" stroke="#93C5FD" strokeOpacity="0.7" strokeWidth="1.1" />
              <polygon points="-56,-28 0,2 0,62 -56,32" fill="url(#hub-side-dark)" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1" />
              <polygon points="56,-28 0,2 0,62 56,32" fill="#0B1226" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1" />
              <circle cx="0" cy="-28" r="7" fill="#E0F2FE" opacity="0.85" />
            </g>

            {/* Satellite Cubes */}
            {[
              { x: 176, y: 168, s: 0.56, top: 'url(#hub-top-purple)' },
              { x: 464, y: 166, s: 0.54, top: 'url(#hub-top-blue)' },
              { x: 210, y: 264, s: 0.44, top: 'url(#hub-top-blue)' },
              { x: 432, y: 262, s: 0.46, top: 'url(#hub-top-purple)' },
              { x: 320, y: 108, s: 0.42, top: 'url(#hub-top-purple)' },
            ].map((cube, idx) => (
              <g key={idx} transform={`translate(${cube.x}, ${cube.y}) scale(${cube.s})`}>
                <polygon points="0,-50 48,-24 0,2 -48,-24" fill={cube.top} stroke="rgba(224,212,255,0.6)" strokeWidth="1.4" />
                <polygon points="-48,-24 0,2 0,52 -48,26" fill="#0C0E1B" stroke="rgba(139,92,246,0.4)" strokeWidth="1.2" />
                <polygon points="48,-24 0,2 0,52 48,26" fill="#091021" stroke="rgba(96,165,250,0.45)" strokeWidth="1.2" />
              </g>
            ))}
          </svg>
        </div>
      )}

      {/* Cinematic edge vignette & seamless blend into card body */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080911] via-transparent to-[#030306]/25 opacity-90"
        aria-hidden="true"
      />

      {showBadge ? (
        <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#05060B]/70 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#D4D6EA] backdrop-blur-md">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accentHex }}
            aria-hidden="true"
          />
          Concept Visual
        </span>
      ) : null}
    </div>
  );
}
