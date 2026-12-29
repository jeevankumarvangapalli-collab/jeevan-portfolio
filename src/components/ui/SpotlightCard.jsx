import { useRef } from 'react';

/**
 * Glassmorphic interactive card with cursor-tracking radial spotlight
 * and ultra-subtle 3D perspective tilt. Updates CSS variables directly
 * to avoid React re-renders during pointer movement.
 */
export function SpotlightCard({
  children,
  className = '',
  tilt = true,
  maxTilt = 4,
  as: Component = 'article',
  ...props
}) {
  const ref = useRef(null);

  const handlePointerMove = (event) => {
    const el = ref.current;
    if (!el || event.pointerType !== 'mouse') return;

    const rect = el.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;

    el.style.setProperty('--spot-x', `${px}px`);
    el.style.setProperty('--spot-y', `${py}px`);

    if (tilt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rotateY = ((px / rect.width) - 0.5) * maxTilt * 2;
      const rotateX = -((py / rect.height) - 0.5) * maxTilt * 2;
      el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
    }
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (tilt) {
      el.style.transform = '';
    }
  };

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-card ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
