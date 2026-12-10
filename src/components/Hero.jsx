import React, { useEffect, useState } from 'react';
import { recordResumeDownload } from '../utils/portfolioStore';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  const marqueeItems = [
    'INFORMATION TECHNOLOGY',
    'JAVA & SPRING BOOT',
    'REACT.JS & VITE',
    'PYTHON',
    'REST APIs',
    'CYBERSECURITY',
    'MYSQL & MONGO DB',
    'FRONTEND DESIGN',
    'DATA STRUCTURES',
    'GIT & GITHUB'
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -72;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-wrap" style={{ position: 'relative', background: 'var(--ink)', overflow: 'hidden' }}>
      {/* Background Bleed Portrait Image (Parallax Zoom Entrance Animation as in rafaelkurosawa.com) */}
      <div
        className="hero-image-container"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '54%',
          maxWidth: '850px',
          height: '100%',
          zIndex: 0,
          overflow: 'hidden'
        }}
      >
        <img
          src="/rakesh.jpg"
          alt="Rakesh S"
          className="hero-portrait-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 55%',
            filter: 'grayscale(100%) contrast(1.08) brightness(0.95)',
            transform: `translateY(${scrollY * 0.22}px) scale(${1 + scrollY * 0.00035})`
          }}
        />
      </div>

      {/* Dark Gradient Veil Overlay - Left side text readability */}
      <div
        className="hero-veil"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: 'var(--veil-gradient)'
        }}
      />



      {/* Right Vertical Location Label */}
      <div
        style={{
          position: 'absolute',
          right: 'clamp(20px, 4vw, 48px)',
          top: '42%',
          transform: 'rotate(90deg) translateY(-50%)',
          transformOrigin: 'right center',
          fontFamily: 'var(--display)',
          fontSize: '10px',
          fontWeight: 800,
          letterSpacing: '0.4em',
          textTransform: 'uppercase',
          color: 'var(--fg-4)',
          zIndex: 2,
          pointerEvents: 'none',
          whiteSpace: 'nowrap'
        }}
      >
        TAMIL NADU · INDIA · 2026
      </div>

      {/* Main Hero Container */}
      <div
        className="container hero-container"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          paddingTop: 'calc(var(--nav-h) + 20px)',
          paddingBottom: 'clamp(60px, 10vh, 100px)',
          position: 'relative',
          zIndex: 2
        }}
      >
        <div className="hero-top-group">
          {/* Hero Headlines: Main Name ("RAKESH S"), Yellow Degree ("BACHELOR OF TECHNOLOGY"), & Subtag */}
          <div className="hero-headline-group" style={{ marginBottom: 'clamp(84px, 11vh, 130px)' }}>
          <h1
            className="h-display h-xl"
            style={{
              fontSize: 'clamp(56px, 12.5vw, 140px)',
              lineHeight: 0.88,
              letterSpacing: '-0.03em',
              margin: 0,
              color: 'var(--fg)'
            }}
          >
            RAKESH S
          </h1>

          <span
            style={{
              display: 'block',
              fontFamily: 'var(--display)',
              fontSize: 'clamp(9.5px, 1vw, 12px)',
              fontWeight: 800,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--acc)',
              marginTop: '14px',
              marginBottom: '8px'
            }}
          >
            BACHELOR OF TECHNOLOGY
          </span>

          {/* Subtag line with bar indicator ("INFORMATION TECHNOLOGY · DREAMER") */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
            <span style={{ width: '22px', height: '2px', background: 'var(--acc)' }} />
            <p
              style={{
                fontFamily: 'var(--display)',
                fontWeight: 800,
                fontSize: 'clamp(9.5px, 0.95vw, 11.5px)',
                letterSpacing: '0.08em',
                color: 'var(--fg)',
                textTransform: 'uppercase',
                margin: 0
              }}
            >
              INFORMATION TECHNOLOGY · <b style={{ color: 'var(--acc)' }}>DREAMER</b>
            </p>
          </div>
        </div>
        </div>

        <div className="hero-bottom-group">
          {/* Narrative Description Blurb */}
          <p
            className="lede hero-lede"
            style={{
              marginBottom: '28px',
              fontSize: 'clamp(11.5px, 1vw, 13px)',
              color: 'var(--fg-2)',
              maxWidth: '52ch',
              lineHeight: 1.65
            }}
          >
            Information Technology undergraduate at K S Rangasamy College of Technology.
          </p>

          {/* Action CTA Buttons */}
          <div className="hero-cta-group" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
            <a
              href="/Rakesh_S_Resume.pdf"
              download="Rakesh_S_Resume.pdf"
              onClick={() => recordResumeDownload('Hero Section')}
              className="btn btn-primary"
            >
              DOWNLOAD RESUME ↓
            </a>

            <button
              onClick={() => scrollToSection('projects')}
              className="btn btn-ghost"
            >
              /VIEW WORK
            </button>
          </div>
        </div>
      </div>

      {/* Right Scroll Indicator */}
      <div
        style={{
          position: 'absolute',
          right: 'clamp(20px, 4vw, 48px)',
          bottom: '120px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: 'var(--display)',
          fontSize: '10px',
          fontWeight: 800,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--fg-4)',
          transform: 'rotate(90deg)',
          transformOrigin: 'right center',
          zIndex: 2,
          pointerEvents: 'none'
        }}
      >
        <span>SCROLL</span>
      </div>

      {/* Marquee Ticker */}
      <div className="marquee" aria-hidden="true" style={{ position: 'relative', zIndex: 2 }}>
        <div className="marquee-track">
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <React.Fragment key={idx}>
              <span>{item}</span>
              <span className="divider">//</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
