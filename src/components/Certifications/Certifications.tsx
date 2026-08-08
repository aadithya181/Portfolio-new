import React from 'react';
import { certificationsData } from '../../data/portfolioData';
import './Certifications.css';

export const Certifications: React.FC = () => (
  <section id="certifications" className="section certifications-section">
    <div className="container">
      <div className="reveal text-center">
        <span className="s-label">Credentials &amp; Coursework</span>
        <h2 className="s-title">Certifications &amp; Training</h2>
        <p className="s-sub">
          Professional certifications and verified courses in critical thinking, low-code architecture, and web development.
        </p>
      </div>

      <div className="certifications-grid">
        {certificationsData.map((cert, idx) => (
          <div key={cert.id} className={`cert-card reveal delay-${(idx % 2) + 1}`}>
            <div className="cert-card-header">
              <div className="cert-icon-box">{cert.icon}</div>
              <span className="cert-badge">{cert.badge}</span>
            </div>

            <div className="cert-body">
              <h3 className="cert-title">{cert.title}</h3>
              <div className="cert-issuer">
                <span className="issuer-name">{cert.issuer}</span>
                <span className="issuer-dot">·</span>
                <span className="platform-tag">{cert.platform}</span>
              </div>
              <p className="cert-desc">{cert.description}</p>
            </div>

            <div className="cert-footer">
              <span className="cert-verified-check">✓ Verified Credential</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
