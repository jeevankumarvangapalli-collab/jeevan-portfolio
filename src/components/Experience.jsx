import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { PortfolioIcon } from './ui/IconMap';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !progressLineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            end: 'bottom 78%',
            scrub: 0.65,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(59,130,246,0.28) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Experience & Journey"
          title="Building momentum"
          highlight="step by step."
          description="An honest vertical timeline of my academic growth, technical milestones, project concepts, and freelance readiness—without inflated agency titles."
          align="center"
        />

        {/* Animated Vertical Timeline */}
        <div className="relative mt-16">
          {/* Base rail (left on mobile, centered on desktop) */}
          <div
            className="absolute bottom-2 left-5 top-2 w-[2px] -translate-x-1/2 bg-white/[0.08] md:left-1/2"
            aria-hidden="true"
          />

          {/* GSAP Scroll-Filled Luminous Progress Spine */}
          <div
            ref={progressLineRef}
            style={{
              transformOrigin: 'top center',
              transform: prefersReducedMotion ? 'scaleY(1)' : 'scaleY(0)',
            }}
            className="absolute bottom-2 left-5 top-2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#A855F7] via-[#8B5CF6] to-[#60A5FA] shadow-[0_0_16px_rgba(139,92,246,0.55)] md:left-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-10 md:space-y-12">
            {EXPERIENCE_TIMELINE.map((item, index) => {
              const isLeft = index % 2 === 0;
              const isBlue = item.accent === 'blue';

              return (
                <li
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
                >
                  {/* Milestone Node Marker */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border bg-[#06070D] shadow-lg md:left-1/2 md:top-7 ${
                      isBlue
                        ? 'border-[#3B82F6]/55 text-[#60A5FA]'
                        : 'border-[#8B5CF6]/55 text-[#C4B5FD]'
                    }`}
                  >
                    <PortfolioIcon name={item.icon} className="h-4 w-4" />
                  </div>

                  {/* Card Column (alternating on md+, indented right on mobile) */}
                  <motion.div
                    initial={{ opacity: 0, x: prefersReducedMotion ? 0 : isLeft ? -24 : 24, y: 14 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-10'
                        : 'md:col-start-2 md:pl-10'
                    }`}
                  >
                    <SpotlightCard
                      maxTilt={2.5}
                      className="card-surface hairline-top rounded-2xl p-6 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A9DB8]">
                          {item.phase}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                            isBlue
                              ? 'border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#BFDBFE]'
                              : 'border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#DDD6FE]'
                          }`}
                        >
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-[#F5F5FA] sm:text-xl">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#A3A6BC]">
                        {item.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-md border border-white/[0.08] bg-[#121523]/85 px-2.5 py-1 font-mono text-[10.5px] text-[#CFD2E4]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
