import React from 'react';
import { Award, Trophy, Shield, CheckCircle } from 'lucide-react';

export default function Achievements() {
  const certifications = [
    {
      num: '01 /',
      title: 'National Level Hackathon',
      issuer: 'KPR Institute of Engineering and Technology',
      badge: 'Hackathon Finalist',
      desc: 'Participated in a high-intensity national level hackathon designing innovative software solutions.'
    },
    {
      num: '02 /',
      title: 'C Programming Certification',
      issuer: 'Infosys',
      badge: 'Verified Credential',
      desc: 'Mastered core algorithmic logic, memory allocation, pointers, and structural programming in C.'
    },
    {
      num: '03 /',
      title: 'Java Foundation Certification',
      issuer: 'Infosys',
      badge: 'Verified Credential',
      desc: 'Certified in Object-Oriented Programming (OOP), Java collections framework, and JVM fundamentals.'
    },
    {
      num: '04 /',
      title: 'Practical Cyber Security for Practitioners',
      issuer: 'NPTEL',
      badge: 'Industry Certification',
      desc: 'Hands-on practical cybersecurity training covering phishing detection, honeypot deployment, and network defense.'
    }
  ];

  return (
    <section id="achievements" className="section" style={{ background: 'var(--ink)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">/ 04 CERTIFICATIONS &amp; AWARDS</span>
          <h2 className="h-display h-lg">
            CREDENTIALS <span className="outline">&amp; HACKATHONS</span>
          </h2>
          <p className="lede" style={{ marginTop: '16px' }}>
            Verified technical certifications from Infosys &amp; NPTEL alongside national hackathon achievements.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px'
          }}
        >
          {certifications.map((item, idx) => (
            <div key={idx} className="kurosawa-card" style={{ display: 'flex', flexDirection: 'column' }}>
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
                  {item.num}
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
                    background: 'var(--panel-2)',
                    color: 'var(--fg-2)',
                    border: '1px solid var(--line)'
                  }}
                >
                  {item.badge}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--display)',
                  fontSize: '18px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: 'var(--fg)',
                  marginBottom: '6px'
                }}
              >
                {item.title}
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
                {item.issuer}
              </p>

              <p style={{ fontSize: '14px', color: 'var(--fg-2)', lineHeight: 1.6, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
