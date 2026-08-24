import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      num: '01 /',
      title: 'PROGRAMMING & BACKEND',
      skills: ['Java', 'Spring Boot', 'Python', 'C', 'C#', 'SQL', 'REST APIs', 'Data Structures', 'Computer Networks']
    },
    {
      num: '02 /',
      title: 'WEB & FRONTEND DESIGN',
      skills: ['React.js', 'Vite', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Frontend UI/UX', 'Web Technology']
    },
    {
      num: '03 /',
      title: 'DATABASES & DEVELOPER TOOLS',
      skills: ['MySQL', 'MongoDB', 'Git & GitHub', 'Android Studio', 'AutoCAD', 'Canva', 'Postman']
    },
    {
      num: '04 /',
      title: 'CYBERSECURITY & DOMAINS',
      skills: ['Cyber Security (Beginner)', 'Phishing Analysis', 'Honeypot Systems', 'Web Development', 'App Development']
    }
  ];

  return (
    <section id="skills" className="section" style={{ background: 'var(--ink)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">/ 02 TECHNICAL COMPETENCIES</span>
          <h2 className="h-display h-lg">
            SKILLS <span className="outline">&amp; TECH STACK</span>
          </h2>
          <p className="lede" style={{ marginTop: '16px' }}>
            Comprehensive inventory of technical languages, frameworks, developer toolings, and domain proficiencies.
          </p>
        </div>

        {/* Category Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px'
          }}
        >
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="kurosawa-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'var(--display)',
                  fontSize: '12px',
                  fontWeight: 800,
                  color: 'var(--acc)',
                  letterSpacing: '0.2em',
                  marginBottom: '10px'
                }}
              >
                {cat.num}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--display)',
                  fontSize: '16px',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: 'var(--fg)',
                  marginBottom: '20px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid var(--line)'
                }}
              >
                {cat.title}
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: 'auto' }}>
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    style={{
                      fontFamily: 'var(--display)',
                      fontSize: '12px',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      padding: '8px 14px',
                      borderRadius: '3px',
                      background: 'var(--panel-2)',
                      border: '1px solid var(--line)',
                      color: 'var(--fg-2)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--acc)';
                      e.currentTarget.style.color = 'var(--acc)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--line)';
                      e.currentTarget.style.color = 'var(--fg-2)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
