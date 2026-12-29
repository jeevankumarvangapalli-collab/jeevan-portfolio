import { useId } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Custom dark-mode isometric 3D vector illustrations for each of the 8 freelance services.
 * Built with smoked-glass gradients and electric purple/blue lighting for instant load
 * and crisp retina rendering across desktop and mobile.
 */
export function ServiceIllustration({ variant, accent = 'purple' }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `${uid}-grad`;
  const faceId = `${uid}-face`;
  const prefersReducedMotion = useReducedMotion();
  const primary = accent === 'blue' ? '#60A5FA' : '#A78BFA';
  const secondary = accent === 'blue' ? '#A78BFA' : '#60A5FA';

  return (
    <div
      className="relative h-48 w-full overflow-hidden border-b border-white/[0.07] bg-[#04050B] sm:h-52"
      aria-hidden="true"
    >
      <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-35" />
      <div
        className="pointer-events-none absolute -top-8 right-6 h-40 w-40 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-45"
        style={{ background: primary }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 left-6 h-36 w-36 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
        style={{ background: secondary }}
      />

      <svg
        viewBox="0 0 420 200"
        className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        fill="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={primary} stopOpacity="0.82" />
            <stop offset="100%" stopColor={secondary} stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id={faceId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1E34" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#090B15" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {variant === 'web' && (
          <g>
            {/* Isometric layered glass browser planes */}
            <polygon points="88,128 220,64 334,118 202,182" fill="#0B0E1A" stroke="rgba(167,139,250,0.22)" strokeWidth="1" />
            <polygon points="94,104 220,42 328,94 202,156" fill={`url(#${faceId})`} stroke={primary} strokeOpacity="0.55" strokeWidth="1.2" />
            <polygon points="118,98 214,52 296,90 200,136" fill={`url(#${gradId})`} fillOpacity="0.35" stroke="rgba(255,255,255,0.2)" strokeWidth="0.9" />
            <circle cx="136" cy="96" r="3" fill="#C4B5FD" />
            <circle cx="148" cy="90" r="3" fill="#93C5FD" />
            <circle cx="160" cy="84" r="3" fill="rgba(255,255,255,0.45)" />
            {/* Floating modular block */}
            <polygon points="246,72 284,54 318,70 280,88" fill="#1E1B4B" stroke="#60A5FA" strokeOpacity="0.7" strokeWidth="1" />
            <polygon points="246,72 280,88 280,104 246,88" fill="#0C1124" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="0.9" />
          </g>
        )}

        {variant === 'react' && (
          <g transform="translate(210, 102)">
            {/* Tilted 3D orbital rings */}
            <g className={prefersReducedMotion ? '' : 'animate-orbit-slow'} style={{ transformOrigin: '0px 0px' }}>
              <ellipse rx="96" ry="34" transform="rotate(-22)" stroke={primary} strokeOpacity="0.7" strokeWidth="1.3" />
              <circle cx="88" cy="-35" r="4" fill="#DBEAFE" />
            </g>
            <g className={prefersReducedMotion ? '' : 'animate-orbit-reverse'} style={{ transformOrigin: '0px 0px' }}>
              <ellipse rx="96" ry="34" transform="rotate(28)" stroke={secondary} strokeOpacity="0.55" strokeWidth="1.2" />
              <circle cx="-82" cy="-42" r="3.6" fill="#E9D5FF" />
            </g>
            <ellipse rx="96" ry="32" transform="rotate(86)" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="4 5" />
            {/* Central isometric component prism */}
            <polygon points="0,-32 32,-16 0,0 -32,-16" fill={`url(#${gradId})`} stroke="#BFDBFE" strokeWidth="1" />
            <polygon points="-32,-16 0,0 0,34 -32,18" fill="#101833" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1" />
            <polygon points="32,-16 0,0 0,34 32,18" fill="#1A1238" stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="1" />
          </g>
        )}

        {variant === 'python' && (
          <g transform="translate(210, 102)">
            <ellipse cx="0" cy="0" rx="112" ry="42" stroke="rgba(167,139,250,0.25)" strokeWidth="1" strokeDasharray="4 6" />
            {/* Twin sculptural interlocking curves */}
            <path
              d="M-6,-54C-34,-54 -36,-42 -36,-28V-14H0V-6H-46C-58,-6 -66,4 -66,22C-66,38 -58,46 -46,46H-34V30C-34,16 -22,6 -6,6H22C34,6 42,-2 42,-14V-36C42,-48 28,-54 -6,-54Z"
              fill="#2563EB"
              fillOpacity="0.88"
              stroke="#93C5FD"
              strokeWidth="1.2"
            />
            <circle cx="-18" cy="-36" r="4.8" fill="#070914" />
            <circle cx="-18" cy="-36" r="2.2" fill="#E0F2FE" />
            <path
              d="M6,58C34,58 36,46 36,32V18H0V10H46C58,10 66,0 66,-18C66,-34 58,-42 46,-42H34V-26C34,-12 22,-2 6,-2H-22C-34,-2 -42,6 -42,18V40C-42,52 -28,58 6,58Z"
              fill="#7C3AED"
              fillOpacity="0.88"
              stroke="#DDD6FE"
              strokeWidth="1.2"
            />
            <circle cx="18" cy="40" r="4.8" fill="#070914" />
            <circle cx="18" cy="40" r="2.2" fill="#F3E8FF" />
          </g>
        )}

        {variant === 'genai' && (
          <g transform="translate(210, 100)">
            {/* Outer orbiting neural pathways */}
            <path d="M-132,-38 C -72,-38 -58,0 -34,0" stroke={secondary} strokeOpacity="0.55" strokeWidth="1.4" />
            <path d="M-132,38 C -72,38 -58,0 -34,0" stroke={primary} strokeOpacity="0.55" strokeWidth="1.4" />
            <path d="M34,0 C 66,0 78,-36 132,-36" stroke={primary} strokeOpacity="0.65" strokeWidth="1.4" />
            <path d="M34,0 C 66,0 78,36 132,36" stroke={secondary} strokeOpacity="0.55" strokeWidth="1.4" />
            {/* Faceted crystalline AI core */}
            <polygon points="0,-46 42,-16 26,38 -26,38 -42,-16" fill="#171230" stroke={primary} strokeWidth="1.4" />
            <polygon points="0,-46 42,-16 0,0" fill={`url(#${gradId})`} fillOpacity="0.55" />
            <polygon points="0,-46 -42,-16 0,0" fill="rgba(96,165,250,0.28)" />
            <polygon points="0,0 42,-16 26,38" fill="rgba(139,92,246,0.22)" />
            <circle r="10" fill="#E9D5FF" opacity="0.88" />
            <circle r="22" fill="none" stroke="#93C5FD" strokeOpacity="0.45" strokeDasharray="3 4" />
            {/* Input/Output glowing nodes */}
            {[[-132, -38], [-132, 38], [132, -36], [132, 36]].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#0B0E1A" stroke={idx % 2 === 0 ? primary : secondary} strokeWidth="1.6" />
            ))}
          </g>
        )}

        {variant === 'landing' && (
          <g>
            {/* Stepped hero-to-CTA glass card stack */}
            <rect x="92" y="42" width="236" height="122" rx="14" fill="#0B0E1A" stroke="rgba(255,255,255,0.08)" strokeWidth="1" transform="skewX(-8) translate(16, 0)" />
            <rect x="108" y="34" width="224" height="124" rx="14" fill={`url(#${faceId})`} stroke={primary} strokeOpacity="0.5" strokeWidth="1.2" transform="skewX(-8) translate(16, 0)" />
            {/* Hero block + accent CTA bar */}
            <rect x="128" y="54" width="112" height="14" rx="4" fill="rgba(244,244,250,0.75)" />
            <rect x="128" y="76" width="150" height="7" rx="3.5" fill="rgba(255,255,255,0.22)" />
            <rect x="128" y="90" width="118" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
            <rect x="128" y="112" width="84" height="24" rx="8" fill={`url(#${gradId})`} stroke={primary} strokeWidth="0.9" />
            <rect x="224" y="112" width="64" height="24" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />
            {/* Right floating accent card */}
            <rect x="268" y="44" width="58" height="58" rx="12" fill="#171330" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1" />
            <circle cx="297" cy="73" r="14" fill="none" stroke="#93C5FD" strokeWidth="1.8" strokeDasharray="52 38" />
          </g>
        )}

        {variant === 'uiux' && (
          <g>
            {/* Layered wireframe + color swatch prisms */}
            <rect x="86" y="46" width="160" height="112" rx="12" fill="#0B0E1A" stroke="rgba(96,165,250,0.45)" strokeWidth="1.2" />
            <path d="M108 124 C 138 72, 184 146, 224 78" stroke={primary} strokeWidth="2.2" fill="none" />
            <circle cx="108" cy="124" r="4.5" fill="#93C5FD" />
            <circle cx="164" cy="108" r="4.5" fill="#DDD6FE" />
            <circle cx="224" cy="78" r="4.5" fill="#60A5FA" />
            {/* Floating glass color palette cards */}
            <rect x="262" y="38" width="76" height="36" rx="10" fill="#4C1D95" stroke="#C4B5FD" strokeOpacity="0.6" strokeWidth="1" />
            <rect x="262" y="84" width="76" height="36" rx="10" fill="#1D4ED8" stroke="#93C5FD" strokeOpacity="0.6" strokeWidth="1" />
            <rect x="262" y="130" width="76" height="32" rx="10" fill="#111424" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          </g>
        )}

        {variant === 'marketing' && (
          <g>
            {/* Rising 3D glass bars + upward trend arc */}
            {[
              { x: 108, h: 42, fill: '#191C33' },
              { x: 158, h: 68, fill: '#2B1E5C' },
              { x: 208, h: 92, fill: '#4C1D95' },
              { x: 258, h: 120, fill: '#2563EB' },
            ].map((bar, idx) => (
              <g key={idx}>
                <rect
                  x={bar.x}
                  y={162 - bar.h}
                  width="36"
                  height={bar.h}
                  rx="6"
                  fill={bar.fill}
                  fillOpacity="0.88"
                  stroke={idx >= 2 ? primary : 'rgba(255,255,255,0.16)'}
                  strokeWidth="1"
                />
              </g>
            ))}
            <path d="M116 112 Q 192 84 294 34" stroke="#93C5FD" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <circle cx="294" cy="34" r="5" fill="#E0F2FE" />
            <line x1="92" y1="164" x2="322" y2="164" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          </g>
        )}

        {variant === 'maintenance' && (
          <g transform="translate(210, 100)">
            {/* Concentric precision diagnostic rings */}
            <circle r="76" stroke="rgba(96,165,250,0.2)" strokeWidth="1" strokeDasharray="4 6" />
            <g className={prefersReducedMotion ? '' : 'animate-orbit-slow'} style={{ transformOrigin: '0px 0px' }}>
              <circle r="58" stroke={primary} strokeOpacity="0.58" strokeWidth="2" strokeDasharray="68 28" />
              <circle cx="58" cy="0" r="4" fill="#93C5FD" />
            </g>
            <g className={prefersReducedMotion ? '' : 'animate-orbit-reverse'} style={{ transformOrigin: '0px 0px' }}>
              <circle r="40" stroke={secondary} strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="40 22" />
            </g>
            {/* Central hexagonal stability core */}
            <polygon points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12" fill="#131932" stroke="#93C5FD" strokeWidth="1.5" />
            <path d="M-8 1L-2 7L9 -6" stroke="#DBEAFE" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
