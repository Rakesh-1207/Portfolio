import React from 'react';
import { Download, CheckCircle } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      num: '01 /',
      title: 'Information Technology Foundations',
      desc: 'Building software applications using Java, Spring Boot, MySQL, and React frontend interfaces.'
    },
    {
      num: '02 /',
      title: 'Real-World Systems & Projects',
      desc: 'Engineered civic platforms (TVK Constituency Portal), healthcare applications (Life Flow), financial AI analyzers (AI StockChart Bot), and voice accessibility tools.'
    },
    {
      num: '03 /',
      title: 'Academic Distinction & Competitions',
      desc: 'Maintaining 8.04 CGPA at K S Rangasamy College of Technology and participating in National Level Hackathons at KPR Institute.'
    }
  ];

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
            To obtain an entry-level opportunity in the IT field where I can apply my technical knowledge, analytical skills, and passion for technology. I aim to learn from experienced professionals, contribute to organizational goals, and develop into a competent IT specialist.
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
                  src="/rakesh.jpg"
                  alt="Rakesh S"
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
                    Rakesh S
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--acc)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', margin: '4px 0 0 0' }}>
                    3rd Year IT Engineering Student
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--fg-3)', margin: '4px 0 0 0' }}>
                    K S Rangasamy College of Tech · CGPA 8.04
                  </p>
                </div>
              </div>

              <p style={{ fontSize: '14px', color: 'var(--fg-2)', lineHeight: 1.7, marginBottom: '20px' }}>
                3rd year B.Tech Information Technology student dedicated to writing clean code across web technologies, backend logic, relational databases, and interactive UI components.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {[
                  'Java & Spring Boot Web Application Logic',
                  'Interactive Single Page Applications with React & Vite',
                  'Relational Database Management (MySQL & MongoDB)',
                  'Python Automation & Voice File Reader Systems'
                ].map((item, idx) => (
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
