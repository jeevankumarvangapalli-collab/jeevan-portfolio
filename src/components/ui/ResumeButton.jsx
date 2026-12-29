import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { SITE_META } from '../../data/portfolioData';

/* global __RESUME_AVAILABLE__ */
const IS_RESUME_AVAILABLE =
  typeof __RESUME_AVAILABLE__ !== 'undefined' ? Boolean(__RESUME_AVAILABLE__) : false;

/**
 * Download Resume action wired cleanly to public/resume.pdf.
 * Uses build-time file detection so missing PDFs never emit 404 console errors
 * or download fake placeholder documents.
 */
export function ResumeButton({
  className = '',
  variant = 'subtle',
}) {
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    if (!showNotice) return undefined;
    const timer = window.setTimeout(() => setShowNotice(false), 5500);
    return () => window.clearTimeout(timer);
  }, [showNotice]);

  const baseStyle =
    variant === 'solid'
      ? 'inline-flex items-center gap-2 rounded-xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/14 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#A78BFA]/80 hover:bg-[#8B5CF6]/24'
      : 'inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-transparent px-5 py-4 text-sm font-medium text-[#D2D5E8] transition hover:border-[#8B5CF6]/55 hover:bg-white/[0.05] hover:text-white';

  if (IS_RESUME_AVAILABLE) {
    return (
      <a
        href={SITE_META.resumePath}
        download={SITE_META.resumeFileName}
        className={`${baseStyle} ${className}`}
      >
        <Download className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
        Download Resume
      </a>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        aria-expanded={showNotice}
        className={`${baseStyle} ${className}`}
      >
        <FileText className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
        Download Resume
      </button>

      <AnimatePresence>
        {showNotice ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="mt-2.5 max-w-xs rounded-xl border border-amber-400/25 bg-[#0D0F1B]/95 px-3.5 py-2.5 text-left font-mono text-[10.5px] leading-relaxed text-amber-100/90 shadow-2xl backdrop-blur-xl sm:absolute sm:left-0 sm:top-full sm:z-30 sm:mt-2 sm:w-72"
          >
            Resume PDF is not uploaded yet. Place your real PDF at{' '}
            <code className="rounded bg-white/10 px-1 py-0.5 text-white">public/resume.pdf</code>{' '}
            and rebuild to activate direct download.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
