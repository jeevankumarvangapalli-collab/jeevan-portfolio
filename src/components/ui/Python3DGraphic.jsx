import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';

const PythonTwinScene = lazy(() => import('./PythonTwinScene'));

class MiniBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function PythonSVGFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <div
        className="pointer-events-none absolute h-40 w-40 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.5) 0%, rgba(168,85,247,0.45) 55%, transparent 78%)',
        }}
      />
      <svg viewBox="0 0 220 220" className="relative h-44 w-44 drop-shadow-[0_14px_30px_rgba(59,130,246,0.3)]" fill="none">
        <defs>
          <linearGradient id="py-blue" x1="20" y1="20" x2="150" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="py-purple" x1="70" y1="70" x2="200" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="110" rx="88" ry="38" transform="rotate(-24 110 110)" stroke="rgba(167,139,250,0.35)" strokeWidth="1" strokeDasharray="4 6" />
        <path
          d="M108 38C74 38 72 52 72 68V86H112V94H58C44 94 34 106 34 126C34 146 44 156 58 156H72V138C72 121 85 110 104 110H136C148 110 156 101 156 88V62C156 46 142 38 108 38Z"
          fill="url(#py-blue)"
          fillOpacity="0.88"
        />
        <circle cx="94" cy="58" r="6" fill="#0B0D18" />
        <circle cx="94" cy="58" r="2.6" fill="#E0F2FE" />
        <path
          d="M112 182C146 182 148 168 148 152V134H108V126H162C176 126 186 114 186 94C186 74 176 64 162 64H148V82C148 99 135 110 116 110H84C72 110 64 119 64 132V158C64 174 78 182 112 182Z"
          fill="url(#py-purple)"
          fillOpacity="0.88"
        />
        <circle cx="126" cy="162" r="6" fill="#0B0D18" />
        <circle cx="126" cy="162" r="2.6" fill="#F3E8FF" />
      </svg>
    </div>
  );
}

/**
 * Python-inspired 3D interlocking dual-coil graphic inside a glass showcase card.
 * Lazy-loads its Three.js scene chunk only when scrolled into view on desktop
 * and falls back gracefully on mobile, reduced motion, or unsupported GPUs.
 */
export function Python3DGraphic() {
  const containerRef = useRef(null);
  const hoverRef = useRef(false);
  const [mount3D, setMount3D] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [tabActive, setTabActive] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = window.innerWidth >= 768;

    const onVisibilityChange = () => {
      setTabActive(document.visibilityState !== 'hidden');
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting && desktop && !prefersReduced) {
          setMount3D(true);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        hoverRef.current = true;
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
      }}
      className="glass-panel hairline-top relative overflow-hidden rounded-3xl p-5 sm:p-6"
    >
      <div
        className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#93C5FD]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA] animate-subtle-pulse" aria-hidden="true" />
          Python 3D Core
        </span>
        <span className="rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-0.5 font-mono text-[9.5px] text-[#BFDBFE]">
          Scripting · FastAPI · AI
        </span>
      </div>

      <div className="relative mt-2 h-[220px] w-full sm:h-[240px]">
        {mount3D && !contextLost ? (
          <MiniBoundary fallback={<PythonSVGFallback />}>
            <Suspense fallback={<PythonSVGFallback />}>
              <PythonTwinScene
                hoverRef={hoverRef}
                isVisible={isVisible && tabActive}
                onContextLost={() => setContextLost(true)}
              />
            </Suspense>
          </MiniBoundary>
        ) : (
          <PythonSVGFallback />
        )}
      </div>

      <div className="relative mt-2 flex items-end justify-between gap-3 border-t border-white/[0.07] pt-4">
        <div>
          <h3 className="font-display text-base font-semibold text-white">
            Python-Powered Logic
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-[#A1A3B8]">
            Clean scripting, REST API routes with FastAPI, and intelligent data flows powering modern AI prototypes.
          </p>
        </div>
        <span className="shrink-0 font-mono text-[10px] text-[#7D8099]">.py</span>
      </div>
    </div>
  );
}
