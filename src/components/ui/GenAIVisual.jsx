import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const FLOW_PATHS = [
  { id: 'ai-p1', d: 'M 72 68 C 138 68, 152 120, 218 120', dur: '2.8s', begin: '0s', color: '#C084FC' },
  { id: 'ai-p2', d: 'M 72 172 C 138 172, 152 120, 218 120', dur: '3.2s', begin: '0.8s', color: '#60A5FA' },
  { id: 'ai-p3', d: 'M 72 120 L 218 120', dur: '2.5s', begin: '0.4s', color: '#E9D5FF' },
  { id: 'ai-p4', d: 'M 258 120 C 318 120, 336 74, 396 74', dur: '2.9s', begin: '1.1s', color: '#93C5FD' },
  { id: 'ai-p5', d: 'M 258 120 C 318 120, 336 166, 396 166', dur: '3.1s', begin: '1.7s', color: '#A78BFA' },
];

/**
 * Animated Generative AI architecture visual depicting prompt tokens flowing
 * through an LLM reasoning core into API/UI responses.
 */
export function GenAIVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="glass-panel hairline-top relative overflow-hidden rounded-3xl p-5 sm:p-6">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-28 blur-3xl"
        style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full opacity-22 blur-3xl"
        style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#C4B5FD]">
          <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
          Generative AI Flow
        </span>
        <span className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-2.5 py-0.5 font-mono text-[9.5px] text-[#DDD6FE]">
          LLMs · Prompting
        </span>
      </div>

      {/* Neural / Token Pipeline SVG */}
      <div className="relative mt-2 flex h-[220px] w-full items-center justify-center rounded-2xl border border-white/[0.06] bg-[#04050B]/90 sm:h-[240px]">
        <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

        <svg
          viewBox="0 0 470 240"
          className="relative h-full w-full"
          role="img"
          aria-label="Animated Generative AI pipeline showing prompt inputs passing through an LLM core to application outputs"
        >
          <defs>
            <linearGradient id="genai-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id="genai-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(168,85,247,0.45)" />
              <stop offset="55%" stopColor="rgba(59,130,246,0.18)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>

          {/* Pulsing Core Aura */}
          <circle cx="238" cy="120" r="78" fill="url(#genai-halo)" />

          {/* Flowing Bezier Connectors */}
          {FLOW_PATHS.map((fp) => (
            <g key={fp.id}>
              <path
                id={fp.id}
                d={fp.d}
                stroke="url(#genai-line)"
                strokeWidth="1.5"
                fill="none"
              />
              {!prefersReducedMotion ? (
                <circle r="3.4" fill={fp.color}>
                  <animateMotion dur={fp.dur} begin={fp.begin} repeatCount="indefinite">
                    <mpath href={`#${fp.id}`} />
                  </animateMotion>
                </circle>
              ) : null}
            </g>
          ))}

          {/* Left Input Nodes */}
          {[
            { y: 68, label: 'Prompt' },
            { y: 120, label: 'Context' },
            { y: 172, label: 'System' },
          ].map((node) => (
            <g key={node.label} transform={`translate(22, ${node.y - 16})`}>
              <rect width="74" height="32" rx="9" fill="#0E101C" stroke="rgba(167,139,250,0.45)" strokeWidth="1" />
              <text x="37" y="20" textAnchor="middle" fill="#E9D5FF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                {node.label}
              </text>
            </g>
          ))}

          {/* Center Animated LLM Core */}
          <g transform="translate(238, 120)">
            <circle
              r="46"
              fill="none"
              stroke="rgba(167,139,250,0.35)"
              strokeWidth="1"
              strokeDasharray="4 6"
              className={prefersReducedMotion ? '' : 'animate-orbit-slow'}
              style={{ transformOrigin: '0px 0px' }}
            />
            <circle r="32" fill="#130E26" stroke="#A78BFA" strokeWidth="1.6" />
            <circle r="22" fill="rgba(139,92,246,0.2)" stroke="#60A5FA" strokeOpacity="0.6" strokeWidth="1" />
            <text textAnchor="middle" y="-2" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              LLM
            </text>
            <text textAnchor="middle" y="11" fill="#C4B5FD" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
              ENGINE
            </text>
          </g>

          {/* Right Output Nodes */}
          {[
            { y: 74, label: 'API / UI' },
            { y: 166, label: 'Answer' },
          ].map((node) => (
            <g key={node.label} transform={`translate(374, ${node.y - 16})`}>
              <rect width="74" height="32" rx="9" fill="#0B1222" stroke="rgba(96,165,250,0.48)" strokeWidth="1" />
              <text x="37" y="20" textAnchor="middle" fill="#DBEAFE" fontSize="10" fontFamily="JetBrains Mono, monospace">
                {node.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Subtle Shimmering Token Chips */}
        <motion.span
          animate={prefersReducedMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-3 left-3.5 rounded-md border border-white/[0.08] bg-[#0B0D18]/90 px-2 py-0.5 font-mono text-[9px] text-[#C4B5FD]"
        >
          structured_prompt →
        </motion.span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          className="pointer-events-none absolute bottom-3 right-3.5 rounded-md border border-white/[0.08] bg-[#0B0D18]/90 px-2 py-0.5 font-mono text-[9px] text-[#93C5FD]"
        >
          stream_response
        </motion.span>
      </div>

      <div className="relative mt-2 flex items-end justify-between gap-3 border-t border-white/[0.07] pt-4">
        <div>
          <h3 className="font-display text-base font-semibold text-white">
            Intelligent GenAI Experiences
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-[#A1A3B8]">
            Thoughtful prompt engineering, LLM reasoning flows, and practical AI integration built into clean web apps.
          </p>
        </div>
        <span className="shrink-0 font-mono text-[10px] text-[#7D8099]">ai</span>
      </div>
    </div>
  );
}
