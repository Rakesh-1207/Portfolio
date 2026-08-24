import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    document.body.classList.add('has-cursor');

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('interactive')
      ) {
        document.body.classList.add('cursor-hot');
      } else {
        document.body.classList.remove('cursor-hot');
      }
    };

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollPct(window.scrollY / totalHeight);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.body.classList.remove('has-cursor', 'cursor-hot');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Smooth trailing for outer concentric ring
  useEffect(() => {
    let animId;
    const animateRing = () => {
      setRingPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.22,
        y: prev.y + (pos.y - prev.y) * 0.22
      }));
      animId = requestAnimationFrame(animateRing);
    };
    animId = requestAnimationFrame(animateRing);
    return () => cancelAnimationFrame(animId);
  }, [pos]);

  return (
    <>
      {/* Noise Grain Layer */}
      <div className="grain" aria-hidden="true" />

      {/* Top Scroll Progress Bar */}
      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ transform: `scaleX(${scrollPct})` }}
        />
      </div>

      {/* Dual Concentric Custom Cursor (Centered bullseye as in Image 2) */}
      <div
        id="cursor"
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)` }}
      />
      <div
        id="cursor-ring"
        style={{ transform: `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)` }}
      />
    </>
  );
}
