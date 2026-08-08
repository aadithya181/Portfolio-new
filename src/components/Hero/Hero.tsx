import React, { useState, useEffect } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { TransparentAvatar } from './TransparentAvatar';
import './Hero.css';

const TYPED_ROLES = [
  'Web Application Dev|',
  'Zoho Creator Expert|',
  'Deluge Scripting|',
  'Workflow Automation|',
  'API Integrations|',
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
      timeout = setTimeout(() => setCharIdx(c => c + 1), 75);
    } else if (!deleting && charIdx === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), 40);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx(i => (i + 1) % TYPED_ROLES.length);
    }

    setDisplayed(word.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx]);

  // 3D Parallax Mouse Tilt for Avatar
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* ── Left Content ── */}
          <div className="hero-text-col">
            <h2 className="hero-hi">Hi There,</h2>
            <h1 className="hero-heading">
              I'm <span className="hero-name-primary">Aadithya</span>{' '}
              <span className="hero-name-highlight">R</span>
            </h1>

            <div className="hero-typing-row">
              <span className="typing-lbl">I Am Into</span>{' '}
              <span className="typing-target">{displayed}</span>
            </div>

            {/* About Me & Resume Buttons */}
            <div className="hero-btn-wrap">
              <a
                href="#about"
                className="btn-purple-pill"
                onClick={e => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                About Me ↓
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-gold-pill"
              >
                Resume ↓
              </a>
            </div>

            {/* Social Icons Row */}
            <div className="hero-social-row">
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="LinkedIn">
                💼
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="GitHub">
                🐙
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="Twitter">
                🐦
              </a>
              <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="Telegram">
                ✈️
              </a>
              <a href={`mailto:${personalInfo.email}`} className="social-circle-btn" aria-label="Email">
                ✉️
              </a>
            </div>
          </div>

          {/* ── Right Animated Avatar Container with Background FX ── */}
          <div className="hero-avatar-col">
            <div className="hero-avatar-bg-fx">
              {/* Glowing Aura Spotlights */}
              <div className="hero-bg-glow-aura aura-indigo" />
              <div className="hero-bg-glow-aura aura-gold" />

              {/* Rotating Concentric Orbit Rings */}
              <div className="hero-orbit-ring ring-outer" />
              <div className="hero-orbit-ring ring-inner" />

              {/* Floating Sparkle Particles */}
              <span className="float-particle p1">⚡</span>
              <span className="float-particle p2">&lt;/&gt;</span>
              <span className="float-particle p3">⚛️</span>
              <span className="float-particle p4">✨</span>

              {/* Avatar Image */}
              <div
                className="avatar-standalone-wrap"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div className="avatar-transparent-container">
                  <TransparentAvatar
                    src={`${import.meta.env.BASE_URL}second-avatar.png`}
                    alt="Aadithya R 3D Half-Body Avatar"
                    className="avatar-standalone-img avatar-wave-handshake"
                    cropPercent={0.52}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
