import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../../data/portfolioData';
import './Certifications.css';

export const Certifications: React.FC = () => (
  <section id="certifications" className="section certifications-section">
    <div className="container">
      <div className="reveal text-center cert-header">
        <span className="s-label">Certifications</span>
        <h2 className="s-title">Certifications &amp; Training</h2>
        <p className="cert-sub">
          Professional certifications and verified courses in critical thinking, low-code architecture, and web development.
        </p>
      </div>

      <div className="certifications-grid">
        {certificationsData.map((cert, idx) => (
          <div key={cert.id} className={`cert-card reveal delay-${(idx % 2) + 1}`}>
            <div className="cert-card-top">
              <div className="cert-icon-box">
                <Award size={20} strokeWidth={2.1} />
              </div>
              <span className="cert-verified-pill">
                <CheckCircle2 size={13} strokeWidth={2.4} />
                {cert.badge}
              </span>
            </div>

            <div className="cert-body">
              <h3 className="cert-title">{cert.title}</h3>
              <div className="cert-issuer">
                <span className="issuer-name">{cert.issuer}</span>
                <span className="issuer-dot">•</span>
                <span className="platform-tag">{cert.platform}</span>
              </div>
              <p className="cert-desc">{cert.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
