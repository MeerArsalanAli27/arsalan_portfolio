import { useState, useEffect, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import ThemeToggle from './components/ThemeToggle';
import PageTransition from './components/PageTransition';

// Eagerly loaded (above-the-fold)
import Hero from './sections/Hero';

// Lazy-loaded sections (below-the-fold)
const About       = lazy(() => import('./sections/About'));
const Projects    = lazy(() => import('./sections/Projects'));
const Skills      = lazy(() => import('./sections/Skills'));
const Process     = lazy(() => import('./sections/Process'));
const Testimonials= lazy(() => import('./sections/Testimonials'));
const Contact     = lazy(() => import('./sections/Contact'));

// Lazy-load the entire 3D stack (Three.js + Drei + R3F)
const LazyCanvas  = lazy(() => import('./components/LazyCanvas'));

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeProjectIndex, setActiveProjectIndex] = useState(-1);
  const [routeKey, setRouteKey] = useState(0); // drives PageTransition
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  };

  // ── Respect prefers-reduced-motion ──
  const prefersReduced = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReduced) {
      // Kill all GSAP animations, fall back to instant states
      gsap.globalTimeline.pause();
      ScrollTrigger.getAll().forEach(t => t.kill());
    }
  }, [prefersReduced]);

  // ── Lenis smooth scroll (lerp: 0.08 = buttery) ──
  useEffect(() => {
    if (prefersReduced) return; // no smooth scroll for reduced motion users

    const lenis = new Lenis({
      lerp: 0.08,           // buttery inertia
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Keep GSAP ScrollTrigger in sync with Lenis
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [prefersReduced]);

  return (
    <>
      {/* ── Noise overlay ── */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* ── Custom cursor (desktop only) ── */}
      <CustomCursor />

      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

      {/* ── Page transition curtain ── */}
      <PageTransition trigger={routeKey} />

      {/* ── Loader ── */}
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      <main className="relative w-full bg-background">
        {/* ── Global fixed 3D canvas — lazy loaded after mount ── */}
        <Suspense fallback={null}>
          <LazyCanvas
            loaded={loaded}
            activeProjectIndex={activeProjectIndex}
          />
        </Suspense>

        {/* ── DOM sections ── */}
        <div className="relative z-10 w-full flex flex-col">
          <Hero loaded={loaded} />
          <Suspense fallback={null}>
            <About />
            <Projects
              activeProjectIndex={activeProjectIndex}
              setActiveProjectIndex={setActiveProjectIndex}
            />
            <Skills />
            <Process />
            <Testimonials />
            <Contact />
          </Suspense>
        </div>
      </main>
    </>
  );
}

export default App;
