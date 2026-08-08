import React from 'react';
import { experiencesList } from '../../data/portfolioData';
import './Experience.css';

const ROADMAP_STEPS = [
  {
    stepNum: "01",
    stage: "Kickstart & Web Fundamentals",
    icon: "🎓",
    ...experiencesList[2] // Tech Veel Internship
  },
  {
    stepNum: "02",
    stage: "Specialized Low-Code Application Training",
    icon: "⚡",
    ...experiencesList[1] // Team Everest Internship
  },
  {
    stepNum: "03",
    stage: "Full-Time Web Developer Impact (2+ Years)",
    icon: "🏆",
    ...experiencesList[0] // Team Everest Employee
  }
];

export const Experience: React.FC = () => (
  <section id="experience" className="section experience-roadmap-section">
    <div className="container">
      <div className="reveal text-center">
        <span className="s-label">Career Journey Path</span>
        <h2 className="s-title">My Professional Roadmap</h2>
        <p className="roadmap-subtitle">
          From developer intern training to full-time enterprise web application developer at Team Everest.
        </p>
      </div>

      <div className="roadmap-container">
        {/* Central Road Track Line */}
        <div className="roadmap-track-line">
          <div className="roadmap-pulse-light" />
        </div>

        <div className="roadmap-steps-wrap">
          {ROADMAP_STEPS.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={item.id}
                className={`roadmap-step-row ${isEven ? 'left-step' : 'right-step'} reveal delay-${idx + 1}`}
              >
                {/* Milestone Node Badge */}
                <div className="roadmap-node">
                  <span className="node-icon">{item.icon}</span>
                  <span className="node-number">{item.stepNum}</span>
                </div>

                {/* Road Card Content */}
                <div className="roadmap-card">
                  <div className="road-card-header">
                    <div className="road-stage-tag">{item.stage}</div>
                    <span className="road-period-pill">{item.period}</span>
                  </div>

                  <h3 className="road-role">{item.role}</h3>

                  <div className="road-company-meta">
                    <span className="company-name">{item.company}</span>
                    <span className="meta-dot">·</span>
                    <span className="location-name">📍 {item.location}</span>
                    <span className="meta-dot">·</span>
                    <span className="type-badge">{item.type}</span>
                  </div>

                  <p className="road-desc">{item.description}</p>

                  <div className="road-highlights">
                    <div className="highlights-title">Key Milestones &amp; Deliverables:</div>
                    <ul className="highlights-list">
                      {item.highlights.map((h, i) => (
                        <li key={i}>
                          <span className="check-bullet">✦</span> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);
