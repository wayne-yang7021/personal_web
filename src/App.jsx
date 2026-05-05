import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Articles from './components/Articles';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const sections = document.querySelectorAll('.animated-section');
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-dark-bg text-light-text">
      {/* Animated Background Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="bg-blob w-96 h-96 bg-primary/20 rounded-full top-[-10%] left-[-10%] mix-blend-screen"></div>
        <div className="bg-blob w-[30rem] h-[30rem] bg-secondary/10 rounded-full top-[40%] right-[-10%] mix-blend-screen" style={{animationDelay: "2s"}}></div>
        <div className="bg-blob w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full bottom-[-20%] left-[20%] mix-blend-screen" style={{animationDelay: "4s"}}></div>
      </div>

      <Header />
      <main className="flex-grow z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
