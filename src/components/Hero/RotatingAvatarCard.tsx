import React from 'react';
import { TransparentAvatar } from './TransparentAvatar';
import './RotatingAvatarCard.css';

interface RotatingAvatarCardProps {
  avatarSrc?: string;
  name?: string;
  role?: string;
  useTransparent?: boolean;
  showFloatingBadges?: boolean;
}

export const RotatingAvatarCard: React.FC<RotatingAvatarCardProps> = ({
  avatarSrc,
  name = 'Aadithya R',
  role = 'Web Developer',
  useTransparent = false,
  showFloatingBadges = false,
}) => {
  const defaultAvatar = `${import.meta.env.BASE_URL}avatar_transparent.svg`;
  const imgSrc = avatarSrc || defaultAvatar;

  // 3D Parallax Mouse Tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <div
      className="rotating-avatar-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Outer Card with Glass / Light Shadow & Corner Dot Grids */}
      <div className="avatar-card-inner">
        {/* Top-Left Corner Dot Grid */}
        <div className="dot-grid grid-top-left">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={`tl-${i}`} className="grid-dot" />
          ))}
        </div>

        {/* Bottom-Left Corner Dot Grid */}
        <div className="dot-grid grid-bottom-left">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={`bl-${i}`} className="grid-dot" />
          ))}
        </div>

        {/* Top-Right Corner Dot Grid */}
        <div className="dot-grid grid-top-right">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={`tr-${i}`} className="grid-dot" />
          ))}
        </div>

        {/* Outer Glow Spotlight Aura */}
        <div className="avatar-bg-glow" />

        {/* Optional Floating Interactive Tech Badges around the Avatar Ring */}
        {showFloatingBadges && (
          <>
            <div className="avatar-float-badge badge-p1" title="Speed & Performance">⚡</div>
            <div className="avatar-float-badge badge-p2" title="Web Developer">&lt;/&gt;</div>
            <div className="avatar-float-badge badge-p3" title="React App Dev">⚛️</div>
            <div className="avatar-float-badge badge-p4" title="UI/UX Innovations">✨</div>
          </>
        )}

        {/* Main Circular Container */}
        <div className="circle-frame-container">
          {/* Rotating Outer Arc Ring (Clockwise) */}
          <div className="arcs-spin-layer spin-clockwise">
            <svg viewBox="0 0 400 400" className="arcs-svg" fill="none">
              <defs>
                <linearGradient id="arcGradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00D2FF" />
                  <stop offset="100%" stopColor="#1B5EF7" />
                </linearGradient>
                <linearGradient id="arcGradNavy" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
                <filter id="dotGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Arc 1: Top-Left to Top-Right Cyan/Blue gradient */}
              <path
                d="M 85 110 A 165 165 0 0 1 315 110"
                stroke="url(#arcGradBlue)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="315" cy="110" r="5.5" fill="#00D2FF" filter="url(#dotGlow)" />
              <circle cx="85" cy="110" r="4.5" fill="#1B5EF7" />

              {/* Arc 2: Right to Bottom-Left Navy/Cyan gradient */}
              <path
                d="M 365 210 A 165 165 0 0 1 135 355"
                stroke="url(#arcGradNavy)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <circle cx="135" cy="355" r="5.5" fill="#38BDF8" filter="url(#dotGlow)" />

              {/* Arc 3: Bottom-Left to Left Dark Blue */}
              <path
                d="M 90 325 A 165 165 0 0 1 45 200"
                stroke="#0B2D6E"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="45" cy="200" r="4.5" fill="#0B2D6E" />
            </svg>
          </div>

          {/* Rotating Inner Orbit Dashed Ring (Counter-Clockwise) */}
          <div className="arcs-spin-layer spin-counter-clockwise">
            <svg viewBox="0 0 400 400" className="arcs-svg" fill="none">
              <circle
                cx="200"
                cy="200"
                r="182"
                stroke="#00D2FF"
                strokeWidth="1.8"
                strokeDasharray="8 12"
                opacity="0.55"
              />
              <circle cx="382" cy="200" r="6" fill="#00D2FF" filter="url(#dotGlow)" />
              <circle cx="18" cy="200" r="4" fill="#1B5EF7" />
            </svg>
          </div>

          {/* Central Circular Avatar Photo Frame */}
          <div className="avatar-img-circle-wrap">
            {useTransparent ? (
              <TransparentAvatar
                src={imgSrc}
                alt={name}
                className="avatar-circle-img"
                cropPercent={0.48}
              />
            ) : (
              <img
                src={imgSrc}
                alt={name}
                className="avatar-circle-img"
              />
            )}
          </div>

          {/* Bottom Overlay Pill Badge */}
          <div className="avatar-name-badge">
            <h3 className="badge-name">{name}</h3>
            <span className="badge-role">{role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
