import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Users,
  MessageCircle,
  Download,
  Activity,
  Upload,
  RotateCcw,
  Save,
  LogOut,
  Sun,
  Moon,
  Plus,
  Trash2,
  ShieldCheck,
  Inbox
} from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import {
  getAnalytics,
  resetAnalytics,
  getDirectMessages,
  deleteDirectMessage,
  clearDirectMessages,
  MAX_DIRECT_MESSAGES,
  getAboutData,
  saveAboutData,
  resetAboutData,
  subscribeStore
} from '../utils/portfolioStore';

const ADMIN_EMAIL = 'sr0607588@gmail.com';
const ADMIN_PASS = 'Rakesh@12007';
const AUTH_SESSION_KEY = 'portfolio_admin_authed_v1';

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  background: 'var(--panel-2)',
  border: '1px solid var(--line)',
  borderRadius: '3px',
  color: 'var(--fg)',
  fontFamily: 'var(--body)',
  fontSize: '14px',
  outline: 'none'
};

const labelStyle = {
  fontFamily: 'var(--display)',
  fontSize: '11px',
  fontWeight: 800,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--fg-3)',
  display: 'block',
  marginBottom: '6px'
};

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

function compressImageToDataUrl(file, maxSize = 480) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminPage({ onBack }) {
  const { theme, toggleTheme } = useTheme();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(AUTH_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [analytics, setAnalytics] = useState(() => getAnalytics());
  const [directMessages, setDirectMessages] = useState(() => getDirectMessages());
  const [aboutForm, setAboutForm] = useState(() => getAboutData());
  const [saveNotice, setSaveNotice] = useState('');
  const [photoError, setPhotoError] = useState('');

  useEffect(() => {
    const sync = () => {
      setAnalytics(getAnalytics());
      setDirectMessages(getDirectMessages());
    };
    return subscribeStore(sync);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim() === ADMIN_EMAIL && password === ADMIN_PASS) {
      setAuthError('');
      setIsAuthenticated(true);
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, '1');
      } catch {
        // Ignore storage error
      }
    } else {
      setAuthError('Invalid email ID or password. Please check your admin credentials.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setAboutForm((prev) => ({ ...prev, photo: dataUrl }));
    } catch {
      setPhotoError('Could not process that image file. Try a smaller JPG/PNG.');
    }
  };

  const handleSaveAbout = (e) => {
    e.preventDefault();
    try {
      saveAboutData({
        ...aboutForm,
        bullets: aboutForm.bullets.filter((b) => b.trim() !== '')
      });
      setSaveNotice('About section updated live!');
      setTimeout(() => setSaveNotice(''), 3500);
    } catch {
      setPhotoError('Storage limit reached. Try a smaller image.');
    }
  };

  const handleResetAbout = () => {
    const defaults = resetAboutData();
    setAboutForm(defaults);
    setSaveNotice('About section restored to default values.');
    setTimeout(() => setSaveNotice(''), 3500);
  };

  const handleBulletChange = (idx, value) => {
    setAboutForm((prev) => {
      const next = [...prev.bullets];
      next[idx] = value;
      return { ...prev, bullets: next };
    });
  };

  const handleAddBullet = () => {
    setAboutForm((prev) => ({ ...prev, bullets: [...prev.bullets, ''] }));
  };

  const handleRemoveBullet = (idx) => {
    setAboutForm((prev) => ({
      ...prev,
      bullets: prev.bullets.filter((_, i) => i !== idx)
    }));
  };

  const handleHighlightChange = (idx, field, value) => {
    setAboutForm((prev) => {
      const next = prev.highlights.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      );
      return { ...prev, highlights: next };
    });
  };

  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'var(--ink)',
          color: 'var(--fg)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '40px var(--gut)'
        }}
      >
        <div style={{ maxWidth: '460px', width: '100%', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
            <button onClick={onBack} className="btn btn-ghost" style={{ padding: '10px 16px' }}>
              <ArrowLeft size={14} /> Back to Site
            </button>
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              style={{
                padding: '10px',
                border: '1px solid var(--line)',
                borderRadius: '2px',
                background: 'var(--panel)',
                color: 'var(--fg-2)'
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          <div className="kurosawa-card">
            <span className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <ShieldCheck size={14} /> ADMIN ACCESS
            </span>
            <h1 className="h-display" style={{ fontSize: 'clamp(24px, 4vw, 32px)', marginBottom: '10px' }}>
              PORTFOLIO <span className="outline">MONITOR</span>
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--fg-2)', marginBottom: '24px' }}>
              Sign in with your administrator credentials to view analytics and manage the About section.
            </p>

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {authError && (
                <div
                  style={{
                    padding: '10px 14px',
                    background: 'rgba(239, 68, 68, 0.14)',
                    border: '1px solid #ef4444',
                    color: '#ef4444',
                    fontSize: '13px',
                    fontWeight: 600,
                    borderRadius: '3px'
                  }}
                >
                  {authError}
                </div>
              )}

              <div>
                <label htmlFor="admin-email" style={labelStyle}>
                  User Email ID
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email"
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="admin-password" style={labelStyle}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    style={{ ...inputStyle, paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--fg-3)',
                      padding: '4px'
                    }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }}>
                Sign In to Dashboard →
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--ink)', color: 'var(--fg)', paddingBottom: '80px' }}>
      {/* Admin Header Bar */}
      <header
        style={{
          background: 'var(--ink-2)',
          borderBottom: '1px solid var(--line)',
          padding: '20px 0'
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div>
            <span className="eyebrow" style={{ display: 'block', marginBottom: '4px' }}>
              / ADMIN CONTROL PANEL
            </span>
            <h1 className="h-display" style={{ fontSize: 'clamp(22px, 3.2vw, 34px)' }}>
              SITE MONITOR <span className="outline">&amp; ABOUT CMS</span>
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="btn btn-ghost"
              style={{ padding: '10px 14px' }}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={onBack} className="btn btn-ghost" style={{ padding: '10px 18px' }}>
              <ArrowLeft size={14} /> View Site
            </button>
            <button onClick={handleLogout} className="btn btn-primary" style={{ padding: '10px 18px' }}>
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="container" style={{ paddingTop: '40px', display: 'flex', flexDirection: 'column', gap: '36px' }}>
        {/* Live Metrics Grid */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
            <div>
              <span className="eyebrow">/ ANALYTICS OVERVIEW</span>
              <h2 style={{ fontFamily: 'var(--display)', fontSize: '20px', fontWeight: 800, textTransform: 'uppercase', marginTop: '4px' }}>
                Visitor &amp; Conversion Telemetry
              </h2>
            </div>
            <button
              onClick={() => {
                if (window.confirm('Reset visitor, WhatsApp contact, and resume download counters?')) {
                  resetAnalytics();
                }
              }}
              className="btn btn-ghost"
              style={{ padding: '8px 14px', fontSize: '11px' }}
            >
              <RotateCcw size={13} /> Reset Counters
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '20px'
            }}
          >
            <div className="kurosawa-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="eyebrow">PAGE VISITORS</span>
                <Users size={18} color="var(--acc)" />
              </div>
              <div style={{ fontFamily: 'var(--display)', fontSize: '40px', fontWeight: 900, lineHeight: 1 }}>
                {analytics.visitors}
              </div>
              <p style={{ fontSize: '12px', color: 'var(--fg-3)', marginTop: '8px' }}>
                Total tracked visits in this browser
              </p>
            </div>

            <div className="kurosawa-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="eyebrow">WHATSAPP CONTACTS</span>
                <MessageCircle size={18} color="var(--ok)" />
              </div>
              <div style={{ fontFamily: 'var(--display)', fontSize: '40px', fontWeight: 900, lineHeight: 1, color: 'var(--ok)' }}>
                {analytics.whatsappContacts}
              </div>
              <p style={{ fontSize: '12px', color: 'var(--fg-3)', marginTop: '8px' }}>
                Form submissions &amp; direct WhatsApp clicks
              </p>
            </div>

            <div className="kurosawa-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="eyebrow">RESUME DOWNLOADS</span>
                <Download size={18} color="var(--acc)" />
              </div>
              <div style={{ fontFamily: 'var(--display)', fontSize: '40px', fontWeight: 900, lineHeight: 1 }}>
                {analytics.resumeDownloads}
              </div>
              <p style={{ fontSize: '12px', color: 'var(--fg-3)', marginTop: '8px' }}>
                Hero, About, Contact &amp; Footer downloads
              </p>
            </div>

            <div className="kurosawa-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="eyebrow">DIRECT MESSAGES</span>
                <Inbox size={18} color="var(--acc)" />
              </div>
              <div style={{ fontFamily: 'var(--display)', fontSize: '40px', fontWeight: 900, lineHeight: 1 }}>
                {directMessages.length}
                <span style={{ fontSize: '18px', color: 'var(--fg-3)', fontWeight: 700 }}>
                  /{MAX_DIRECT_MESSAGES}
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--fg-3)', marginTop: '8px' }}>
                FIFO inbox queue (max {MAX_DIRECT_MESSAGES} stored)
              </p>
            </div>

            <div className="kurosawa-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="eyebrow">LOGGED EVENTS</span>
                <Activity size={18} color="var(--acc)" />
              </div>
              <div style={{ fontFamily: 'var(--display)', fontSize: '40px', fontWeight: 900, lineHeight: 1 }}>
                {analytics.activityLogs.length}
              </div>
              <p style={{ fontSize: '12px', color: 'var(--fg-3)', marginTop: '8px' }}>
                Recent tracked visitor actions
              </p>
            </div>
          </div>
        </section>

        {/* Direct Contact Messages Section (FIFO Max 10) */}
        <section className="kurosawa-card" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
            <div>
              <span className="eyebrow" style={{ display: 'block', marginBottom: '6px' }}>
                / CONTACT MESSAGES · FIFO QUEUE (MAX {MAX_DIRECT_MESSAGES})
              </span>
              <h2 style={{ fontFamily: 'var(--display)', fontSize: '20px', fontWeight: 800, textTransform: 'uppercase' }}>
                Direct Contact Messages ({directMessages.length}/{MAX_DIRECT_MESSAGES})
              </h2>
            </div>

            {directMessages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Clear all direct contact messages?')) {
                    clearDirectMessages();
                  }
                }}
                className="btn btn-ghost"
                style={{ padding: '8px 14px', fontSize: '11px' }}
              >
                <Trash2 size={13} /> Clear All
              </button>
            )}
          </div>

          {directMessages.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--fg-3)' }}>
              No direct messages received yet. Visitors can submit via the &ldquo;Send Direct&rdquo; button in the Contact section.
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {[...directMessages].reverse().map((msg, idx) => (
                <div
                  key={msg.id}
                  style={{
                    padding: '16px',
                    background: 'var(--panel-2)',
                    border: '1px solid var(--line)',
                    borderRadius: '3px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontFamily: 'var(--display)', fontSize: '13px', fontWeight: 800, color: 'var(--fg)' }}>
                        {msg.name}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontFamily: 'var(--display)', fontSize: '10px', fontWeight: 800, color: 'var(--acc)', letterSpacing: '0.1em' }}>
                          #{directMessages.length - idx}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteDirectMessage(msg.id)}
                          aria-label="Delete message"
                          style={{ color: 'var(--fg-3)', padding: '2px' }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--acc)', marginTop: '2px', wordBreak: 'break-all' }}>
                      {msg.email}
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--fg-2)', lineHeight: 1.55, marginTop: '10px' }}>
                      {msg.message}
                    </p>
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--fg-4)', borderTop: '1px solid var(--line)', paddingTop: '8px' }}>
                    {formatTime(msg.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Contact Attempts & Activity Feed */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px'
          }}
        >
          <div className="kurosawa-card" style={{ padding: '28px' }}>
            <span className="eyebrow" style={{ display: 'block', marginBottom: '8px' }}>
              / WHATSAPP CONTACT ATTEMPTS
            </span>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '18px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '18px' }}>
              Recent Inquiries ({analytics.contactLogs.length})
            </h3>
            {analytics.contactLogs.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--fg-3)' }}>
                No WhatsApp contact attempts recorded yet.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '300px', overflowY: 'auto' }}>
                {analytics.contactLogs.map((log) => (
                  <div
                    key={log.id}
                    style={{
                      padding: '12px',
                      background: 'var(--panel-2)',
                      border: '1px solid var(--line)',
                      borderRadius: '3px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '12px', fontWeight: 700, color: 'var(--fg)' }}>
                      <span>{log.name}</span>
                      <span style={{ color: 'var(--acc)', fontSize: '11px' }}>{log.source}</span>
                    </div>
                    {log.email !== '—' && (
                      <div style={{ fontSize: '11px', color: 'var(--fg-3)', marginTop: '2px' }}>{log.email}</div>
                    )}
                    <p style={{ fontSize: '12px', color: 'var(--fg-2)', marginTop: '6px' }}>{log.message}</p>
                    <div style={{ fontSize: '10px', color: 'var(--fg-4)', marginTop: '6px' }}>
                      {formatTime(log.timestamp)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="kurosawa-card" style={{ padding: '28px' }}>
            <span className="eyebrow" style={{ display: 'block', marginBottom: '8px' }}>
              / RECENT ACTIVITY STREAM
            </span>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '18px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '18px' }}>
              Live Event Feed
            </h3>
            {analytics.activityLogs.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--fg-3)' }}>
                No activity recorded yet.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '300px', overflowY: 'auto' }}>
                {analytics.activityLogs.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '10px 12px',
                      background: 'var(--panel-2)',
                      border: '1px solid var(--line)',
                      borderRadius: '3px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <span style={{ fontSize: '12px', color: 'var(--fg-2)' }}>{item.detail}</span>
                    <span style={{ fontSize: '10px', color: 'var(--fg-4)', whiteSpace: 'nowrap' }}>
                      {formatTime(item.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* About Section Editor */}
        <section className="kurosawa-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
            <div>
              <span className="eyebrow">/ ABOUT SECTION MANAGER</span>
              <h2 style={{ fontFamily: 'var(--display)', fontSize: '22px', fontWeight: 800, textTransform: 'uppercase', marginTop: '4px' }}>
                Edit About Photo &amp; Information
              </h2>
            </div>
            <button type="button" onClick={handleResetAbout} className="btn btn-ghost" style={{ padding: '8px 14px', fontSize: '11px' }}>
              <RotateCcw size={13} /> Restore Defaults
            </button>
          </div>

          {saveNotice && (
            <div
              style={{
                padding: '12px 16px',
                marginBottom: '20px',
                background: 'rgba(34, 197, 94, 0.14)',
                border: '1px solid var(--ok)',
                color: 'var(--ok)',
                fontSize: '13px',
                fontWeight: 700,
                borderRadius: '3px'
              }}
            >
              ✓ {saveNotice}
            </div>
          )}

          {photoError && (
            <div
              style={{
                padding: '12px 16px',
                marginBottom: '20px',
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid #ef4444',
                color: '#ef4444',
                fontSize: '13px',
                fontWeight: 700,
                borderRadius: '3px'
              }}
            >
              {photoError}
            </div>
          )}

          <form onSubmit={handleSaveAbout} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* About-Only Picture Manager */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '20px',
                padding: '20px',
                background: 'var(--panel-2)',
                border: '1px solid var(--line)',
                borderRadius: '3px'
              }}
            >
              <img
                src={aboutForm.photo}
                alt="About section preview"
                style={{
                  width: '88px',
                  height: '88px',
                  borderRadius: '4px',
                  objectFit: 'cover',
                  border: '1px solid var(--acc)'
                }}
              />
              <div style={{ flex: '1 1 240px' }}>
                <span style={labelStyle}>About Section Profile Picture (Hero photo stays unchanged)</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '8px' }}>
                  <label className="btn btn-primary" style={{ padding: '10px 16px', cursor: 'pointer' }}>
                    <Upload size={14} /> Upload New Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setAboutForm((prev) => ({ ...prev, photo: '/rakesh.jpg' }))}
                    className="btn btn-ghost"
                    style={{ padding: '10px 16px' }}
                  >
                    Use Default (/rakesh.jpg)
                  </button>
                </div>
              </div>
            </div>

            {/* Profile Fields */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Display Name</label>
                <input
                  type="text"
                  value={aboutForm.name}
                  onChange={(e) => setAboutForm({ ...aboutForm, name: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Role / Subtitle</label>
                <input
                  type="text"
                  value={aboutForm.role}
                  onChange={(e) => setAboutForm({ ...aboutForm, role: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>College &amp; CGPA Line</label>
                <input
                  type="text"
                  value={aboutForm.collegeLine}
                  onChange={(e) => setAboutForm({ ...aboutForm, collegeLine: e.target.value })}
                  style={inputStyle}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Objective &amp; Vision (Section Lede)</label>
              <textarea
                rows="3"
                value={aboutForm.objective}
                onChange={(e) => setAboutForm({ ...aboutForm, objective: e.target.value })}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <div>
              <label style={labelStyle}>About Card Bio</label>
              <textarea
                rows="3"
                value={aboutForm.bio}
                onChange={(e) => setAboutForm({ ...aboutForm, bio: e.target.value })}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            {/* Key Bullet Points */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ ...labelStyle, marginBottom: 0 }}>Key Focus Points</label>
                <button
                  type="button"
                  onClick={handleAddBullet}
                  className="btn btn-ghost"
                  style={{ padding: '6px 12px', fontSize: '11px' }}
                >
                  <Plus size={13} /> Add Point
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {aboutForm.bullets.map((bullet, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => handleBulletChange(idx, e.target.value)}
                      style={inputStyle}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveBullet(idx)}
                      aria-label="Remove bullet"
                      style={{
                        padding: '11px',
                        border: '1px solid var(--line)',
                        borderRadius: '3px',
                        color: 'var(--fg-3)'
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlight Cards */}
            <div>
              <label style={labelStyle}>About Highlight Cards</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginTop: '8px' }}>
                {aboutForm.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '16px',
                      background: 'var(--panel-2)',
                      border: '1px solid var(--line)',
                      borderRadius: '3px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px'
                    }}
                  >
                    <span className="eyebrow">{item.num}</span>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => handleHighlightChange(idx, 'title', e.target.value)}
                      style={{ ...inputStyle, background: 'var(--panel)' }}
                    />
                    <textarea
                      rows="3"
                      value={item.desc}
                      onChange={(e) => handleHighlightChange(idx, 'desc', e.target.value)}
                      style={{ ...inputStyle, background: 'var(--panel)', resize: 'vertical' }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">
                <Save size={15} /> Save About Changes
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
