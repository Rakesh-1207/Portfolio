import React, { useState, useEffect } from 'react';
import { Download, CheckCircle } from 'lucide-react';
import { getAboutData, subscribeStore, recordResumeDownload } from '../utils/portfolioStore';

export default function About() {
  const [aboutData, setAboutData] = useState(() => getAboutData());

  useEffect(() => {
    return subscribeStore(() => setAboutData(getAboutData()));
  }, []);

  const { photo, objective, name, role, collegeLine, bio, bullets, highlights } = aboutData;

  return (
    <section id="about" className="section" style={{ background: 'var(--ink-2)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">/ 01 ABOUT ME</span>
          <h2 className="h-display h-lg">
            OBJECTIVE <span className="outline">&amp; VISION</span>
          </h2>
          <p className="lede" style={{ marginTop: '16px' }}>
            {objective}
          </p>
        </div>

        {/* Content Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            alignItems: 'stretch'
          }}
        >
          {/* Main Profile Spec Card */}
          <div className="kurosawa-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
                <img
                  src={photo}
                  alt={name}
                  style={{
                    width: '84px',
                    height: '84px',
                    borderRadius: '4px',
                    objectFit: 'cover',
                    border: '1px solid var(--acc)'
                  }}
                />
                <div>
                  <h3 style={{ fontFamily: 'var(--display)', fontSize: '20px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--fg)' }}>
                    {name}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--acc)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', margin: '4px 0 0 0' }}>
                    {role}
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--fg-3)', margin: '4px 0 0 0' }}>
                    {collegeLine}
                  </p>
                </div>
              </div>

              <p style={{ fontSize: '14px', color: 'var(--fg-2)', lineHeight: 1.7, marginBottom: '20px' }}>
                {bio}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {bullets.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--fg-2)' }}>
                    <CheckCircle size={15} color="var(--acc)" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: '20px', borderTop: '1px solid var(--line)' }}>
              <a
                href="/Rakesh_S_Resume.pdf"
                download="Rakesh_S_Resume.pdf"
                onClick={() => recordResumeDownload('About Section')}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Download Resume <Download size={15} style={{ marginLeft: 6 }} />
              </a>
            </div>
          </div>

          {/* Highlights List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {highlights.map((item, index) => (
              <div key={index} className="kurosawa-card" style={{ padding: '28px' }}>
                <span
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '12px',
                    fontWeight: 800,
                    color: 'var(--acc)',
                    letterSpacing: '0.2em',
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  {item.num}
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '18px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: 'var(--fg)',
                    marginBottom: '10px'
                  }}
                >
                  {item.title}
                </h4>
                <p style={{ fontSize: '14px', color: 'var(--fg-2)', lineHeight: 1.6, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
