import React, { useState, useRef } from 'react';
import { Download, Send, MessageCircle, Phone, Mail } from 'lucide-react';
import {
  recordWhatsAppContact,
  recordResumeDownload,
  recordDirectMessage
} from '../utils/portfolioStore';

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submittedMode, setSubmittedMode] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    const phoneNumber = "919363304215";
    const messageText = `Hello Rakesh S,\n\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`;

    recordWhatsAppContact({
      source: 'Contact Form',
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim()
    });
    setSubmittedMode('whatsapp');
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setSubmittedMode(null);
      setForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  const handleDirectSend = () => {
    if (formRef.current && !formRef.current.reportValidity()) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    recordDirectMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim()
    });
    setSubmittedMode('direct');

    setTimeout(() => {
      setSubmittedMode(null);
      setForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--ink)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head">
          <span className="eyebrow">/ 06 GET IN TOUCH</span>
          <h2 className="h-display h-lg">
            LET'S WORK <span className="outline">TOGETHER →</span>
          </h2>
          <p className="lede" style={{ marginTop: '16px' }}>
            Open for entry-level IT, internship, and software development opportunities. Submitting this form opens a direct chat to my WhatsApp.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'start'
          }}
        >
          {/* Direct Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="kurosawa-card" style={{ padding: '32px' }}>
              <span className="eyebrow" style={{ display: 'block', marginBottom: '12px' }}>
                DIRECT CONTACT
              </span>
              <a
                href="mailto:rakesh.tech2007@gmail.com"
                style={{
                  fontFamily: 'var(--display)',
                  fontSize: 'clamp(18px, 2.5vw, 28px)',
                  fontWeight: 800,
                  color: 'var(--fg)',
                  textDecoration: 'underline',
                  wordBreak: 'break-all',
                  display: 'block',
                  marginBottom: '20px'
                }}
              >
                rakesh.tech2007@gmail.com
              </a>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px', fontSize: '14px', color: 'var(--fg-2)' }}>
                <a
                  href="https://wa.me/919363304215"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => recordWhatsAppContact({ source: 'Direct WhatsApp Link' })}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--ok)', fontWeight: 700 }}
                >
                  <MessageCircle size={18} color="#22C55E" />
                  <span>WhatsApp: +91 9363304215</span>
                </a>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Phone size={18} color="var(--acc)" />
                  <span>Phone: +91 9363304215</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Mail size={18} color="var(--fg-2)" />
                  <span>Email: rakesh.tech2007@gmail.com</span>
                </div>
              </div>

              <a
                href="/Rakesh_S_Resume.pdf"
                download="Rakesh_S_Resume.pdf"
                onClick={() => recordResumeDownload('Contact Section')}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Download Official Resume <Download size={15} style={{ marginLeft: 6 }} />
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="kurosawa-card" style={{ padding: '32px' }}>
            <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {submittedMode && (
                <div
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(34, 197, 94, 0.15)',
                    border: '1px solid var(--ok)',
                    color: 'var(--ok)',
                    fontSize: '13px',
                    fontWeight: 700,
                    borderRadius: '2px'
                  }}
                >
                  {submittedMode === 'direct'
                    ? '✓ Message sent directly! Stored safely for Rakesh in the Admin Inbox.'
                    : '✓ Message prepared! Opening WhatsApp chat with Rakesh (+91 9363304215)...'}
                </div>
              )}

              <div>
                <label
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--fg-3)',
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'var(--panel-2)',
                    border: '1px solid var(--line)',
                    borderRadius: '3px',
                    color: 'var(--fg)',
                    fontFamily: 'var(--body)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--acc)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                />
              </div>

              <div>
                <label
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--fg-3)',
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your.email@example.com"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'var(--panel-2)',
                    border: '1px solid var(--line)',
                    borderRadius: '3px',
                    color: 'var(--fg)',
                    fontFamily: 'var(--body)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--acc)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                />
              </div>

              <div>
                <label
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--fg-3)',
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  Message
                </label>
                <textarea
                  required
                  rows="4"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your opportunity or project..."
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'var(--panel-2)',
                    border: '1px solid var(--line)',
                    borderRadius: '3px',
                    color: 'var(--fg)',
                    fontFamily: 'var(--body)',
                    fontSize: '14px',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--acc)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--line)')}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flex: '1 1 180px', justifyContent: 'center' }}
                >
                  Send to WhatsApp <MessageCircle size={15} style={{ marginLeft: 6 }} />
                </button>
                <button
                  type="button"
                  onClick={handleDirectSend}
                  className="btn btn-ghost"
                  style={{ flex: '1 1 160px', justifyContent: 'center' }}
                >
                  Send Direct <Send size={15} style={{ marginLeft: 6 }} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
