import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Layers, Code2, Users, Mail } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { RotatingAvatarCard } from './RotatingAvatarCard';
import './Hero.css';

const TYPED_ROLES = [
  'Web Application Developer',
  'Zoho Creator Expert',
  'Deluge Scripting',
  'Workflow Automation',
  'API Integrations',
];

const HERO_STATS = [
  { icon: Briefcase, value: '2+', label: 'Years Experience' },
  { icon: Layers, value: '6+', label: 'Projects Built' },
  { icon: Code2, value: '4', label: 'API Integrations' },
  { icon: Users, value: '16+', label: 'Responsibilities' },
];

export const Hero: React.FC = () => {
  const [displayed, setDisplayed] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = TYPED_ROLES[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < word.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), 70);
    } else if (!deleting && charIdx === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx(i => (i + 1) % TYPED_ROLES.length);
    }

    setDisplayed(word.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx]);

  const currentAvatarSrc = `${import.meta.env.BASE_URL}second-avatar.png`;

  return (
    <section id="home" className="hero-section">
      {/* Soft ambient wave & dot decorations */}
      <div className="hero-bg-mesh" aria-hidden="true" />
      <div className="hero-dot-cluster hero-dots-top" aria-hidden="true" />
      <div className="hero-dot-cluster hero-dots-mid" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-grid">
          {/* ── Left Content ── */}
          <motion.div
            className="hero-text-col"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-welcome-pill">
              <span aria-hidden="true">👋</span> Welcome to my Portfolio
            </div>

            <h2 className="hero-hi">Hi There,</h2>
            <h1 className="hero-heading">
              I'm <span className="hero-name-primary">Aadithya</span>{' '}
              <span className="hero-name-highlight">R</span>
            </h1>

            <div className="hero-typing-row">
              <span className="typing-lbl">I Am Into</span>{' '}
              <span className="typing-target">{displayed}</span>
            </div>

            <p className="hero-subtitle">
              I build business web applications, automate workflows, and create full-stack solutions to solve real-world problems.
            </p>

            {/* About Me & Resume Buttons */}
            <div className="hero-btn-wrap">
              <motion.a
                href="#about"
                className="btn-purple-pill"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={e => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                About Me →
              </motion.a>
              <motion.a
                href={personalInfo.resumeUrl}
                download
                className="btn-white-pill"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Resume ↓
              </motion.a>
            </div>

            {/* Social Icons Row */}
            <div className="hero-social-row">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="GitHub">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="#0A66C2">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="YouTube">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#EF4444">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="X">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href={`mailto:${personalInfo.email}`} className="social-circle-btn" aria-label="Email">
                <Mail size={17} strokeWidth={2.2} />
              </a>
            </div>
          </motion.div>

          {/* ── Right Column: Avatar + Glowing Ring ── */}
          <motion.div
            className="hero-avatar-col"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <RotatingAvatarCard
              avatarSrc={currentAvatarSrc}
              name="Aadithya R"
              role="Web Developer"
            />
          </motion.div>
        </div>

        {/* ── Bottom Stats Row (4 Glass Cards) ── */}
        <motion.div
          className="hero-stats-grid"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {HERO_STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="hero-stat-card">
                <div className="hero-stat-icon">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <div className="hero-stat-copy">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
