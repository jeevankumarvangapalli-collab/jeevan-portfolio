import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Subtle ambient lighting aura + delicate precision ring following mouse cursor.
 * Automatically disabled on touch devices and reduced-motion preferences.
 */
export function CursorSpotlight() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const glowX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.5 });
  const glowY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return undefined;

    setEnabled(true);

    const onMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [prefersReducedMotion, mouseX, mouseY, visible]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.35 } }}
        className="h-[520px] w-[520px] rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139,92,246,0.085) 0%, rgba(59,130,246,0.045) 36%, transparent 68%)',
          }}
        />
      </motion.div>
    </div>
  );
}
