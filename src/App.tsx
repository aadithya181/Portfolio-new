import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Experience } from './components/Experience/Experience';
import { Education } from './components/Education/Education';
import { Skills } from './components/Skills/Skills';
import { Projects } from './components/Projects/Projects';
import { Certifications } from './components/Certifications/Certifications';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { ParticleCanvas } from './components/Particles/ParticleCanvas';
import { CustomCursor } from './components/Cursor/CustomCursor';
import { PortfolioChatbot } from './components/Chatbot/PortfolioChatbot';
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop';
import './App.css';

export const App: React.FC = () => {
  // Global scroll reveal watcher
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    // Observe all .reveal elements once DOM is ready
    const observe = () => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    };

    observe();
    // Re-observe if new elements are added (e.g., modals)
    const mutObs = new MutationObserver(observe);
    mutObs.observe(document.body, { childList: true, subtree: true });

    return () => { observer.disconnect(); mutObs.disconnect(); };
  }, []);

  return (
    <div className="app">
      <CustomCursor />
      <ParticleCanvas />
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-h)' }}>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <PortfolioChatbot />
    </div>
  );
};

export default App;
