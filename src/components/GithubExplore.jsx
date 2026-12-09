import React, { useRef, useState, useEffect } from 'react';
import { useGithub } from '../hooks/useGithub';
import { ExternalLink } from 'lucide-react';
import { Github } from './Icons';
import { motion, useScroll, useTransform } from 'framer-motion';

function SemiCircleRepoCard({ repo, idx, activeProgress, radius, angleStep, cardWidth }) {
  const x = useTransform(activeProgress, (val) => {
    const theta = (idx - val) * angleStep;
    return radius * Math.sin(theta);
  });

  const y = useTransform(activeProgress, (val) => {
    const theta = (idx - val) * angleStep;
    return radius * (1 - Math.cos(theta));
  });

  const rotate = useTransform(activeProgress, (val) => {
    const theta = (idx - val) * angleStep;
    return ((theta * 180) / Math.PI) * 0.55;
  });

  const scale = useTransform(activeProgress, (val) => {
    const dist = Math.abs(idx - val);
    return Math.max(0.75, 1 - dist * 0.085);
  });

  const opacity = useTransform(activeProgress, (val) => {
    const dist = Math.abs(idx - val);
    if (dist <= 1.35) return 1 - dist * 0.14;
    if (dist >= 2.4) return 0;
    return Math.max(0, (1 - 1.35 * 0.14) * (1 - (dist - 1.35) / 1.05));
  });

  const zIndex = useTransform(activeProgress, (val) => {
    return Math.round(30 - Math.abs(idx - val) * 6);
  });

  const pointerEvents = useTransform(activeProgress, (val) => {
    return Math.abs(idx - val) <= 2.1 ? 'auto' : 'none';
  });

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="kurosawa-card github-arc-card"
      style={{
        position: 'absolute',
        top: '16px',
        left: '50%',
        marginLeft: `-${cardWidth / 2}px`,
        width: `${cardWidth}px`,
        minHeight: '210px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textDecoration: 'none',
        transformOrigin: 'center center',
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex,
        pointerEvents
      }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontFamily: 'var(--display)', fontSize: '11px', fontWeight: 800, color: 'var(--acc)', letterSpacing: '0.15em' }}>
            {String(idx + 1).padStart(2, '0')} / REPO
          </span>
          <ExternalLink size={14} color="var(--fg-3)" />
        </div>

        <h3
          style={{
            fontFamily: 'var(--display)',
            fontSize: '18px',
            fontWeight: 800,
            textTransform: 'uppercase',
            color: 'var(--fg)',
            marginBottom: '8px'
          }}
        >
          {repo.name}
        </h3>

        <p
          style={{
            fontSize: '13px',
            color: 'var(--fg-2)',
            lineHeight: 1.5,
            marginBottom: '18px',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {repo.description || 'Open source software repository by Rakesh S.'}
        </p>
      </div>

      <div
        style={{
          paddingTop: '14px',
          borderTop: '1px solid var(--line)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '11px',
          fontFamily: 'var(--display)',
          fontWeight: 700,
          color: 'var(--fg-3)',
          textTransform: 'uppercase'
        }}
      >
        <span style={{ color: 'var(--acc)' }}>{repo.language || 'Software'}</span>
        <div style={{ display: 'flex', gap: '12px' }}>
          <span>★ {repo.stargazers_count}</span>
          <span>⑂ {repo.forks_count}</span>
        </div>
      </div>
    </motion.a>
  );
}

export default function GithubExplore() {
  const { repos } = useGithub('Rakesh-1207');
  const targetRef = useRef(null);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = viewportWidth <= 900;
  const cardWidth = isMobile ? Math.min(Math.round(viewportWidth * 0.72), 270) : 300;
  const radius = isMobile ? 460 : 760;
  const angleStep = isMobile ? 0.58 : 0.43;

  const { scrollYProgress } = useScroll({
    target: targetRef
  });

  const maxIndex = Math.max(repos.length - 1, 1);
  const activeProgress = useTransform(scrollYProgress, [0, 1], [0, maxIndex]);
  const runwayHeight = `${Math.min(520, Math.max(240, repos.length * 26))}vh`;

  return (
    <section
      ref={targetRef}
      id="github-explore"
      style={{
        position: 'relative',
        height: runwayHeight,
        background: 'var(--ink-2)',
        borderBottom: '1px solid var(--line)'
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
          paddingTop: isMobile ? '72px' : '48px',
          paddingBottom: '28px'
        }}
      >
        <div className="container">
          {/* Section Header */}
          <div className="section-head" style={{ marginBottom: isMobile ? '20px' : '28px' }}>
            <span className="eyebrow">/ 06 REPOSITORIES</span>
            <h2 className="h-display h-lg">
              OPEN SOURCE <span className="outline">&amp; CODE</span>
            </h2>
            <p className="lede" style={{ marginTop: '14px' }}>
              All {repos.length} public repositories fetched directly from GitHub profile @Rakesh-1207.
            </p>
          </div>
        </div>

        {/* Semicircular Scroll Stage */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: isMobile ? '315px' : '360px',
            marginBottom: isMobile ? '12px' : '20px',
            flexShrink: 0
          }}
        >
          {/* Subtle Semicircle Arc Guide */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '115px',
              left: '50%',
              width: `${radius * 2}px`,
              height: `${radius * 2}px`,
              marginLeft: `-${radius}px`,
              borderRadius: '50%',
              border: '1px dashed var(--line)',
              opacity: 0.7,
              pointerEvents: 'none'
            }}
          />

          {repos.map((repo, idx) => (
            <SemiCircleRepoCard
              key={`${repo.id}-${repos.length}-${isMobile ? 'm' : 'd'}`}
              repo={repo}
              idx={idx}
              activeProgress={activeProgress}
              radius={radius}
              angleStep={angleStep}
              cardWidth={cardWidth}
            />
          ))}
        </div>

        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 40 }}>
          <a
            href="https://github.com/Rakesh-1207"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <Github size={15} /> Visit GitHub Profile @Rakesh-1207
          </a>
        </div>
      </div>
    </section>
  );
}
