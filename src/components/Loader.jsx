import React, { useState, useEffect } from 'react';
import { Terminal, Code, Cpu, CheckCircle } from 'lucide-react';

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const steps = [
    'Initializing Rakesh S Portfolio System...',
    'Loading Java Full Stack Core Modules...',
    'Connecting Spring Boot & React Ecosystems...',
    'Compiling Interactive Canvas Telemetry...',
    'System Ready. Launching Experience...'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsFadingOut(true), 300);
          setTimeout(() => onFinish(), 800);
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    return () => clearInterval(timer);
  }, [onFinish]);

  useEffect(() => {
    if (progress > 80) setCurrentStep(4);
    else if (progress > 60) setCurrentStep(3);
    else if (progress > 40) setCurrentStep(2);
    else if (progress > 20) setCurrentStep(1);
    else setCurrentStep(0);
  }, [progress]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#070a12',
        color: '#f8fafc',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
        opacity: isFadingOut ? 0 : 1,
        transform: isFadingOut ? 'scale(1.05)' : 'scale(1)',
        pointerEvents: isFadingOut ? 'none' : 'auto',
        fontFamily: "'JetBrains Mono', monospace",
        padding: '1.5rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '480px',
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 0 40px rgba(16, 185, 129, 0.15)',
          backdropFilter: 'blur(12px)'
        }}
      >
        {/* Terminal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', pb: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Terminal size={18} color="#10b981" />
            <span style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600 }}>rakesh-portfolio ~ v2.6.0</span>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#eab308' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
          </div>
        </div>

        {/* Dynamic Terminal Output */}
        <div style={{ minHeight: '80px', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#10b981', marginBottom: '0.5rem' }}>
            <span style={{ color: '#6366f1' }}>root@rakesh-dev:~$</span>
            <span>exec init.sh</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={14} className="animate-spin" color="#06b6d4" />
            {steps[currentStep]}
          </p>
        </div>

        {/* Progress Bar Container */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
            <span>PROGRESS</span>
            <span style={{ color: '#10b981', fontWeight: 700 }}>{progress}%</span>
          </div>
          <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '3px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #10b981, #06b6d4, #6366f1)',
                transition: 'width 0.1s ease-out'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
