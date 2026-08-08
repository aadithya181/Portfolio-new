import React from 'react';
import { educationData } from '../../data/portfolioData';
import './Education.css';

export const Education: React.FC = () => (
  <section id="education" className="section section-alt">
    <div className="container">
      <div className="reveal">
        <span className="s-label">Academic Background</span>
        <h2 className="s-title">Education &amp; Qualifications</h2>
      </div>

      <div className="education-grid">
        {educationData.map((edu, idx) => (
          <div key={idx} className={`edu-card reveal delay-${idx + 1}`}>
            <div className="edu-icon-wrap">🎓</div>
            <div className="edu-content">
              <span className="edu-period">{edu.period}</span>
              <h3 className="edu-degree">{edu.degree}</h3>
              <div className="edu-institution">{edu.institution}</div>
              <div className="edu-location">📍 {edu.location}</div>
              <p className="edu-note">{edu.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
