import React from 'react';
import { processSteps } from '../../data/portfolioData';
import { ProcessStep } from '../../types/portfolio';
import './Process.css';

export const Process: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 'var(--s-12)' }}>
          <span className="section-label">Development Methodology</span>
          <h2 className="section-heading">How I Approach a Problem</h2>
          <p className="section-sub">
            A structured 5-step engineering methodology ensuring requirements turn into robust applications.
          </p>
        </div>

        <div className="process-steps">
          {processSteps.map((step: ProcessStep) => (
            <div key={step.number} className="process-step">
              <div className="step-number">{step.number}</div>
              <div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
