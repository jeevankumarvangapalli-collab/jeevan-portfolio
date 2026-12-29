import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Tactile spring-physics magnetic CTA wrapper.
 * Automatically relaxes into a standard button on touch devices or reduced motion.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.24,
  href,
  type = 'button',
  onClick,
  ariaLabel,
  ...rest
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const sharedProps = {
    ref,
    style: prefersReducedMotion ? undefined : { x, y },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    className,
    'aria-label': ariaLabel,
    ...rest,
  };

  if (href) {
    return (
      <motion.a href={href} onClick={onClick} {...sharedProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} {...sharedProps}>
      {children}
    </motion.button>
  );
}
