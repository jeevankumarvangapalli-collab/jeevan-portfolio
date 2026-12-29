import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { MagneticButton } from './ui/MagneticButton';
import { ServiceIllustration } from './ui/ServiceIllustration';
import { ServiceModal } from './ui/ServiceModal';
import { SpotlightCard } from './ui/SpotlightCard';
import { TechIcon3D } from './ui/TechIcon3D';

export function Services({ onEnquire }) {
  const [activeService, setActiveService] = useState(null);

  const handleStartProject = (serviceTitle) => {
    setActiveService(null);
    window.setTimeout(() => {
      onEnquire(serviceTitle);
    }, 80);
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#05060C]/90 py-24 sm:py-28 lg:py-32"
    >
      {/* Atmospheric Purple & Electric-Blue Lighting */}
      <div
        className="pointer-events-none absolute left-[-8%] top-20 h-[480px] w-[480px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45), transparent 72%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-16 right-[-6%] h-[460px] w-[460px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.45), transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Prominent Client-Conversion Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C4B5FD]">
              <span className="h-px w-6 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" aria-hidden="true" />
              Freelance Services
            </div>

            <h2 className="font-editorial text-[clamp(2rem,5vw,3.65rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F5F5FA]">
              LET&apos;S BUILD SOMETHING{' '}
              <span className="text-accent-gradient">EXTRAORDINARY.</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A8AAC2] sm:text-lg">
              Have an idea? Let&apos;s turn it into a powerful digital experience.
            </p>
          </div>

          <MagneticButton
            href="#contact"
            strength={0.22}
            className="hover-sheen group inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(139,92,246,0.68)] transition hover:brightness-110 lg:self-auto"
          >
            Contact Me
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </MagneticButton>
        </motion.div>

        {/* Large Interactive 2-Column Service Cards (8 services = 4 balanced rows) */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-7">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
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
                {/* Custom 3D Illustration Header */}
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  aria-label={`View details for ${service.title}`}
                  className="relative block w-full text-left focus-visible:outline-offset-[-4px]"
                >
                  <ServiceIllustration variant={service.illustration} accent={service.accent} />

                  {/* Faint Oversized Index Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-4 select-none font-editorial text-2xl font-extrabold tracking-widest text-white/30 transition-colors group-hover:text-white/55"
                  >
                    {service.index}
                  </span>

                  {/* Floating 3D Animated Service Icon */}
                  <div className="absolute bottom-4 left-5 z-10">
                    <TechIcon3D
                      name={service.icon}
                      accent={service.accent}
                      size="sm"
                      delay={Math.min((index % 2) * 0.06, 0.12)}
                    />
                  </div>
                </button>

                {/* Card Copy & Conversion Actions */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-xl font-bold tracking-[-0.02em] text-[#F5F5FA] transition-colors group-hover:text-white sm:text-2xl">
                      {service.title}
                    </h3>
                    <span className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[#B8BCD2]">
                      {service.shortTag}
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[#A5A8C0]">
                    {service.description}
                  </p>

                  {/* Relevant Technology Labels */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.09] bg-[#121524]/90 px-2.5 py-1 font-mono text-[10.5px] text-[#D3D6EA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Details + Start a Project */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8DAF0] transition hover:text-[#C4B5FD]"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <MagneticButton
                      type="button"
                      onClick={() => onEnquire(service.title)}
                      strength={0.18}
                      className="hover-sheen inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-10px_rgba(139,92,246,0.6)] transition hover:brightness-110"
                    >
                      Start a Project
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Bottom Client-Conversion Glass CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="glass-panel hairline-top mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:p-8 md:flex-row md:items-center"
        >
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#A78BFA]">
              Direct Collaboration · Worldwide Remote
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
              Not sure which service fits your project best?
            </h3>
            <p className="mt-1.5 max-w-xl text-sm text-[#A5A8C0]">
              Share a quick overview of what you want to build—I&apos;ll reply with honest feedback on scope and realistic next steps.
            </p>
          </div>

          <MagneticButton
            href="#contact"
            strength={0.22}
            className="hover-sheen inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#8B5CF6]/50 bg-gradient-to-r from-[#8B5CF6]/25 to-[#3B82F6]/22 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#A78BFA]/85"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4 text-[#DDD6FE]" aria-hidden="true" />
          </MagneticButton>
        </motion.div>
      </div>

      {/* Accessible Service Details Modal */}
      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onStartProject={handleStartProject}
      />
    </section>
  );
}
