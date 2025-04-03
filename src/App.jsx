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
  // Optional: Add Intersection Observer for animations on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            entry.target.classList.remove('opacity-0'); // Make sure it's visible
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
      }
    );

    // Observe all elements with the 'animated-section' class
    const sections = document.querySelectorAll('.animated-section');
    sections.forEach((section) => observer.observe(section));

    // Cleanup observer on component unmount
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);


  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Each section corresponds to a component */}
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Articles /> {/* Placeholder Section */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
