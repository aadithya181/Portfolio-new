import React from 'react';
import { personalInfo } from '../../data/portfolioData';
import { IconMap } from '../Icons/TechIcons';
import './ResumeCTA.css';

export const ResumeCTA: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="resume-cta-wrap">
          <div>
            <h2 className="resume-cta-heading">Want to know more about my experience?</h2>
            <p className="resume-cta-desc">
              Download my resume to explore my experience, technical skills, projects, and professional background.
            </p>
          </div>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
            download
          >
            <IconMap name="download" size={20} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};
