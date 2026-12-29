import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_HIGHLIGHTS, ABOUT_PILLARS, SITE_META } from '../data/portfolioData';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';
import { ResumeButton } from './ui/ResumeButton';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !visualRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        visualRef.current,
        { y: 28 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none absolute left-[-10%] top-20 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Animated Profile Composition */}
          <div className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
            <div ref={visualRef} className="relative">
              {/* Outer slow orbital reticle */}
              <div
                className="animate-orbit-slow pointer-events-none absolute -inset-4 rounded-full border border-dashed border-[#8B5CF6]/20 hidden sm:block"
                aria-hidden="true"
              />
              <div
                className="animate-orbit-reverse pointer-events-none absolute -inset-8 rounded-full border border-white/[0.04] hidden sm:block"
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel hairline-top relative overflow-hidden rounded-3xl p-2.5 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.95)]"
              >
                {/* Portrait Art Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#07080F]">
                  {!imgFailed ? (
                    <img
                      src={SITE_META.aboutImage}
                      alt="Portrait photograph of Vangapalli Jeevan Kumar"
                      width={1086}
                      height={1448}
                      loading="lazy"
                      decoding="async"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#121024] via-[#080910] to-[#0B162C]">
                      <span className="font-editorial text-7xl font-extrabold text-accent-gradient">
                        {SITE_META.shortMark}
                      </span>
                    </div>
                  )}

                  {/* Subtle bottom scrim solely for identity card readability */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#05050A]/90 via-[#05050A]/35 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Corner HUD reticles */}
                  <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-[#A78BFA]/70" aria-hidden="true" />
                  <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-[#60A5FA]/70" aria-hidden="true" />

                  {/* Embedded Identity Card */}
                  <div className="absolute inset-x-3.5 bottom-3.5 rounded-xl border border-white/[0.12] bg-[#07080F]/75 p-4 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-editorial text-base font-bold text-white">
                          {SITE_META.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A78BFA]">
                          Computer Science Engineering
                        </p>
                      </div>
                      <span className="rounded-full border border-[#60A5FA]/35 bg-[#3B82F6]/15 px-2.5 py-1 font-mono text-[9.5px] uppercase text-[#BFDBFE]">
                        Builder
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating glass mini stat pill */}
              <motion.div
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="glass-panel absolute -right-3 top-8 hidden rounded-xl px-4 py-3 shadow-2xl sm:block"
              >
                <p className="font-editorial text-xl font-bold text-accent-gradient">6</p>
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#A0A3B8]">
                  Active Concepts
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="glass-panel absolute -left-4 bottom-28 hidden rounded-xl px-4 py-3 shadow-2xl sm:block"
              >
                <p className="font-editorial text-xl font-bold text-[#93C5FD]">19</p>
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#A0A3B8]">
                  Tech Skills
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right: Editorial Storytelling & Cards */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="About Me"
              title="Where engineering logic meets"
              highlight="visual craft."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-6 space-y-4 text-[15.5px] leading-[1.78] text-[#A8AABF]"
            >
              <p>
                I&apos;m <strong className="font-semibold text-white">Vangapalli Jeevan Kumar</strong>, a
                Computer Science Engineering student focused on software development, Python,
                Generative AI, and emerging technologies.
              </p>
              <p>
                My approach blends structured engineering fundamentals with expressive dark-mode
                design—turning ambitious ideas into responsive React interfaces, clean landing
                pages, and thoughtful digital concepts. Alongside coursework in C and Python, I
                actively explore AI workflows, Supabase backends, and IoT systems.
              </p>
              <div className="pt-2">
                <ResumeButton variant="solid" />
              </div>
            </motion.div>

            {/* 2x2 Glassmorphic Highlights */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.48, delay: idx * 0.08 }}
                >
                  <SpotlightCard maxTilt={3} className="card-surface h-full rounded-2xl p-5 sm:p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E91AC]">
                      {item.label}
                    </span>
                    <h3 className="mt-2 font-display text-[17px] font-semibold text-[#F5F5FA]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A3B8]">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3 Craft Pillars */}
        <div className="mt-20 grid gap-6 border-t border-white/[0.08] pt-10 md:grid-cols-3 md:gap-8">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex gap-4"
            >
              <span className="font-editorial text-2xl font-bold text-[#8B5CF6]/75 transition group-hover:text-[#A78BFA]">
                {pillar.index}
              </span>
              <div>
                <h3 className="text-[16px] font-semibold text-[#F5F5FA]">{pillar.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9DA0B8]">{pillar.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
