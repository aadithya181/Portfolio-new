import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { ProjectItem } from '../../types/portfolio';
import { ProjectDemoVisual } from './ProjectDemoVisual';
import './CaseStudyModal.css';

interface Props { project: ProjectItem | null; onClose: () => void; }

export const CaseStudyModal: React.FC<Props> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); };
  }, [project, onClose]);

  if (!project) return null;
  const { caseStudy } = project;

  const modalContent = (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="modal-cat">{project.category}</div>
            <h2 className="modal-title">{project.name}</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close Case Study">✕</button>
        </div>

        <div className="modal-body">
          {/* Animated GIF-like Demo Visual */}
          <div style={{ marginBottom: '1.25rem' }}>
            <ProjectDemoVisual projectId={project.id} />
          </div>

          <div className="modal-section">
            <div className="modal-section-title">Overview</div>
            <p className="modal-p">{caseStudy.overview}</p>
          </div>

          <div className="modal-section">
            <div className="modal-section-title">The Problem</div>
            <p className="modal-p">{caseStudy.problem}</p>
          </div>

          <div className="modal-section">
            <div className="modal-section-title">My Role &amp; Approach</div>
            <p className="modal-p"><strong>Role:</strong> {caseStudy.role}</p>
            <p className="modal-p" style={{ marginTop: '0.5rem' }}>{caseStudy.approach}</p>
          </div>

          <div className="modal-section">
            <div className="modal-section-title">Key Features</div>
            <div className="modal-list">
              {caseStudy.keyFeatures.map((f: string, i: number) => (
                <div key={i} className="modal-item">
                  <span className="modal-icon">✅</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <div className="modal-section-title">Outcomes</div>
            <div className="modal-list">
              {caseStudy.outcomes.map((o: string, i: number) => (
                <div key={i} className="modal-item">
                  <span className="modal-icon">🎯</span>
                  <span>{o}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <div className="modal-section-title">Technologies</div>
            <div className="modal-tags">
              {project.technologies.map((t: string, i: number) => (
                <span key={i} className="tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
};
