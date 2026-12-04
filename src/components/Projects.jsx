import React, { useRef, useState, useEffect } from 'react';
import { PROJECTS_DATA } from '../data/projects';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Github } from './Icons';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Projects({ onSelectProject }) {
  const targetRef = useRef(null);
  const trackRef = useRef(null);
  const [xRange, setXRange] = useState(0);
  const [parentHeight, setParentHeight] = useState('300vh');

  useEffect(() => {
    const calculateWidth = () => {
      if (trackRef.current) {
        // Calculate the maximum horizontal translation
        const scrollAmount = trackRef.current.scrollWidth - window.innerWidth;
        setXRange(scrollAmount > 0 ? -scrollAmount : 0);
        
        // Dynamically size parent scroll container to match horizontal translation scroll length
        if (scrollAmount > 0) {
          setParentHeight(`${window.innerHeight + scrollAmount}px`);
        } else {
          setParentHeight('auto');
        }
      }
    };

    calculateWidth();
    
    // Track dynamic changes in elements or children sizing
    const resizeObserver = new ResizeObserver(() => {
      calculateWidth();
    });
    if (trackRef.current) {
      resizeObserver.observe(trackRef.current);
    }

    window.addEventListener('resize', calculateWidth);
    return () => {
      window.removeEventListener('resize', calculateWidth);
      resizeObserver.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, xRange]);

  return (
    <section ref={targetRef} id="projects" style={{ position: 'relative', height: parentHeight, background: 'var(--ink-2)' }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          borderBottom: '1px solid var(--line)'
        }}
      >
        <div className="container project-section-head" style={{ marginBottom: '40px' }}>
          {/* Section Header */}
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">/ 03 FEATURED WORK</span>
            <h2 className="h-display h-lg">
              SELECTED <span className="outline">PROJECTS</span>
            </h2>
            <p className="lede" style={{ marginTop: '16px' }}>
              Production-level web platforms, backend REST services, AI financial analyzers, and accessibility tools.
            </p>
          </div>
        </div>

        {/* Horizontal Track Wrapper */}
        <div style={{ width: '100%', overflow: 'hidden' }}>
          <motion.div
            ref={trackRef}
            className="project-track"
            style={{
              x,
              display: 'flex',
              gap: '32px',
              paddingLeft: 'var(--gut)',
              paddingRight: 'var(--gut)',
              width: 'max-content'
            }}
          >
            {PROJECTS_DATA.map((project, idx) => (
              <div
                key={project.id}
                className="kurosawa-card project-card"
                style={{
                  width: '80vw',
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
                onClick={() => onSelectProject(project)}
              >
                <div>
                  {/* Index tag & badge */}
                  <div className="project-card-meta" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--display)',
                        fontSize: '12px',
                        fontWeight: 800,
                        color: 'var(--acc)',
                        letterSpacing: '0.2em'
                      }}
                    >
                      0{idx + 1} /
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--display)',
                        fontSize: '10px',
                        fontWeight: 800,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        padding: '4px 10px',
                        borderRadius: '2px',
                        background: 'rgba(245, 197, 24, 0.1)',
                        color: 'var(--acc)',
                        border: '1px solid rgba(245, 197, 24, 0.2)'
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3
                    className="project-card-title"
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: '22px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '-0.01em',
                      color: 'var(--fg)',
                      marginBottom: '6px'
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="project-card-subtitle"
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: '12px',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      color: 'var(--acc)',
                      textTransform: 'uppercase',
                      marginBottom: '16px'
                    }}
                  >
                    {project.subtitle}
                  </p>

                  <p
                    className="project-card-desc"
                    style={{
                      fontSize: '14px',
                      color: 'var(--fg-2)',
                      lineHeight: 1.65,
                      marginBottom: '24px',
                      maxWidth: '650px'
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="project-card-tech" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                    {project.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          fontFamily: 'var(--display)',
                          fontSize: '11px',
                          fontWeight: 700,
                          letterSpacing: '0.05em',
                          padding: '4px 10px',
                          background: 'var(--panel-2)',
                          border: '1px solid var(--line)',
                          color: 'var(--fg-3)'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Links */}
                <div
                  className="project-card-footer"
                  style={{
                    paddingTop: '16px',
                    borderTop: '1px solid var(--line)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: '12px',
                      fontWeight: 800,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--acc)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Inspect Case Study <ArrowUpRight size={14} />
                  </button>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label="GitHub Repository"
                      style={{ color: 'var(--fg-3)', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--acc)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--fg-3)')}
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label="Live Demo Link"
                      style={{ color: 'var(--fg-3)', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--acc)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--fg-3)')}
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
