import React, { useRef, useEffect, useState } from 'react';

export default function Skills() {
  const marqueeRef = useRef(null);
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const groupWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const skillCategories = [
    {
      num: '01 /',
      title: 'PROGRAMMING & BACKEND',
      skills: ['Java', 'Spring Boot', 'Python', 'C', 'C#', 'SQL', 'REST APIs', 'Data Structures', 'Computer Networks']
    },
    {
      num: '02 /',
      title: 'WEB & FRONTEND DESIGN',
      skills: ['React.js', 'Vite', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Frontend UI/UX', 'Web Technology']
    },
    {
      num: '03 /',
      title: 'DATABASES & DEVELOPER TOOLS',
      skills: ['MySQL', 'MongoDB', 'Git & GitHub', 'Android Studio', 'AutoCAD', 'Canva', 'Postman']
    },
    {
      num: '04 /',
      title: 'CYBERSECURITY & DOMAINS',
      skills: ['Cyber Security (Beginner)', 'Phishing Analysis', 'Honeypot Systems', 'Web Development', 'App Development']
    }
  ];

  useEffect(() => {
    const container = marqueeRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const measure = () => {
      const gw = track.scrollWidth / 3;
      if (gw > 0) {
        const wasUnset = groupWidthRef.current === 0;
        groupWidthRef.current = gw;
        if (wasUnset) {
          posRef.current = gw;
          container.scrollLeft = gw;
        }
      }
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const gw = groupWidthRef.current;
      if (gw > 0 && !pausedRef.current && !reducedMotion) {
        const speed = window.innerWidth <= 900 ? 40 : 48;
        let next = posRef.current + speed * dt;
        if (next >= gw * 2) {
          next -= gw;
        } else if (next <= 2) {
          next += gw;
        }
        posRef.current = next;
        container.scrollLeft = next;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseTemporarily = (delay = 1400) => {
    pausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, delay);
  };

  const handleScroll = () => {
    const container = marqueeRef.current;
    const gw = groupWidthRef.current;
    if (!container || gw <= 0) return;

    let sl = container.scrollLeft;
    if (sl >= gw * 2) {
      sl -= gw;
      container.scrollLeft = sl;
    } else if (sl <= 2) {
      sl += gw;
      container.scrollLeft = sl;
    }
    posRef.current = sl;
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    const container = marqueeRef.current;
    if (!container) return;

    pausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: container.scrollLeft
    };
    setIsDragging(true);
    container.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const container = marqueeRef.current;
    if (!container) return;

    const dx = e.clientX - dragRef.current.startX;
    container.scrollLeft = dragRef.current.startScrollLeft - dx;
  };

  const stopDragging = (e) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (e?.pointerId != null && marqueeRef.current?.hasPointerCapture?.(e.pointerId)) {
      marqueeRef.current.releasePointerCapture(e.pointerId);
    }
    pauseTemporarily(900);
  };

  const renderCard = (cat, key) => (
    <div key={key} className="kurosawa-card skills-marquee-card" style={{ display: 'flex', flexDirection: 'column' }}>
      <span
        className="skills-card-num"
        style={{
          fontFamily: 'var(--display)',
          fontSize: '12px',
          fontWeight: 800,
          color: 'var(--acc)',
          letterSpacing: '0.2em',
          marginBottom: '10px'
        }}
      >
        {cat.num}
      </span>
      <h3
        className="skills-card-title"
        style={{
          fontFamily: 'var(--display)',
          fontSize: '16px',
          fontWeight: 800,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: 'var(--fg)',
          marginBottom: '20px',
          paddingBottom: '12px',
          borderBottom: '1px solid var(--line)'
        }}
      >
        {cat.title}
      </h3>

      <div className="skills-card-pills" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: 'auto' }}>
        {cat.skills.map((skill, sIdx) => (
          <span
            key={sIdx}
            className="skills-pill"
            style={{
              fontFamily: 'var(--display)',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              padding: '8px 14px',
              borderRadius: '3px',
              background: 'var(--panel-2)',
              border: '1px solid var(--line)',
              color: 'var(--fg-2)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--acc)';
              e.currentTarget.style.color = 'var(--acc)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--line)';
              e.currentTarget.style.color = 'var(--fg-2)';
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className="section" style={{ background: 'var(--ink)', borderBottom: '1px solid var(--line)', overflow: 'hidden' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">/ 02 TECHNICAL COMPETENCIES</span>
          <h2 className="h-display h-lg">
            SKILLS <span className="outline">&amp; TECH STACK</span>
          </h2>
          <p className="lede" style={{ marginTop: '16px' }}>
            Comprehensive inventory of technical languages, frameworks, developer toolings, and domain proficiencies.
          </p>
        </div>
      </div>

      {/* Auto + Manual Horizontal Marquee Cards */}
      <div
        ref={marqueeRef}
        className={`skills-marquee ${isDragging ? 'is-dragging' : ''}`}
        onScroll={handleScroll}
        onMouseEnter={() => {
          pausedRef.current = true;
          if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        }}
        onMouseLeave={(e) => {
          stopDragging(e);
          pausedRef.current = false;
        }}
        onTouchStart={() => {
          pausedRef.current = true;
          if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
        }}
        onTouchEnd={() => pauseTemporarily(1400)}
        onTouchCancel={() => pauseTemporarily(1400)}
        onWheel={() => pauseTemporarily(1200)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
      >
        <div ref={trackRef} className="skills-marquee-track">
          <div className="skills-marquee-group" aria-hidden="true">
            {skillCategories.map((cat, idx) => renderCard(cat, `a-${idx}`))}
          </div>
          <div className="skills-marquee-group">
            {skillCategories.map((cat, idx) => renderCard(cat, `b-${idx}`))}
          </div>
          <div className="skills-marquee-group" aria-hidden="true">
            {skillCategories.map((cat, idx) => renderCard(cat, `c-${idx}`))}
          </div>
        </div>
      </div>
    </section>
  );
}
