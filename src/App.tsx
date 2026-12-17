import { useCallback, useEffect, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AiWorkflowSection } from './components/AiWorkflowSection';
import { AchievementsSection } from './components/AchievementsSection';
import { LifeBeyondWorkSection } from './components/LifeBeyondWorkSection';
import { ContactSection } from './components/ContactSection';
import { FloatingDock } from './components/FloatingDock';
import { CaseStudyView } from './components/CaseStudyView';

const SECTION_IDS = ['home', 'projects', 'ai-works', 'awards', 'gallery', 'contact'];

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [activeCaseStudy, setActiveCaseStudy] = useState<'muthoot' | 'clean-earth' | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      return;
    }
    const rect = el.getBoundingClientRect();
    const navOffset = window.innerWidth >= 900 ? (110 * window.innerWidth) / 1920 : 84;
    const targetTop = Math.max(0, window.scrollY + rect.top - navOffset);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
    setActiveSection(sectionId);
  }, []);

  useEffect(() => {
    if (activeCaseStudy || showPreloader) return;

    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollMid >= top) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCaseStudy, showPreloader]);

  const handleSelectProject = useCallback((projectId: 'muthoot' | 'clean-earth' | 'apartworld') => {
    if (projectId === 'muthoot' || projectId === 'clean-earth') {
      setActiveCaseStudy(projectId);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  return (
    <div className="portfolio-canvas-root">
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      <div className={`portfolio-page-shell ${activeCaseStudy ? 'is-case-study' : ''}`}>
        <Navbar
          activeSection={activeSection}
          onNavigateSection={scrollToSection}
          onReplayIntro={() => setShowPreloader(true)}
          caseStudyTitle={activeCaseStudy}
          onBackHome={() => {
            setActiveCaseStudy(null);
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        />

        {activeCaseStudy ? (
          <CaseStudyView
            projectId={activeCaseStudy}
            onBack={() => {
              setActiveCaseStudy(null);
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            }}
          />
        ) : (
          <main className="portfolio-canvas" data-node-id="1298:11177">
            <HeroSection onGetInTouch={() => scrollToSection('contact')} />
            <ServicesSection />
            <ProjectsSection onSelectProject={handleSelectProject} />
            <AiWorkflowSection />
            <AchievementsSection />
            <LifeBeyondWorkSection />
            <ContactSection />
          </main>
        )}
      </div>

      {!showPreloader && (
        <FloatingDock
          onScrollToContact={() => {
            if (activeCaseStudy) {
              setActiveCaseStudy(null);
              window.setTimeout(() => scrollToSection('contact'), 80);
            } else {
              scrollToSection('contact');
            }
          }}
        />
      )}
    </div>
  );
}

export default App;
