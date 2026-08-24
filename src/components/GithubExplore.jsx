import React from 'react';
import { useGithub } from '../hooks/useGithub';
import { Star, GitFork, ExternalLink } from 'lucide-react';
import { Github } from './Icons';

export default function GithubExplore() {
  const { repos } = useGithub('Rakesh-1207');

  return (
    <section id="github-explore" className="section" style={{ background: 'var(--ink-2)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">/ 06 REPOSITORIES</span>
          <h2 className="h-display h-lg">
            OPEN SOURCE <span className="outline">&amp; CODE</span>
          </h2>
          <p className="lede" style={{ marginTop: '16px' }}>
            Live public repositories fetched directly from GitHub profile @Rakesh-1207.
          </p>
        </div>

        {/* Repos Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '40px'
          }}
        >
          {repos.map((repo, idx) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="kurosawa-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textDecoration: 'none'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontFamily: 'var(--display)', fontSize: '11px', fontWeight: 800, color: 'var(--acc)', letterSpacing: '0.15em' }}>
                    0{idx + 1} / REPO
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

                <p style={{ fontSize: '13px', color: 'var(--fg-2)', lineHeight: 1.5, marginBottom: '20px' }}>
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
            </a>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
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
