import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: '/home' },
    { id: 'about', label: '/about' },
    { id: 'skills', label: '/skills' },
    { id: 'projects', label: '/projects' },
    { id: 'achievements', label: '/certifications' },
    { id: 'education', label: '/education' },
    { id: 'contact', label: '/contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const elem = document.getElementById(navLinks[i].id);
        if (elem && elem.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -72;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`nav ${isScrolled ? 'is-scrolled' : ''}`} id="site-nav">
      {/* Brand / Logo */}
      <a
        href="#home"
        onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
        className="nav-logo"
      >
        <div className="nav-logo-mark">
          <i className="dot" />
        </div>
        RAKESH S
      </a>

      {/* Desktop Links */}
      <ul className={`nav-links ${mobileOpen ? 'is-open' : ''}`}>
        {navLinks.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
        <li>
          <a
            href="/Rakesh_S_Resume.pdf"
            download="Rakesh_S_Resume.pdf"
            className="nav-cta"
          >
            Let's talk →
          </a>
        </li>
      </ul>

      {/* Mobile Menu Hamburger */}
      <button
        className="nav-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
