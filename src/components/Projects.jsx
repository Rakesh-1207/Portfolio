import React from 'react';
import { PROJECTS_DATA } from '../data/projects';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Github } from './Icons';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="section" style={{ background: 'var(--ink-2)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">/ 03 FEATURED WORK</span>
          <h2 className="h-display h-lg">
            SELECTED <span className="outline">PROJECTS</span>
          </h2>
          <p className="lede" style={{ marginTop: '16px' }}>
            Production-level web platforms, backend REST services, AI financial analyzers, and accessibility tools.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px'
          }}
        >
          {PROJECTS_DATA.map((project, idx) => (
            <div
              key={project.id}
              className="kurosawa-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
              onClick={() => onSelectProject(project)}
            >
              <div>
                {/* Index tag & badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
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
                  style={{
                    fontSize: '14px',
                    color: 'var(--fg-2)',
                    lineHeight: 1.65,
                    marginBottom: '24px'
                  }}
                >
                  {project.description}
                </p>

                {/* Tech Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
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
        </div>
      </div>
    </section>
  );
}
