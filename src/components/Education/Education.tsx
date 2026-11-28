import React from 'react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { educationData } from '../../data/portfolioData';
import './Education.css';

export const Education: React.FC = () => (
  <section id="education" className="section section-alt education-section">
    <div className="container">
      <div className="reveal text-center edu-header">
        <span className="s-label">Education</span>
        <h2 className="s-title">Education &amp; Qualifications</h2>
        <p className="edu-sub">My academic background and qualifications.</p>
      </div>

      <div className="education-grid">
        {educationData.map((edu, idx) => (
          <div key={idx} className={`edu-card reveal delay-${idx + 1}`}>
            <div className="edu-card-top">
              <div className="edu-icon-wrap">
                <GraduationCap size={22} strokeWidth={2.1} />
              </div>
              <span className="edu-level-pill">
                {idx === 0 ? 'Postgraduate' : 'Undergraduate'}
              </span>
            </div>

            <div className="edu-content">
              <h3 className="edu-degree">{edu.degree}</h3>
              <div className="edu-institution">{edu.institution}</div>
              <div className="edu-meta-row">
                <span className="edu-meta-item">
                  <MapPin size={14} strokeWidth={2.2} className="edu-pin" />
                  {edu.location}
                </span>
                <span className="edu-meta-item">
                  <Calendar size={14} strokeWidth={2.2} className="edu-cal" />
                  {edu.period}
                </span>
              </div>
              <p className="edu-note">{edu.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
