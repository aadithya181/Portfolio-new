import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../../data/portfolioData';
import './Certifications.css';

export const Certifications: React.FC = () => (
  <section id="certifications" className="section certifications-section">
    <div className="container">
      <motion.div
        className="text-center cert-header"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <span className="s-label">Certifications</span>
        <h2 className="s-title">Certifications &amp; Training</h2>
        <p className="cert-sub">
          Professional certifications and verified courses in critical thinking, low-code architecture, and web development.
        </p>
      </motion.div>

      <div className="certifications-grid">
        {certificationsData.map((cert, idx) => (
          <motion.div
            key={cert.id}
            className="cert-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <div className="cert-card-top">
              <motion.div
                className="cert-icon-box"
                whileHover={{ rotate: -6, scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                <Award size={20} strokeWidth={2.1} />
              </motion.div>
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
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
