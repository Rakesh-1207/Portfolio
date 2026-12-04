import React, { useState, useEffect } from 'react';
import { Download, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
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
      const heroEl = document.getElementById('home');
      const threshold = heroEl
        ? heroEl.offsetHeight * 0.5
        : window.innerHeight * 0.5;
      const scrolled = window.scrollY >= threshold;
      setIsScrolled(scrolled);
      if (!scrolled) {
        setMobileOpen(false);
      }

      const scrollPos = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const elem = document.getElementById(navLinks[i].id);
        if (elem && elem.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -88;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const leftNavIds = new Set(['home', 'about', 'skills']);

  return (
    <nav className={`nav ${isScrolled ? 'is-scrolled' : ''}`} id="site-nav" aria-hidden={!isScrolled}>
      {/* Left Top Corner Group (Desktop: Name + /home, /about, /skills vertically; Mobile: Brand + Theme Toggle) */}
      <div className="nav-left-col">
        <div className="nav-brand-row">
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

          {/* Toggle Theme Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="nav-theme-btn"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        <ul className="nav-corner-links nav-desktop-only">
          {navLinks
            .filter((item) => leftNavIds.has(item.id))
            .map((item) => (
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
        </ul>
      </div>

      {/* Right Top Corner Links (Desktop: remaining links vertically; Mobile: full slide-out drawer) */}
      <ul className={`nav-links ${mobileOpen ? 'is-open' : ''}`}>
        {navLinks.map((item) => (
          <li
            key={item.id}
            className={leftNavIds.has(item.id) ? 'nav-mobile-only' : undefined}
          >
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
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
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
        style={{ display: mobileOpen ? 'flex' : undefined }}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
