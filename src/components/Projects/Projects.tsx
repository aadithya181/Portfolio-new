import React, { useState } from 'react';
import { projectsData } from '../../data/portfolioData';
import { ProjectItem } from '../../types/portfolio';
import { CaseStudyModal } from './CaseStudyModal';
import { ProjectDemoVisual } from './ProjectDemoVisual';
import './Projects.css';

export const Projects: React.FC = () => {
  const [selectedModal, setSelectedModal] = useState<ProjectItem | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section id="projects" className="section projects-grid-section">
      <div className="container">
        <div className="reveal text-center">
          <span className="s-label">Featured Work</span>
          <h2 className="s-title">Things I've Built</h2>
          <p className="s-sub" style={{ margin: '0 auto' }}>
            Business applications, workflow systems, and integrations — designed, built, and shipped at Team Everest.
          </p>
        </div>

        {/* Bug-Free 2x2 Showcase Grid */}
        <div className="projects-showcase-grid">
          {projectsData.map((p: ProjectItem, i: number) => (
            <div
              key={p.id}
              className={`project-card-showcase reveal delay-${(i % 2) + 1}`}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={() => setSelectedModal(p)}
            >
              {/* Header */}
              <div className="p-card-header">
                <span className="p-num-badge">{p.index}</span>
                <span className="p-cat-tag">{p.category.split('/')[0].trim()}</span>
              </div>

              {/* Title & Description */}
              <h3 className="p-card-title">{p.name}</h3>
              <p className="p-card-desc">{p.shortDescription}</p>

              {/* Animated Demo Visualizer Frame */}
              <div className="p-demo-frame">
                <ProjectDemoVisual projectId={p.id} />
              </div>

              {/* Tech Stack Tags */}
              <div className="p-tech-list">
                {p.technologies.slice(0, 4).map((t: string, ti: number) => (
                  <span key={ti} className="p-tech-pill">{t}</span>
                ))}
              </div>

              {/* Footer CTA */}
              <div className="p-card-footer">
                <span className="p-cta-text">Explore Case Study &amp; Demos →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CaseStudyModal project={selectedModal} onClose={() => setSelectedModal(null)} />
    </section>
  );
};
