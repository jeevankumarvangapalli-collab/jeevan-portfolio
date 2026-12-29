import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CONSTELLATION_NODES, SKILLS } from '../../data/portfolioData';
import { TechIcon3D } from './TechIcon3D';

/**
 * Interactive technology constellation linking Programming, Python,
 * FastAPI, Generative AI, LLMs, Web Development, and Tools.
 * Contains zero invented percentages or numeric skill ratings.
 */
export function SkillConstellation({ onSelectSkill }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState('python');

  const nodeMap = useMemo(() => {
    const map = {};
    CONSTELLATION_NODES.forEach((n) => {
      map[n.id] = n;
    });
    return map;
  }, []);

  const skillMetaMap = useMemo(() => {
    const map = {};
    SKILLS.forEach((s) => {
      map[s.id] = s;
    });
    return map;
  }, []);

  const edges = useMemo(() => {
    const seen = new Set();
    const list = [];
    CONSTELLATION_NODES.forEach((node) => {
      node.connections.forEach((targetId) => {
        const key = [node.id, targetId].sort().join('--');
        if (!seen.has(key) && nodeMap[targetId]) {
          seen.add(key);
          list.push({ id: key, a: node, b: nodeMap[targetId] });
        }
      });
    });
    return list;
  }, [nodeMap]);

  const activeNode = nodeMap[activeId] || CONSTELLATION_NODES[0];
  const activeSkill = skillMetaMap[activeNode.id] || SKILLS[0];
  const connectedNodes = useMemo(
    () => activeNode.connections.map((id) => nodeMap[id]).filter(Boolean),
    [activeNode, nodeMap]
  );
  const connectedSet = useMemo(
    () => new Set([activeNode.id, ...activeNode.connections]),
    [activeNode]
  );

  const handleActivate = (nodeId) => {
    setActiveId(nodeId);
    if (onSelectSkill) onSelectSkill(nodeId);
  };

  return (
    <div className="glass-panel hairline-top mt-10 overflow-hidden rounded-3xl p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9A9DB8]">
          <span className="h-2 w-2 rounded-full bg-[#8B5CF6] animate-subtle-pulse" aria-hidden="true" />
          Interactive Technology Connections
        </div>
        <span className="font-mono text-[10.5px] text-[#7A7D96]">
          Hover or select any node to trace links across the stack
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#04050A]">
        <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <svg
          viewBox="0 0 1000 426"
          className="relative h-auto min-h-[210px] w-full"
          role="img"
          aria-label="Interactive network connecting Programming, AI and GenAI, Web Development, and Tools"
        >
          <defs>
            <linearGradient id="edge-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
            <radialGradient id="cluster-purple" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(139,92,246,0.22)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <radialGradient id="cluster-blue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(59,130,246,0.18)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>

          <circle cx="215" cy="215" r="185" fill="url(#cluster-purple)" />
          <circle cx="520" cy="215" r="180" fill="url(#cluster-blue)" />
          <circle cx="805" cy="195" r="180" fill="url(#cluster-purple)" />

          <text x="200" y="406" textAnchor="middle" fill="rgba(196,181,253,0.42)" fontSize="10.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            WEB &amp; TOOLS
          </text>
          <text x="530" y="406" textAnchor="middle" fill="rgba(147,197,253,0.42)" fontSize="10.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            PROGRAMMING &amp; APIS
          </text>
          <text x="820" y="406" textAnchor="middle" fill="rgba(196,181,253,0.42)" fontSize="10.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            AI &amp; GENAI
          </text>

          {edges.map(({ id, a, b }) => {
            const isHighlighted = a.id === activeNode.id || b.id === activeNode.id;
            const pathD = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
            return (
              <g key={id}>
                <path
                  id={`edge-${id}`}
                  d={pathD}
                  stroke={isHighlighted ? 'url(#edge-glow)' : 'rgba(255,255,255,0.11)'}
                  strokeWidth={isHighlighted ? 2.2 : 1}
                  strokeOpacity={isHighlighted ? 0.94 : 0.4}
                  className="transition-all duration-300"
                />
                {isHighlighted && !prefersReducedMotion ? (
                  <circle r="3.1" fill="#F3E8FF">
                    <animateMotion dur="2.1s" repeatCount="indefinite">
                      <mpath href={`#edge-${id}`} />
                    </animateMotion>
                  </circle>
                ) : null}
              </g>
            );
          })}

          {CONSTELLATION_NODES.map((node) => {
            const isActive = node.id === activeNode.id;
            const isConnected = connectedSet.has(node.id);
            const nodeColor = node.accent === 'blue' ? '#60A5FA' : '#A78BFA';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => handleActivate(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleActivate(node.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${node.name} connection node`}
                style={{ cursor: 'pointer', outline: 'none' }}
                className="transition-opacity duration-300"
                opacity={isConnected ? 1 : 0.34}
              >
                {isActive ? (
                  <circle
                    r="27"
                    fill="none"
                    stroke={nodeColor}
                    strokeWidth="1.2"
                    strokeOpacity="0.6"
                    strokeDasharray="3 4"
                  />
                ) : null}
                <circle
                  r={isActive ? 18 : 12.5}
                  fill={isActive ? '#17142B' : '#0B0D16'}
                  stroke={isActive ? nodeColor : isConnected ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.18)'}
                  strokeWidth={isActive ? 2 : 1.1}
                />
                <circle r={isActive ? 5 : 3.2} fill={nodeColor} />

                <g transform="translate(0, 30)">
                  <rect
                    x="-48"
                    y="-10"
                    width="96"
                    height="20"
                    rx="6"
                    fill={isActive ? 'rgba(22,18,42,0.96)' : 'rgba(9,10,16,0.9)'}
                    stroke={isActive ? nodeColor : 'rgba(255,255,255,0.1)'}
                    strokeWidth="0.85"
                  />
                  <text
                    textAnchor="middle"
                    y="3.5"
                    fill={isActive ? '#FFFFFF' : '#CBD0E6'}
                    fontSize="9.5"
                    fontFamily="Space Grotesk, sans-serif"
                    fontWeight={isActive ? '600' : '500'}
                  >
                    {node.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Qualitative Readout & Connected Node Jump Buttons */}
      <motion.div
        key={activeSkill.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="mt-4 flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-[#090B12]/90 p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-start gap-3.5 sm:items-center">
          <TechIcon3D
            name={activeSkill.icon}
            accent={activeSkill.accent}
            size="sm"
            animateOnScroll={false}
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-semibold text-white">
                {activeSkill.name}
              </h3>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
                {activeSkill.categoryLabel}
              </span>
              <span className="rounded-full border border-[#60A5FA]/25 bg-[#3B82F6]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#BFDBFE]">
                {activeSkill.stage}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A3B8] sm:text-[13px]">
              {activeSkill.context}
            </p>
          </div>
        </div>

        {/* Clickable Connected Skills */}
        <div className="flex flex-wrap items-center gap-1.5 sm:max-w-[260px] sm:justify-end">
          {connectedNodes.map((conn) => (
            <button
              key={conn.id}
              type="button"
              onClick={() => handleActivate(conn.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#C8CADB] transition hover:border-[#8B5CF6]/55 hover:bg-[#8B5CF6]/12 hover:text-white"
            >
              <ArrowRight className="h-2.5 w-2.5 text-[#A78BFA]" aria-hidden="true" />
              {conn.name}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
