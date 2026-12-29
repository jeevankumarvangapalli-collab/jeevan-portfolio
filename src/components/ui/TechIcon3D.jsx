import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PortfolioIcon } from './IconMap';

/**
 * Interactive 3D layered glass medallion for technology icons.
 * Uses pure CSS preserve-3d depth (back bezel, luminous bevel edge,
 * specular sheen, and floating icon plane) so all 19 skill cards render
 * at smooth 60fps without spawning extra WebGL contexts.
 */
export function TechIcon3D({
  name,
  accent = 'purple',
  size = 'md',
  animateOnScroll = true,
  delay = 0,
}) {
  const wrapRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isBlue = accent === 'blue';

  const dimensions =
    size === 'sm'
      ? 'h-10 w-10 rounded-xl'
      : 'h-12 w-12 rounded-2xl';
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    const rx = (-ny * 26).toFixed(2);
    const ry = (nx * 26).toFixed(2);
    wrapRef.current.style.transform = `perspective(520px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.06)`;
  };

  const handlePointerLeave = () => {
    if (!wrapRef.current) return;
    wrapRef.current.style.transform = '';
  };

  const content = (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transformStyle: 'preserve-3d' }}
      className={`relative ${dimensions} shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:perspective(520px)_rotateX(10deg)_rotateY(-12deg)_translateY(-2px)]`}
    >
      {/* Back 3D extruded shadow plate */}
      <span
        aria-hidden="true"
        style={{ transform: 'translateZ(-8px) translateY(3px)' }}
        className={`absolute inset-0 rounded-[inherit] blur-[1px] ${
          isBlue
            ? 'bg-gradient-to-br from-[#1D4ED8]/70 to-[#0B122A]'
            : 'bg-gradient-to-br from-[#6D28D9]/70 to-[#140D2A]'
        }`}
      />

      {/* Mid bevel rim lighting layer */}
      <span
        aria-hidden="true"
        style={{ transform: 'translateZ(-2px)' }}
        className={`absolute inset-0 rounded-[inherit] border ${
          isBlue
            ? 'border-[#60A5FA]/45 bg-gradient-to-br from-[#1E3A8A]/85 via-[#0E162E] to-[#080B18] shadow-[0_10px_24px_-10px_rgba(59,130,246,0.55)]'
            : 'border-[#A78BFA]/45 bg-gradient-to-br from-[#4C1D95]/80 via-[#14102A] to-[#090814] shadow-[0_10px_24px_-10px_rgba(139,92,246,0.55)]'
        }`}
      />

      {/* Top specular glass gloss */}
      <span
        aria-hidden="true"
        style={{ transform: 'translateZ(4px)' }}
        className="pointer-events-none absolute inset-[1px] rounded-[inherit] bg-gradient-to-b from-white/[0.16] via-transparent to-transparent"
      />

      {/* Elevated floating icon plane */}
      <span
        style={{ transform: 'translateZ(14px)' }}
        className={`relative flex h-full w-full items-center justify-center ${
          isBlue ? 'text-[#93C5FD]' : 'text-[#DDD6FE]'
        }`}
      >
        <PortfolioIcon name={name} className={`${iconSize} drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]`} />
      </span>
    </div>
  );

  if (!animateOnScroll || prefersReducedMotion) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.72, rotateY: -22 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 20,
        delay,
      }}
      className="shrink-0"
    >
      {content}
    </motion.div>
  );
}
