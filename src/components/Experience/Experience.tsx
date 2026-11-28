import React from 'react';
import { Briefcase, GraduationCap, Laptop, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experiencesList } from '../../data/portfolioData';
import './Experience.css';

const ROADMAP_STEPS = [
  {
    nodeIcon: GraduationCap,
    nodeTheme: 'node-blue',
    badgeType: 'Internship',
    brandKind: 'code' as const,
    ...experiencesList[2], // Tech Veel
  },
  {
    nodeIcon: Laptop,
    nodeTheme: 'node-indigo',
    badgeType: 'Internship',
    brandKind: 'everest' as const,
    ...experiencesList[1], // Team Everest Intern
  },
  {
    nodeIcon: Briefcase,
    nodeTheme: 'node-violet',
    badgeType: 'Full-time',
    brandKind: 'everest' as const,
    ...experiencesList[0], // Team Everest Full-Time
  },
];

export const Experience: React.FC = () => (
  <section id="experience" className="section experience-roadmap-section">
    <div className="container">
      <div className="reveal text-center roadmap-header">
        <div className="roadmap-kicker-pill">
          <Briefcase size={14} strokeWidth={2.2} />
          <span>CAREER JOURNEY</span>
        </div>
        <h2 className="roadmap-title">
          My Professional Roadmap
          <span className="roadmap-sparkle" aria-hidden="true">✦</span>
        </h2>
        <p className="roadmap-subtitle">
          From developer intern training to a full-time web application developer at Team Everest, here&apos;s my professional journey.
        </p>
      </div>

      <div className="roadmap-container">
        {/* Central Vertical Glowing Track */}
        <div className="roadmap-track-line" aria-hidden="true">
          <div className="roadmap-pulse-light" />
        </div>

        <div className="roadmap-steps-wrap">
          {ROADMAP_STEPS.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const NodeIcon = item.nodeIcon;
            const isFullTime = item.badgeType === 'Full-time';

            return (
              <div
                key={item.id}
                className={`roadmap-step-row ${isLeft ? 'left-step' : 'right-step'} reveal delay-${idx + 1}`}
              >
                {/* Horizontal connector from card to center node */}
                <span className="roadmap-connector" aria-hidden="true" />

                {/* Central Milestone Node */}
                <div className={`roadmap-node ${item.nodeTheme}`}>
                  <NodeIcon size={20} strokeWidth={2.1} />
                </div>

                {/* Experience Card */}
                <div className="roadmap-card">
                  <div className="road-card-top">
                    <div className="road-brand-box" aria-hidden="true">
                      {item.brandKind === 'code' ? (
                        <span className="brand-code-glyph">&lt;/&gt;</span>
                      ) : (
                        <svg viewBox="0 0 28 24" width="24" height="20" fill="none">
                          <path d="M2 20L10.5 5L16.5 15L20 10L26 20H2Z" fill="#1D4ED8" />
                          <path d="M10.5 5L14 11L11.5 13L8.5 9.5L10.5 5Z" fill="#60A5FA" />
                        </svg>
                      )}
                    </div>

                    <div className="road-card-heading">
                      <h3 className="road-role">{item.role.replace(/\s*\(.*?\)/g, '')}</h3>
                      <div className="road-company-meta">
                        <span className="company-name">{item.company}</span>
                        <span className="meta-dot">•</span>
                        <span className="location-name">
                          <MapPin size={13} strokeWidth={2.2} className="pin-icon" />
                          {item.location}
                        </span>
                        <span className="meta-dot">•</span>
                        <span className={`type-badge ${isFullTime ? 'type-fulltime' : 'type-intern'}`}>
                          {item.badgeType}
                        </span>
                      </div>
                      <div className="road-period-pill">
                        <Calendar size={13} strokeWidth={2.1} />
                        <span>{item.period}</span>
                      </div>
                    </div>
                  </div>

                  <div className="road-divider" />

                  <ul className="highlights-list">
                    {item.highlights.map((h, i) => (
                      <li key={i}>
                        <CheckCircle2 size={16} strokeWidth={2.2} className="check-icon" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);
