import React, { useState, useEffect } from 'react';
import { useScrollReveal } from './hooks/useScrollReveal';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Achievements from './components/Achievements';
import Education from './components/Education';
import GithubExplore from './components/GithubExplore';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import AdminPage from './components/AdminPage';
import { recordPageVisit } from './utils/portfolioStore';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#/admin'
  );

  // Activate entrance animations on scroll
  useScrollReveal(isAdminRoute);

  useEffect(() => {
    recordPageVisit();

    const handleHashChange = () => {
      setIsAdminRoute(window.location.hash === '#/admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openAdmin = () => {
    window.location.hash = '#/admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeAdmin = () => {
    window.location.hash = '';
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (isAdminRoute) {
    return (
      <div style={{ minHeight: '100vh', width: '100%', background: 'var(--ink)', color: 'var(--fg)' }}>
        <CustomCursor />
        <AdminPage onBack={closeAdmin} />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', width: '100%', background: 'var(--ink)', color: 'var(--fg)' }}>
      {/* Custom Desktop Cursor & Noise Grain & Scroll Progress */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={(proj) => setSelectedProject(proj)} />
        <Achievements />
        <Education />
        <GithubExplore />
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={openAdmin} />

      {/* Back To Top Floating Action */}
      <BackToTop />

      {/* Project Details Modal Popup */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
