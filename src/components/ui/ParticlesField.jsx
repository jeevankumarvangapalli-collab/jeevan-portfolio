import { useEffect, useRef } from 'react';

/**
 * Lightweight ambient starfield & connected particle dust canvas.
 * Pauses automatically when scrolled out of view and respects reduced motion.
 */
export function ParticlesField({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    let isVisible = true;
    let tabActive = document.visibilityState !== 'hidden';
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const isMobile = window.innerWidth < 768;
    const particleCount = prefersReducedMotion ? (isMobile ? 20 : 34) : isMobile ? 32 : 58;
    const starCount = isMobile ? 48 : 96;

    const particles = [];
    const stars = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    for (let i = 0; i < starCount; i += 1) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.15 + 0.35,
        baseAlpha: Math.random() * 0.45 + 0.14,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.006,
        color: i % 5 === 0 ? '147, 197, 253' : i % 4 === 0 ? '196, 181, 253' : '240, 242, 255',
      });
    }

    for (let i = 0; i < particleCount; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.5 + 0.65,
        hue: i % 3 === 0 ? '96, 165, 250' : i % 2 === 0 ? '167, 139, 250' : '226, 232, 240',
        alpha: Math.random() * 0.5 + 0.24,
      });
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Tiny twinkling background stars
      for (let s = 0; s < stars.length; s += 1) {
        const star = stars[s];
        if (!prefersReducedMotion) {
          star.phase += star.speed;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(star.phase);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${(star.baseAlpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      // Drifting particles with delicate connecting lines
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 1) {
              p.x -= (dx / dist) * 0.2;
              p.y -= (dy / dist) * 0.2;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          const maxDist = isMobile ? 86 : 118;
          if (dSq < maxDist * maxDist) {
            const dist = Math.sqrt(dSq);
            const opacity = (1 - dist / maxDist) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      if (!isVisible || !tabActive) {
        rafId = null;
        return;
      }
      drawFrame();
      rafId = window.requestAnimationFrame(loop);
    };

    const resumeIfReady = () => {
      if (isVisible && tabActive && !prefersReducedMotion && rafId === null) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    drawFrame();
    resumeIfReady();

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      tabActive = document.visibilityState !== 'hidden';
      resumeIfReady();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        resumeIfReady();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
