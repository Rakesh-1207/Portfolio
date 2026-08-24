import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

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

  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef
  });

  // Calculate normalized index over the vertical scroll runway.
  // For 4 cards, the scroll offset range [0, 1] maps to index bounds [0, 2.5]
  const scrollVal = useTransform(scrollYProgress, [0, 1], [0, 2.5]);
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollVal, 'change', (val) => {
    const idx = Math.min(certifications.length - 1, Math.floor(val));
    setActiveIndex(idx >= 0 ? idx : 0);
  });

  return (
    <section ref={targetRef} id="achievements" className="stack-wrap" style={{ height: '350vh', background: 'var(--ink)', borderBottom: '1px solid var(--line)' }}>
      <div className="stack-stage">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
          {/* Section Header */}
          <div className="section-head" style={{ flexShrink: 0, marginTop: '20px', marginBottom: '40px' }}>
            <span className="eyebrow">/ 04 CERTIFICATIONS &amp; AWARDS</span>
            <h2 className="h-display h-lg">
              CREDENTIALS <span className="outline">&amp; HACKATHONS</span>
            </h2>
            <p className="lede" style={{ marginTop: '16px' }}>
              Verified technical certifications from Infosys &amp; NPTEL alongside national hackathon achievements.
            </p>
          </div>

          {/* Stacking Area */}
          <div className="stack-area">
            {certifications.map((item, idx) => {
              // Scroll-linked animation math mapping exactly to Kurosawa's site:
              // - Slides in from 105% to 0% with an outExpo curve
              // - Once settled, begins scaling down and lifting as subsequent cards stack on top of it.
              const cardY = useTransform(scrollVal, (val) => {
                const raw = val - idx;
                if (raw <= -0.02) return '105%';
                if (raw < 0.35) {
                  const t = raw / 0.35;
                  const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t); // outExpo
                  return `${(1 - e) * 100}%`;
                }
                const behind = Math.max(0, val - idx - 0.35);
                const lift = -behind * 30;
                return `${lift}px`;
              });

              const cardScale = useTransform(scrollVal, (val) => {
                const raw = val - idx;
                if (raw < 0.35) return 1;
                const behind = Math.max(0, val - idx - 0.35);
                return Math.max(0.86, 1 - behind * 0.05);
              });

              const cardOpacity = useTransform(scrollVal, (val) => {
                const raw = val - idx;
                if (raw <= -0.02) return 0;
                if (raw < 0.35) {
                  return Math.min(1, Math.max(0, raw * 4));
                }
                return 1;
              });

              return (
                <motion.div
                  key={idx}
                  className={`stack-item ${activeIndex === idx ? 'on' : ''}`}
                  style={{
                    y: cardY,
                    scale: cardScale,
                    opacity: cardOpacity
                  }}
                >
                  <div className="stack-card">
                    {/* Column 1: Number */}
                    <div className="stack-num">{item.num}</div>

                    {/* Column 2: Details */}
                    <div>
                      <div className="stack-title">
                        <h3>{item.title}</h3>
                        <span className="issuer">{item.issuer}</span>
                      </div>
                      <p className="stack-desc">{item.desc}</p>
                    </div>

                    {/* Column 3: Badge */}
                    <div className="stack-side">
                      <span className="stack-badge">{item.badge}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
