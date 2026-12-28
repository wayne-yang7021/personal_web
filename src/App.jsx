import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Research from './components/Research';
import Experiments from './components/Experiments';
import Contact from './components/Contact';
import Menu from './components/Menu';

// GSAP loads after the first paint, so it never delays the page itself.
// If it cannot load, the page stays as it is, without scroll motion.
const ScrollMotion = lazy(() => import('./motion/ScrollMotion').catch(() => ({ default: () => null })));

const App = () => {
  const root = useRef(null);
  const [isDepth, setIsDepth] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => setIsReady(true), []);

  useEffect(() => {
    const color = isDepth ? '#140b34' : '#dbe8a2';
    document.querySelector('meta[name="theme-color"]').content = color;
  }, [isDepth]);

  // Some phones held sideways keep a strip beside the page free for the camera. It takes the color of the section on screen.
  useEffect(() => {
    const onScreen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => (isIntersecting ? onScreen.add(target) : onScreen.delete(target)));
      const section = [...onScreen].sort((a, b) => (a.contains(b) ? 1 : -1))[0];
      if (!section) return;
      const style = getComputedStyle(section);
      document.documentElement.style.backgroundColor = style.getPropertyValue(section.matches('.hero') ? '--sky' : '--ground');
    }, { rootMargin: '-50% 0px' });
    root.current.querySelectorAll('.hero, .band, .mountain').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isDepth]);

  const toggleDepth = () => setIsDepth((on) => !on);

  return (
    <div ref={root} className={isDepth ? 'site is-depth' : 'site'}>
      <a className="skip-link" href="#about">Skip to content</a>
      <Menu isDepth={isDepth} onToggleDepth={toggleDepth} />
      <main>
        <Hero isDepth={isDepth} onToggleDepth={toggleDepth} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Experiments />
        <Contact />
      </main>
      {isReady && (
        <Suspense fallback={null}>
          <ScrollMotion scope={root} />
        </Suspense>
      )}
    </div>
  );
};

export default App;
