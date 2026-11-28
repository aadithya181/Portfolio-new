import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../../data/portfolioData';
import { ProjectItem } from '../../types/portfolio';
import { CaseStudyModal } from './CaseStudyModal';
import { ProjectDemoVisual } from './ProjectDemoVisual';
import './Projects.css';

export const Projects: React.FC = () => {
  const [selectedModal, setSelectedModal] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="section projects-grid-section">
      <div className="container">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="s-label">Featured Work</span>
          <h2 className="s-title">Things I&apos;ve Built</h2>
          <p className="s-sub" style={{ margin: '0 auto' }}>
            Business applications, workflow systems, and integrations — designed, built, and shipped at Team Everest.
          </p>
        </motion.div>

        <div className="projects-showcase-grid">
          {projectsData.map((p: ProjectItem, i: number) => (
            <motion.div
              key={p.id}
              className="project-card-showcase"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedModal(p)}
            >
              <div className="p-card-header">
                <span className="p-num-badge">{p.index}</span>
                <span className="p-cat-tag">{p.category.split('/')[0].trim()}</span>
              </div>

              <h3 className="p-card-title">{p.name}</h3>
              <p className="p-card-desc">{p.shortDescription}</p>

              <div className="p-demo-frame">
                <ProjectDemoVisual projectId={p.id} />
              </div>

              <div className="p-tech-list">
                {p.technologies.slice(0, 4).map((t: string, ti: number) => (
                  <span key={ti} className="p-tech-pill">{t}</span>
                ))}
              </div>

              <div className="p-card-footer">
                <span className="p-cta-text">
                  Explore Case Study &amp; Demos <span className="p-cta-arrow">→</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <CaseStudyModal project={selectedModal} onClose={() => setSelectedModal(null)} />
    </section>
  );
};
