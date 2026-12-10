import React from 'react';
import { recordResumeDownload } from '../utils/portfolioStore';

export default function Footer({ onOpenAdmin }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'var(--ink)',
        borderTop: '1px solid var(--line)',
        padding: '60px 0 28px 0',
        color: 'var(--fg)'
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span className="eyebrow" style={{ display: 'block', marginBottom: '4px' }}>
              RAKESH S
            </span>
            <p style={{ fontFamily: 'var(--display)', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--fg-3)', margin: 0 }}>
              3rd Year IT Engineering Student · Portfolio 2026
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '12px', fontFamily: 'var(--display)', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <button onClick={scrollToTop} style={{ color: 'var(--fg-2)' }}>
              /Top ↑
            </button>
            <a
              href="/Rakesh_S_Resume.pdf"
              download="Rakesh_S_Resume.pdf"
              onClick={() => recordResumeDownload('Footer')}
              style={{ color: 'var(--acc)' }}
            >
              Download Resume ↓
            </a>
          </div>
        </div>

        <div
          style={{
            paddingTop: '24px',
            borderTop: '1px solid var(--line-2)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '12px',
            color: 'var(--fg-4)'
          }}
        >
          <span>© 2026 RAKESH S. ALL RIGHTS RESERVED.</span>
          <span>SYSTEM DESIGN // KUROSAWA STYLE</span>
        </div>

        {/* Subtle low-visibility admin trigger below footer */}
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '6px' }}>
          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="Admin Sign In"
            style={{
              background: 'transparent',
              border: 'none',
              padding: '4px 10px',
              fontSize: '10px',
              fontFamily: 'var(--display)',
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: 'var(--fg-3)',
              opacity: 0.4,
              cursor: 'pointer',
              transition: 'opacity 0.25s ease, color 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '0.95';
              e.currentTarget.style.color = 'var(--acc)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.4';
              e.currentTarget.style.color = 'var(--fg-3)';
            }}
          >
            Me
          </button>
        </div>
      </div>
    </footer>
  );
}
