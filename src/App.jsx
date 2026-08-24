import React, { useState } from 'react';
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

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Activate entrance animations on scroll
  useScrollReveal();

  return (
    <div style={{ minHeight: '100vh', width: '100%', maxWidth: '100%', overflowX: 'hidden', background: 'var(--ink)', color: 'var(--fg)' }}>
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
      <Footer />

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
