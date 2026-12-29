import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { ServiceIllustration } from './ServiceIllustration';

export function ServiceModal({ service, onClose, onStartProject }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!service) return undefined;

    previousFocusRef.current = document.activeElement;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service ? (
        <motion.div
          key="service-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel hairline-top group relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#06070D]/85 text-[#D8DAF0] backdrop-blur-md transition hover:border-white/35 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <ServiceIllustration variant={service.illustration} accent={service.accent} />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-editorial text-sm font-bold text-[#A78BFA]">
                  {service.index}
                </span>
                <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#CBD0E6]">
                  {service.shortTag}
                </span>
              </div>

              <h3
                id="service-modal-title"
                className="mt-3 font-editorial text-2xl font-bold text-white sm:text-3xl"
              >
                {service.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[#ACAEBF]">
                {service.details}
              </p>

              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8E91AC]">
                  Included Focus &amp; Deliverables
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#CCD0E4]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8E91AC]">
                  Relevant Technologies
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#131626] px-3 py-1 font-mono text-xs text-[#E0E2F2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#9295B0]">
                <strong className="font-semibold text-[#D8DAF0]">Best suited for:</strong>{' '}
                {service.idealFor}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-2 py-2 text-xs font-medium text-[#9A9DB8] transition hover:text-white"
                >
                  Close Preview
                </button>
                <button
                  type="button"
                  onClick={() => onStartProject(service.title)}
                  className="hover-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-xs font-semibold text-white shadow-[0_10px_28px_-12px_rgba(139,92,246,0.65)] transition hover:brightness-110"
                >
                  Start a Project
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
