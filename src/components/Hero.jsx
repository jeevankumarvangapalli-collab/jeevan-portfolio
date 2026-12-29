import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Cpu, Sparkles, Terminal } from 'lucide-react';
import { SITE_META } from '../data/portfolioData';
import { Hero3DFallback } from './ui/Hero3DFallback';
import { MagneticButton } from './ui/MagneticButton';
import { ParticlesField } from './ui/ParticlesField';
import { ResumeButton } from './ui/ResumeButton';

gsap.registerPlugin(ScrollTrigger);

const Hero3DScene = lazy(() => import('./ui/Hero3DScene'));

export function Hero() {
  const sectionRef = useRef(null);
  const titleWrapRef = useRef(null);
  const orbWrapRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [enable3D, setEnable3D] = useState(false);
  const [profileFailed, setProfileFailed] = useState(false);

  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktopOrLargeTablet = window.innerWidth >= 768;
      setEnable3D(!reduced && isDesktopOrLargeTablet);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (titleWrapRef.current) {
        gsap.to(titleWrapRef.current, {
          yPercent: -14,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }

      if (orbWrapRef.current) {
        gsap.to(orbWrapRef.current, {
          yPercent: 16,
          scale: 0.93,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#030306] pt-24 pb-7 sm:pt-28"
    >
      {/* Background: Subtle Purple & Soft Blue Atmospheric Gradients */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 72% 44%, rgba(124,58,237,0.24), transparent 68%), radial-gradient(ellipse 46% 42% at 22% 24%, rgba(109,40,217,0.16), transparent 68%), radial-gradient(ellipse 44% 40% at 86% 68%, rgba(59,130,246,0.15), transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Fine Grid Pattern */}
      <div
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_42%,black,transparent)]"
        aria-hidden="true"
      />

      {/* Tiny Stars & Drifting Particles */}
      <div className="pointer-events-none absolute inset-0 opacity-90" aria-hidden="true">
        <ParticlesField />
      </div>

      {/* Balanced Hero Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* HERO LEFT SIDE */}
        <div ref={titleWrapRef} className="order-2 lg:order-1 lg:col-span-6 xl:col-span-7">
          {/* Freelance Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#8B5CF6]/30 bg-[#0D0A1A]/75 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#60A5FA] animate-subtle-pulse" aria-hidden="true" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#DDD6FE]">
              {SITE_META.availability}
            </span>
          </motion.div>

          {/* Elegant Family Name Element */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.03, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2 flex items-center gap-3"
          >
            <span
              className="h-px w-8 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.42em] text-[#C4B5FD]/90 sm:text-xs">
              {SITE_META.familyName}
            </span>
          </motion.div>

          {/* Primary Hero Name: JEEVAN KUMAR */}
          <h1 className="m-0">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.82, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial block text-[clamp(3.6rem,12vw,8.9rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-hero-metallic"
              >
                {SITE_META.firstName}
              </motion.span>
            </span>

            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial mt-1 block text-[clamp(2.2rem,6vw,4.35rem)] font-bold leading-[0.95] tracking-[0.14em] text-outline-subtle sm:mt-1.5"
            >
              {SITE_META.lastName}
            </motion.span>
          </h1>

          {/* Profile Photo + Introduction + Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex items-center gap-4 sm:gap-5"
          >
            <div className="relative h-[88px] w-[66px] shrink-0 rounded-2xl bg-gradient-to-br from-[#A855F7]/75 via-white/15 to-[#3B82F6]/75 p-[1.5px] shadow-[0_14px_34px_-12px_rgba(139,92,246,0.55)] sm:h-[100px] sm:w-[75px]">
              <div className="h-full w-full overflow-hidden rounded-[14.5px] bg-[#0B0C14]">
                {!profileFailed ? (
                  <img
                    src={SITE_META.profileImage}
                    alt={`Portrait of ${SITE_META.name}`}
                    width={75}
                    height={100}
                    loading="eager"
                    decoding="async"
                    onError={() => setProfileFailed(true)}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-editorial text-xs font-bold text-accent-gradient">
                    {SITE_META.shortMark}
                  </div>
                )}
              </div>
            </div>

            <div className="min-w-0">
              <p className="font-mono text-xs tracking-wide text-[#C4B5FD] sm:text-[13.5px]">
                Hello, I&apos;m {SITE_META.name}.
              </p>
              <p className="mt-1.5 font-display text-base font-semibold leading-snug tracking-[-0.01em] text-[#F1F2FC] sm:text-xl lg:text-[21px]">
                {SITE_META.tagline}
              </p>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-[#A8AAC2] sm:text-[17px]"
          >
            {SITE_META.heroSummary}
          </motion.p>

          {/* Two Action Buttons: Hire Me & Explore My Work */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#contact"
              strength={0.25}
              className="hover-sheen group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#3B82F6] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(139,92,246,0.7)] transition hover:brightness-110"
            >
              Hire Me
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              href="#projects"
              strength={0.2}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.15] bg-[#0B0C16]/75 px-6 py-4 text-sm font-semibold text-[#F5F5FA] backdrop-blur-md transition hover:border-[#8B5CF6]/60 hover:bg-[#14172A]"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            </MagneticButton>

            <ResumeButton />
          </motion.div>

          {/* Bottom Information Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.54 }}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.09] pt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#8E91AC]"
          >
            <span>CSE Student</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
            <span>Python &amp; Generative AI</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#60A5FA]" aria-hidden="true" />
            <span>{SITE_META.location}</span>
          </motion.div>
        </div>

        {/* HERO RIGHT SIDE: Interactive Glossy Purple R3F 3D Object + Floating Tech Cards */}
        <div
          ref={orbWrapRef}
          className="relative order-1 mx-auto h-[310px] w-full max-w-[460px] sm:h-[420px] lg:order-2 lg:col-span-6 lg:h-[560px] lg:max-w-none xl:col-span-5"
        >
          {/* Soft purple & electric-blue ambient glow behind 3D sculpture */}
          <div
            className="pointer-events-none absolute inset-4 rounded-full opacity-65 blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 46% 42%, rgba(147,51,234,0.42), rgba(59,130,246,0.24) 52%, transparent 74%)',
            }}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full w-full"
          >
            {enable3D ? (
              <Suspense fallback={<Hero3DFallback />}>
                <Hero3DScene />
              </Suspense>
            ) : (
              <Hero3DFallback />
            )}
          </motion.div>

          {/* Floating Technology Card 1: AI & Creative Dev */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute left-1 top-3 z-10 flex items-center gap-2.5 rounded-xl px-3 py-2 shadow-2xl sm:left-0 sm:top-10 sm:px-3.5 sm:py-2.5 lg:-left-6 lg:top-14"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/20 text-[#D8B4FE]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="leading-tight whitespace-nowrap">
              <p className="font-display text-[11px] font-semibold text-white sm:text-xs">
                AI &amp; Creative Dev
              </p>
              <p className="font-mono text-[9px] text-[#A2A5C0] sm:text-[9.5px]">
                Generative AI &amp; LLMs
              </p>
            </div>
          </motion.div>

          {/* Floating Technology Card 2: Python · GenAI */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 6.6, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
            className="glass-panel absolute right-1 top-3 z-10 hidden items-center gap-2.5 rounded-xl px-3 py-2 shadow-2xl sm:flex sm:right-2 sm:top-10 sm:px-3.5 sm:py-2.5 lg:-right-2 lg:top-20"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#6366F1]/20 text-[#C4B5FD]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="leading-tight whitespace-nowrap">
              <p className="font-display text-[11px] font-semibold text-white sm:text-xs">
                Python · FastAPI
              </p>
              <p className="font-mono text-[9px] text-[#A2A5C0] sm:text-[9.5px]">
                Backend &amp; Automation
              </p>
            </div>
          </motion.div>

          {/* Floating Technology Card 3: React · Three.js */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            className="glass-panel absolute bottom-3 right-1 z-10 flex items-center gap-2.5 rounded-xl px-3 py-2 shadow-2xl sm:bottom-10 sm:right-0 sm:px-3.5 sm:py-2.5 lg:-right-2 lg:bottom-20"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#3B82F6]/20 text-[#93C5FD]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="leading-tight whitespace-nowrap">
              <p className="font-display text-[11px] font-semibold text-white sm:text-xs">
                React · Three.js
              </p>
              <p className="font-mono text-[9px] text-[#A2A5C0] sm:text-[9.5px]">
                Interactive 3D UI
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="relative z-10 mx-auto mt-5 flex flex-col items-center gap-2"
      >
        <a
          href="#about"
          className="group flex flex-col items-center gap-2 text-[#8E91AC] transition hover:text-white"
          aria-label="Scroll to About section"
        >
          <span className="font-mono text-[9.5px] uppercase tracking-[0.28em]">Scroll</span>
          <span className="relative h-9 w-[1.5px] overflow-hidden rounded-full bg-white/15">
            <span className="animate-scroll-beam absolute inset-x-0 top-0 h-4 rounded-full bg-gradient-to-b from-[#A78BFA] to-[#60A5FA]" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
