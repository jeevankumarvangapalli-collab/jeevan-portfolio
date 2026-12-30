import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ui/ProjectModal';
import { CursorSpotlight } from './components/ui/CursorSpotlight';
import { ScrollProgress } from './components/ui/ScrollProgress';

const AdminPage = lazy(() => import('./components/admin/AdminPage'));

const isAdminPath = () => {
  if (typeof window === 'undefined') return false;
  const clean = window.location.pathname.replace(/\/+$/, '') || '/';
  return clean === '/admin';
};

export default function App() {
  const [onAdminRoute, setOnAdminRoute] = useState(isAdminPath);
  const [selectedService, setSelectedService] = useState(null);
  const [projectContext, setProjectContext] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const onPopState = () => setOnAdminRoute(isAdminPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    setOnAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleServiceEnquire = useCallback(
    (serviceTitle) => {
      setSelectedService(serviceTitle);
      setProjectContext(null);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleProjectEnquire = useCallback(
    (projectTitle) => {
      setActiveProject(null);
      setProjectContext(projectTitle);
      setSelectedService('React Web Applications');
      window.setTimeout(() => {
        scrollToContact();
      }, 120);
    },
    [scrollToContact]
  );

  const handleClearContext = useCallback(() => {
    setSelectedService(null);
    setProjectContext(null);
  }, []);

  if (onAdminRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[#030306] font-mono text-xs text-[#9A9DB8]">
              Loading admin portal…
            </div>
          }
        >
          <AdminPage onBackToPortfolio={navigateHome} />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#030306] text-[#F5F5FA]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        {/* Global Scroll Progress Rail */}
        <ScrollProgress />

        {/* Subtle Desktop Cursor Atmospheric Bloom */}
        <CursorSpotlight />

        {/* Subtle Cinematic Film Grain Overlay */}
        <div
          className="surface-grain pointer-events-none fixed inset-0 z-[2] opacity-80"
          aria-hidden="true"
        />

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects onSelectProject={setActiveProject} />
          <Services onEnquire={handleServiceEnquire} />
          <Experience />
          <Contact
            preselectedService={selectedService}
            projectContext={projectContext}
            onClearContext={handleClearContext}
          />
        </main>

        <Footer />

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onEnquireSimilar={handleProjectEnquire}
        />
      </div>
    </MotionConfig>
  );
}
