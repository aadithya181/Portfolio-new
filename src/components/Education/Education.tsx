import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { educationData } from '../../data/portfolioData';
import './Education.css';

export const Education: React.FC = () => (
  <section id="education" className="section section-alt education-section">
    <div className="container">
      <motion.div
        className="text-center edu-header"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <span className="s-label">Education</span>
        <h2 className="s-title">Education &amp; Qualifications</h2>
        <p className="edu-sub">My academic background and qualifications.</p>
      </motion.div>

      <div className="education-grid">
        {educationData.map((edu, idx) => (
          <motion.div
            key={idx}
            className="edu-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.12 }}
            whileHover={{ y: -5 }}
          >
            <div className="edu-card-top">
              <motion.div
                className="edu-icon-wrap"
                whileHover={{ rotate: -8, scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                <GraduationCap size={22} strokeWidth={2.1} />
              </motion.div>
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
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
