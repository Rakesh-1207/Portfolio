import React, { useEffect, useState } from 'react';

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
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '58%',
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
            objectPosition: 'center 62%',
            filter: 'grayscale(100%) contrast(1.08) brightness(0.95)',
            transform: `translateY(${scrollY * 0.22}px) scale(${1 + scrollY * 0.00035})`
          }}
        />
      </div>

      {/* Dark Gradient Veil Overlay - Left side text readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: `
            linear-gradient(to right, #000000 42%, rgba(0,0,0,0.45) 68%, transparent 95%),
            linear-gradient(to top, #000000 10%, transparent 30%)
          `
        }}
      />

      {/* Vertical Golden Guide Line */}
      <div
        style={{
          position: 'absolute',
          left: 'clamp(20px, 5vw, 64px)',
          top: 0,
          bottom: 0,
          width: '1px',
          background: 'rgba(245, 197, 24, 0.25)',
          zIndex: 2,
          pointerEvents: 'none'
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
        className="container"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          paddingTop: 'calc(var(--nav-h) + 60px)',
          paddingBottom: 'clamp(60px, 10vh, 100px)',
          position: 'relative',
          zIndex: 2
        }}
      >
        {/* Available For Work Status Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px', paddingLeft: '16px' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#22C55E',
              boxShadow: '0 0 10px #22C55E'
            }}
          />
          <span
            style={{
              fontFamily: 'var(--display)',
              fontSize: '10px',
              fontWeight: 800,
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: 'var(--fg-2)'
            }}
          >
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        {/* Hero Headlines: Yellow Kicker ("BACHELOR OF TECHNOLOGY") & Main Name ("RAKESH S") */}
        <div style={{ marginBottom: '28px' }}>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--display)',
              fontSize: 'clamp(12px, 1.8vw, 20px)',
              fontWeight: 800,
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: 'var(--acc)',
              marginBottom: '6px'
            }}
          >
            BACHELOR OF TECHNOLOGY
          </span>

          <h1
            className="h-display h-xl"
            style={{
              fontSize: 'clamp(56px, 12.5vw, 140px)',
              lineHeight: 0.88,
              letterSpacing: '-0.03em',
              margin: 0,
              color: '#FFFFFF'
            }}
          >
            RAKESH S
          </h1>

          {/* Subtag line with bar indicator ("INFORMATION TECHNOLOGY · DREAMER") */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '20px' }}>
            <span style={{ width: '32px', height: '2px', background: 'var(--acc)' }} />
            <p
              style={{
                fontFamily: 'var(--display)',
                fontWeight: 800,
                fontSize: 'clamp(11px, 1.4vw, 15px)',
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

        {/* Narrative Description Blurb */}
        <p
          className="lede"
          style={{
            marginBottom: '36px',
            fontSize: 'clamp(14px, 1.5vw, 16px)',
            color: 'var(--fg-2)',
            maxWidth: '56ch',
            lineHeight: 1.75
          }}
        >
          To obtain an entry-level opportunity in the IT field where I can apply my technical knowledge, analytical skills, and passion for technology. Information Technology undergraduate at K S Rangasamy College of Technology.
        </p>

        {/* Action CTA Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <a
            href="/Rakesh_S_Resume.pdf"
            download="Rakesh_S_Resume.pdf"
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
