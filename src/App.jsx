import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar, { NAV_ITEMS } from './components/Navbar';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const sectionIds = useMemo(
    () => [...NAV_ITEMS.map((item) => item.id), 'contact'],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const container = mainRef.current;
    if (!container || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray('[data-reveal]');
      revealEls.forEach((el, index) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            delay: (index % 3) * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className="min-h-screen bg-surface text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" ref={mainRef}>
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
