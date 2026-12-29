import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, ExternalLink, Github, X } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

const isRealUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url.trim());

export function ProjectModal({ project, onClose, onEnquireSimilar }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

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
  }, [project, onClose]);

  const hasGithub = project ? isRealUrl(project.githubUrl) : false;
  const hasLive = project ? isRealUrl(project.liveUrl) : false;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel hairline-top relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#06070D]/85 text-[#D8DAF0] backdrop-blur-md transition hover:border-white/35 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectVisual
              image={project.image}
              title={project.title}
              accent={project.accent}
              aspectClass="aspect-[16/9]"
              priority
            />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#D4C7FF]">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {project.status}
                </span>
                <span className="font-mono text-xs text-[#9194AE]">{project.subtitle}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-editorial text-2xl font-bold text-white sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-[15.5px] leading-relaxed text-[#ACAEBF]">
                {project.description}
              </p>

              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8E91AC]">
                  Problem Statement
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#CCD0E4]">
                  {project.problem}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8E91AC]">
                  Planned &amp; Core Focus
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.focus.map((item) => (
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

              <div className="mt-6">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8E91AC]">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#131626] px-3 py-1 font-mono text-xs text-[#E0E2F2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-white/[0.08] pt-5">
                {!hasGithub && !hasLive ? (
                  <p className="mb-3.5 text-xs text-[#8C8FA8]">
                    Visuals above are concept previews; no public GitHub repository or live deployment URL is attached to this project yet.
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-3">
                  {hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/14"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      View on GitHub
                    </a>
                  ) : null}

                  {hasLive ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-4 py-2.5 text-xs font-semibold text-[#DBEAFE] transition hover:border-[#60A5FA]/70"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Preview
                    </a>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => onEnquireSimilar(project.title)}
                    className="ml-auto inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                  >
                    Discuss Similar Project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
