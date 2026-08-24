import React from 'react';

export default function Education() {
  const educationItems = [
    {
      num: '01 /',
      degree: 'B.E / B.Tech Undergraduate Student',
      institution: 'K S Rangasamy College of Technology',
      score: '8.04 CGPA',
      scoreLabel: 'Till 4th Semester',
      desc: 'Pursuing Bachelor of Engineering with strong emphasis on Data Structures, Java Full Stack Architecture, Operating Systems, Database Management, and Web Technologies.'
    },
    {
      num: '02 /',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Sri Vijay Vidyalaya Matric Higher Secondary School',
      score: '79.66%',
      scoreLabel: 'Final Percentage',
      desc: 'Completed Higher Secondary Education with focus on Mathematics, Physics, Chemistry, and Computer Science fundamentals.'
    },
    {
      num: '03 /',
      degree: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Sri Vijay Vidyalaya Matric Higher Secondary School',
      score: '70.2%',
      scoreLabel: 'Final Percentage',
      desc: 'Completed Secondary Schooling establishing core science, logical reasoning, and mathematical principles.'
    }
  ];

  return (
    <section id="education" className="section" style={{ background: 'var(--ink-2)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">/ 05 ACADEMIC HISTORY</span>
          <h2 className="h-display h-lg">
            EDUCATION <span className="outline">&amp; BACKGROUND</span>
          </h2>
          <p className="lede" style={{ marginTop: '16px' }}>
            Academic history and educational qualifications.
          </p>
        </div>

        {/* Education List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {educationItems.map((item, idx) => (
            <div
              key={idx}
              className="kurosawa-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: '12px',
                      fontWeight: 800,
                      color: 'var(--acc)',
                      letterSpacing: '0.2em',
                      display: 'block',
                      marginBottom: '6px'
                    }}
                  >
                    {item.num}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: '20px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: 'var(--fg)',
                      margin: 0
                    }}
                  >
                    {item.degree}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--fg-2)', fontWeight: 600, marginTop: '4px' }}>
                    {item.institution}
                  </p>
                </div>

                <div
                  style={{
                    padding: '8px 16px',
                    background: 'var(--panel-2)',
                    border: '1px solid var(--line)',
                    borderRadius: '3px',
                    textAlign: 'right'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: '10px',
                      fontWeight: 800,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'var(--fg-4)',
                      display: 'block'
                    }}
                  >
                    {item.scoreLabel}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: '18px',
                      fontWeight: 800,
                      color: 'var(--acc)'
                    }}
                  >
                    {item.score}
                  </span>
                </div>
              </div>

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
