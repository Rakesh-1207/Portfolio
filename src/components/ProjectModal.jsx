import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import { Github } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0.88)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)'
      }}
      onClick={onClose}
    >
      <div
        className="kurosawa-card"
        style={{
          width: '100%',
          maxWidth: '720px',
          maxHeight: '88vh',
          overflowY: 'auto',
          background: 'var(--panel)',
          border: '1px solid var(--acc)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
          position: 'relative',
          padding: '36px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'var(--panel-2)',
            border: '1px solid var(--line)',
            color: 'var(--fg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div style={{ marginBottom: '24px', paddingRight: '40px' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '8px' }}>
            {project.category} // {project.badgeText}
          </span>
          <h2
            style={{
              fontFamily: 'var(--display)',
              fontSize: '26px',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: 'var(--fg)',
              margin: '0 0 6px 0'
            }}
          >
            {project.title}
          </h2>
          <p style={{ fontFamily: 'var(--display)', fontSize: '13px', fontWeight: 700, color: 'var(--acc)', textTransform: 'uppercase', margin: 0 }}>
            {project.subtitle}
          </p>
        </div>

        {/* Overview */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontFamily: 'var(--display)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--fg)', marginBottom: '8px' }}>
            // Architecture & Overview
          </h4>
          <p style={{ fontSize: '14px', color: 'var(--fg-2)', lineHeight: 1.75, margin: 0 }}>
            {project.fullDescription || project.description}
          </p>
        </div>

        {/* Key Features */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontFamily: 'var(--display)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--fg)', marginBottom: '12px' }}>
            // Key Features & Capabilities
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {project.features.map((feat, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px', color: 'var(--fg-2)' }}>
                <CheckCircle2 size={15} color="var(--acc)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div style={{ marginBottom: '28px' }}>
          <h4 style={{ fontFamily: 'var(--display)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--fg)', marginBottom: '10px' }}>
            // Technologies & Frameworks
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                style={{
                  fontFamily: 'var(--display)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  padding: '5px 12px',
                  background: 'var(--panel-2)',
                  border: '1px solid var(--line)',
                  color: 'var(--fg-2)'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <Github size={15} /> Source Code
          </a>

          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <ExternalLink size={15} /> Live Project
          </a>
        </div>
      </div>
    </div>
  );
}
