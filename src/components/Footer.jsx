import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/portfolioData';
import { MagneticButton } from './ui/MagneticButton';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#030306]">
      {/* Monumental faint editorial watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center"
      >
        <p className="font-editorial -mb-8 pt-6 text-[clamp(4.2rem,19vw,15rem)] font-extrabold leading-[0.82] tracking-[-0.05em] text-white/[0.025]">
          {SITE_META.firstName}
        </p>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-4 sm:px-8">
        <div className="flex flex-col gap-8 border-t border-white/[0.07] pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 min-w-[40px] items-center justify-center rounded-lg border border-white/14 bg-[#0C0E18] px-2 font-editorial text-[10.5px] font-bold tracking-[0.04em]">
                <span className="text-accent-gradient">{SITE_META.shortMark}</span>
              </span>
              <span className="font-display text-sm font-semibold text-[#F5F5FA]">
                {SITE_META.name}
              </span>
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#888BA4]">
              {SITE_META.tagline}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 font-mono text-[10.5px] text-[#93C5FD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" aria-hidden="true" />
              Available for freelance projects
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-[#9FA2BC] transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <MagneticButton
            type="button"
            onClick={scrollToTop}
            strength={0.28}
            ariaLabel="Back to top"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/14 bg-[#0B0D16] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#D8DAF0] transition hover:border-[#8B5CF6]/65 hover:text-white md:self-auto"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
          </MagneticButton>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#73768E] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_META.name}. All rights reserved.
          </p>
          <p className="font-mono text-[10.5px]">
            {SITE_META.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
