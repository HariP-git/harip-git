import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ProfileFlipCard } from './components/ProfileFlipCard';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { QuickOverview } from './components/QuickOverview';
import { Footer } from './components/Footer';

export function App() {
  const sectionIds = useMemo(
    () => PORTFOLIO_DATA.navigation.map((n) => n.id),
    []
  );
  const { activeSection, scrollToSection } = useActiveSection(sectionIds, 'home');
  const [isDark, setIsDark] = useState(false);
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F6FC] text-[#25213D] transition-colors duration-300 dark:bg-[#130F26] dark:text-[#F5F3FF]">
      <CustomCursor />

      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {/* Three-Column Desktop Layout, Responsive Tablet & Mobile */}
      <div className="mx-auto max-w-[1480px] px-4 pb-10 pt-[92px] sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* LEFT COLUMN: Interactive 3D Flip Profile Card */}
          <div className="w-full shrink-0 lg:sticky lg:top-[88px] lg:w-[285px] xl:w-[300px]">
            <ProfileFlipCard />
          </div>

          {/* CENTER COLUMN: Main Portfolio Content (All 9 Sections) */}
          <main className="min-w-0 flex-1 space-y-6">
            <Hero onExploreProjects={() => scrollToSection('projects')} />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Education />
            <Resume />
            <Contact />
          </main>

          {/* RIGHT COLUMN: Quick Overview Sidebar (Independently scrollable on desktop; below main content on tablet/mobile) */}
          <div className="w-full shrink-0 lg:hidden xl:sticky xl:top-[88px] xl:block xl:max-h-[calc(100vh-104px)] xl:w-[298px] xl:overflow-y-auto xl:overscroll-contain xl:pr-1.5">
            <QuickOverview
              onGetInTouch={() => scrollToSection('contact')}
              onJumpToSection={scrollToSection}
            />
          </div>
        </div>

        {/* Tablet Right Sidebar placement (lg only where xl:block isn't active yet) */}
        <div className="mt-6 hidden lg:block xl:hidden">
          <QuickOverview
            onGetInTouch={() => scrollToSection('contact')}
            onJumpToSection={scrollToSection}
          />
        </div>
      </div>

      <Footer onBackToTop={handleBackToTop} />

      {/* Floating Back-to-Top Button */}
      <AnimatePresence>
        {showFloatingTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            className="fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] text-white shadow-[0_10px_24px_rgba(118,83,214,0.42)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A68BEF]"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
