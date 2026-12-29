import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clock, Github } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { MagneticButton } from './ui/MagneticButton';
import { ProjectVisual } from './ui/ProjectVisual';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

const isRealUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url.trim());

/**
 * Self-contained GSAP ScrollTrigger parallax frame that attaches only after
 * mounting (avoiding AnimatePresence mode="wait" timing races).
 */
function ParallaxFrame({ children, className = '' }) {
  const frameRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !frameRef.current) return undefined;

    const el = frameRef.current;
    const tween = gsap.fromTo(
      el,
      { scale: 1.045, yPercent: -2.5 },
      {
        scale: 1,
        yPercent: 2.5,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={frameRef} className={className}>
      {children}
    </div>
  );
}

function ProjectStatusBadge({ status }) {
  const inDev = status === 'In Development';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
        inDev
          ? 'border-[#3B82F6]/35 bg-[#3B82F6]/12 text-[#BFDBFE]'
          : 'border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#DDD6FE]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${inDev ? 'bg-[#60A5FA]' : 'bg-[#A78BFA]'}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

function ProjectActions({ project, onSelectProject }) {
  const hasGithub = isRealUrl(project.githubUrl);

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
      <div className="flex flex-wrap items-center gap-3">
        <MagneticButton
          type="button"
          onClick={() => onSelectProject(project)}
          strength={0.18}
          className="hover-sheen group/btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_28px_-12px_rgba(139,92,246,0.65)] transition hover:brightness-110"
        >
          View Project
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            aria-hidden="true"
          />
        </MagneticButton>

        {/* Render GitHub button ONLY when a real repository URL is configured */}
        {hasGithub ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.14] bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#F1F2FC] transition hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/14"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
          </a>
        ) : null}
      </div>

      {!hasGithub ? (
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#7D809B]">
          <Clock className="h-3 w-3" aria-hidden="true" />
          Repo not published yet
        </span>
      ) : null}
    </div>
  );
}

/**
 * Full-width editorial split card for featured bookend projects
 * (01 ScamShield AI and 06 Student Hub) when showing All Projects.
 */
function FeaturedProjectCard({ project, numLabel, reverse = false, onSelectProject }) {
  const isBlue = project.accent === 'blue';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <SpotlightCard
        maxTilt={1.5}
        className="card-surface hairline-top hover-sheen group overflow-hidden rounded-3xl"
      >
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Large Cinematic Preview */}
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`View ${project.title} project details`}
            className={`relative block w-full overflow-hidden text-left focus-visible:outline-offset-[-4px] lg:col-span-7 ${
              reverse ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <ParallaxFrame className="h-full w-full">
              <ProjectVisual
                image={project.image}
                title={project.title}
                accent={project.accent}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
              />
            </ParallaxFrame>

            {/* Subtle horizontal blend toward copy column on desktop */}
            <div
              className={`pointer-events-none absolute inset-y-0 hidden w-24 lg:block ${
                reverse
                  ? 'left-0 bg-gradient-to-r from-[#0A0B14] to-transparent'
                  : 'right-0 bg-gradient-to-l from-[#0A0B14] to-transparent'
              }`}
              aria-hidden="true"
            />

            <span
              className={`pointer-events-none absolute top-4 font-editorial text-sm font-bold tracking-[0.2em] text-white/60 ${
                reverse ? 'left-4' : 'right-4'
              }`}
            >
              {numLabel}
            </span>
          </button>

          {/* Editorial Narrative Column */}
          <div
            className={`relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10 ${
              reverse ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            {/* Subtle corner ambient wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-[0.16] blur-3xl"
              style={{ background: isBlue ? '#3B82F6' : '#8B5CF6' }}
            />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-2.5">
                <ProjectStatusBadge status={project.status} />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8E91AC]">
                  Featured Concept
                </span>
              </div>

              <h3 className="mt-5 font-editorial text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.15rem]">
                {project.title}
              </h3>

              <p className="mt-2 font-mono text-[11.5px] text-[#A8AAC2]">
                {project.subtitle}
              </p>

              <p className="mt-4 text-[15px] leading-[1.72] text-[#B0B2C8]">
                {project.description}
              </p>

              <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#8A8DA8]">
                  Core Problem
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD0E4]">
                  {project.problem}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.1] bg-[#131626]/90 px-2.5 py-1 font-mono text-[10.5px] text-[#D8DAF0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <ProjectActions project={project} onSelectProject={onSelectProject} />
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

/**
 * Large vertical editorial card for 2-column showcase rows and filtered views.
 */
function StandardProjectCard({ project, numLabel, index, onSelectProject }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.52,
        delay: Math.min((index % 2) * 0.08, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <SpotlightCard
        maxTilt={2.2}
        className="card-surface hairline-top hover-sheen group flex h-full flex-col overflow-hidden rounded-3xl"
      >
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={`View ${project.title} project details`}
          className="relative block w-full overflow-hidden text-left focus-visible:outline-offset-[-4px]"
        >
          <ParallaxFrame className="w-full">
            <ProjectVisual
              image={project.image}
              title={project.title}
              accent={project.accent}
              aspectClass="aspect-[16/10]"
            />
          </ParallaxFrame>
          <span className="pointer-events-none absolute right-4 top-4 font-editorial text-sm font-bold tracking-[0.2em] text-white/60">
            {numLabel}
          </span>
        </button>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <ProjectStatusBadge status={project.status} />
            <span className="font-mono text-[10.5px] text-[#8E91AC]">
              {project.subtitle}
            </span>
          </div>

          <h3 className="mt-4 font-editorial text-2xl font-bold tracking-[-0.02em] text-[#F5F5FA] transition-colors group-hover:text-white">
            {project.title}
          </h3>

          <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-[#A8AAC2]">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/[0.09] bg-[#121524]/90 px-2.5 py-1 font-mono text-[10.5px] text-[#D3D6EA]"
              >
                {tech}
              </span>
            ))}
          </div>

          <ProjectActions project={project} onSelectProject={onSelectProject} />
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const isEditorialAll = activeCategory === 'all' && filteredProjects.length === 6;

  const getNumLabel = (projectId) =>
    String(PROJECTS.findIndex((p) => p.id === projectId) + 1).padStart(2, '0');

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#030307] py-24 sm:py-28 lg:py-32"
    >
      {/* Atmospheric Purple & Electric-Blue Lighting */}
      <div
        className="pointer-events-none absolute left-[-6%] top-20 h-[500px] w-[500px] rounded-full opacity-22 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45), transparent 72%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-20 right-[-6%] h-[460px] w-[460px] rounded-full opacity-18 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.45), transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Projects Showcase"
            title="Selected concepts &"
            highlight="digital builds."
            description="Large-format previews of my AI, productivity, and web platform concepts. GitHub links appear automatically only when public repositories are published—no invented URLs or metrics."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex max-w-full flex-wrap gap-1.5 rounded-xl border border-white/[0.09] bg-[#0B0C15]/90 p-1.5 self-start lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected ? 'text-white' : 'text-[#9698AE] hover:text-[#E5E6F2]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-white/[0.12] bg-gradient-to-r from-[#8B5CF6]/30 to-[#3B82F6]/24"
                    />
                  ) : null}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Transition Wrapper */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 space-y-8"
          >
            {isEditorialAll ? (
              <>
                {/* 01 · ScamShield AI — Full-width featured split */}
                <FeaturedProjectCard
                  project={filteredProjects[0]}
                  numLabel={getNumLabel(filteredProjects[0].id)}
                  onSelectProject={onSelectProject}
                />

                {/* 02–05 · Life OS, JobBridge, Student Task Manager, CivicTwin AI */}
                <div className="grid gap-7 md:grid-cols-2 lg:gap-8">
                  {filteredProjects.slice(1, 5).map((project, idx) => (
                    <StandardProjectCard
                      key={project.id}
                      project={project}
                      numLabel={getNumLabel(project.id)}
                      index={idx}
                      onSelectProject={onSelectProject}
                    />
                  ))}
                </div>

                {/* 06 · Student Hub — Reversed full-width bookend split */}
                <FeaturedProjectCard
                  project={filteredProjects[5]}
                  numLabel={getNumLabel(filteredProjects[5].id)}
                  reverse
                  onSelectProject={onSelectProject}
                />
              </>
            ) : (
              <div className="grid gap-7 md:grid-cols-2 lg:gap-8">
                {filteredProjects.map((project, idx) => (
                  <StandardProjectCard
                    key={project.id}
                    project={project}
                    numLabel={getNumLabel(project.id)}
                    index={idx}
                    onSelectProject={onSelectProject}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Subtle transparency footer */}
        <div className="mt-10 flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-[#080A12]/80 px-5 py-4 font-mono text-[11px] text-[#8588A2] sm:flex-row sm:items-center sm:justify-between">
          <span>
            Showing {filteredProjects.length} of {PROJECTS.length} projects · concept visuals represent planned UI direction.
          </span>
          <span className="text-[#A8AAC2]">
            Add real URLs in <code className="text-[#C4B5FD]">src/data/portfolioData.js</code> to enable GitHub &amp; live links.
          </span>
        </div>
      </div>
    </section>
  );
}
