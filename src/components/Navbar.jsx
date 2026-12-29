import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/portfolioData';
import { MagneticButton } from './ui/MagneticButton';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (window.scrollY < 80) {
        setActiveHref('#home');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        setActiveHref('#contact');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/[0.08] bg-[#04040A]/78 backdrop-blur-2xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: VJK Logo + Vangapalli Jeevan Kumar Branding */}
        <a
          href="#home"
          className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-offset-4 sm:gap-3"
          aria-label="Vangapalli Jeevan Kumar Home"
        >
          <span className="flex h-10 min-w-[44px] items-center justify-center rounded-xl border border-white/[0.16] bg-[#0C0D18]/80 px-2 font-editorial text-[11px] font-bold tracking-[0.04em] shadow-[0_0_24px_-8px_rgba(139,92,246,0.5)] backdrop-blur-md transition group-hover:border-[#A78BFA]/70">
            <span className="text-accent-gradient">{SITE_META.shortMark}</span>
          </span>
          <span className="whitespace-nowrap font-display text-[13.5px] font-semibold tracking-tight text-[#F5F5FA] sm:text-[14.5px]">
            {SITE_META.name}
          </span>
        </a>

        {/* Center: Transparent Dark Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3.5 xl:text-[13.5px] ${
                  isActive ? 'text-white' : 'text-[#A6A9C0] hover:text-white'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-white/[0.1] bg-white/[0.06]"
                  />
                ) : null}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Prominent Hire Me CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <MagneticButton
            href="#contact"
            strength={0.22}
            className="hover-sheen hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_28px_-8px_rgba(139,92,246,0.68)] transition hover:brightness-110 lg:inline-flex"
          >
            Hire Me
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-[#0B0C16]/85 text-[#ECEEF8] backdrop-blur-md transition hover:border-white/30 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/[0.08] bg-[#06070E]/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 pb-6 pt-3 sm:px-8">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-[15px] font-medium transition ${
                      isActive
                        ? 'border border-[#8B5CF6]/25 bg-gradient-to-r from-[#8B5CF6]/16 to-[#3B82F6]/10 text-white'
                        : 'text-[#A6A9C0] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" aria-hidden="true" />
                    ) : null}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={handleNavClick}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Hire Me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
