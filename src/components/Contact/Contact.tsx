import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { submitToSupabase } from '../../lib/supabase';
import './Contact.css';

const INTEREST_TOPICS = [
  '💼 Full-Time Role',
  '🚀 Freelance Project',
  '⚡ Zoho & Deluge Consulting',
  '🔌 API Integration',
];

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '💼 Full-Time Role', message: '' });
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; msg: string }>({ type: null, msg: '' });
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: 'error', msg: 'Please fill out all required fields.' });
      return;
    }
    setBusy(true);
    setStatus({ type: null, msg: '' });

    try {
      // 1. Submit directly to Supabase contact_messages table
      const formattedMessage = `[Subject: ${form.subject}]\n\n${form.message}`;
      await submitToSupabase({
        full_name: form.name,
        email_address: form.email,
        message: formattedMessage,
      });

      setStatus({
        type: 'success',
        msg: 'Thank you for reaching out! Your message has been sent successfully. I will get back to you shortly.',
      });
      setForm({ name: '', email: '', subject: '💼 Full-Time Role', message: '' });
    } catch (err: any) {
      console.warn('Supabase direct insert notice:', err.message);

      // Fallback: Post to local server if Supabase credentials fail
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setStatus({
            type: 'success',
            msg: 'Thank you for reaching out! Your message has been sent successfully. I will get back to you shortly.',
          });
          setForm({ name: '', email: '', subject: '💼 Full-Time Role', message: '' });
        } else {
          setStatus({ type: 'error', msg: data.message || err.message || 'Something went wrong.' });
        }
      } catch {
        setStatus({ type: 'error', msg: err.message || 'Failed to send message. Please check connection.' });
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" className="section section-alt enhanced-contact-section">
      <div className="container">
        <div className="reveal text-center">
          <span className="s-label">Get In Touch</span>
          <h2 className="s-title">Let's Connect</h2>
          <p className="s-sub">
            Open to full-time roles, freelance projects, and business application consultations. Reach out anytime.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left Info & Quick Links */}
          <div className="contact-info reveal reveal-left delay-1">
            <div className="contact-info-card card-animated-border">
              <div className="response-time-badge">
                <span className="online-dot" /> Usually responds within 12 hours
              </div>
              <h3 className="ci-heading">I'm Available For</h3>
              <div className="availability-grid">
                {['Full-time Web Developer roles', 'Freelance business app projects', 'Zoho Creator & Deluge consulting', 'REST API & Airtable integrations'].map((item, i) => (
                  <div key={i} className="ci-item">
                    <span className="ci-check">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-links">
              {/* Email Card with Copy Button */}
              <div className="clink clink-email">
                <span className="clink-icon">✉️</span>
                <div className="clink-text-wrap">
                  <div className="clink-label">Direct Email</div>
                  <div className="clink-val">{personalInfo.email}</div>
                </div>
                <button
                  type="button"
                  className={`copy-email-btn ${copied ? 'copied' : ''}`}
                  onClick={copyEmail}
                  title="Copy Email Address"
                >
                  {copied ? '✓ Copied!' : 'Copy'}
                </button>
              </div>

              {/* LinkedIn */}
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="clink">
                <span className="clink-icon">💼</span>
                <div>
                  <div className="clink-label">LinkedIn Profile</div>
                  <div className="clink-val">Aadithya R</div>
                </div>
                <span className="clink-arrow">➔</span>
              </a>

              {/* GitHub */}
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="clink">
                <span className="clink-icon">🐙</span>
                <div>
                  <div className="clink-label">GitHub Repositories</div>
                  <div className="clink-val">github.com/aadithya181</div>
                </div>
                <span className="clink-arrow">➔</span>
              </a>
            </div>
          </div>

          {/* Form Card */}
          <div className="contact-form-card reveal reveal-right delay-2">
            {/* Quick Topic Chips */}
            <div className="topic-chips-wrap">
              <label className="f-label">Select Discussion Topic:</label>
              <div className="chips-row">
                {INTEREST_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    className={`topic-chip ${form.subject === topic ? 'active' : ''}`}
                    onClick={() => setForm(prev => ({ ...prev, subject: topic }))}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {status.type && (
              <div className={`form-status ${status.type}`}>
                <span className="status-icon">{status.type === 'success' ? '🎉' : '⚠️'}</span>
                <span>{status.msg}</span>
              </div>
            )}

            <form onSubmit={onSubmit} className="enhanced-form">
              <div className="f-row">
                <label className="f-label" htmlFor="name">Full Name <span className="req">*</span></label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="f-input"
                  placeholder="e.g. John Doe"
                  value={form.name}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="f-row">
                <label className="f-label" htmlFor="email">Email Address <span className="req">*</span></label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="f-input"
                  placeholder="your.email@example.com"
                  value={form.email}
                  onChange={onChange}
                  required
                />
              </div>

              <div className="f-row">
                <label className="f-label" htmlFor="message">Your Message <span className="req">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  className="f-input f-textarea"
                  placeholder="Tell me about your project, role, or ideas..."
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="enhanced-submit-btn"
                disabled={busy}
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                {busy ? (
                  <span className="btn-busy-flex"><span className="spinner-dot" /> Sending to Aadithya...</span>
                ) : status.type === 'success' ? (
                  <span className="btn-busy-flex"><CheckCircle2 size={17} /> Sent Successfully!</span>
                ) : (
                  <span className="btn-busy-flex">
                    Send Message
                    <motion.span
                      className="plane-float"
                      animate={{ x: [0, 3, 0], y: [0, -2, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Send size={16} strokeWidth={2.2} />
                    </motion.span>
                  </span>
                )}
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
