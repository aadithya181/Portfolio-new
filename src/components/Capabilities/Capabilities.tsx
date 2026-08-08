import React from 'react';
import { capabilitiesData } from '../../data/portfolioData';
import { CapabilityItem } from '../../types/portfolio';
import './Capabilities.css';

const CAP_ICONS: Record<string, string> = {
  'Business Applications':  '🏢',
  'Workflow Automation':     '⚙️',
  'API Integrations':        '🔗',
  'Frontend Interfaces':     '🖥️',
};

export const Capabilities: React.FC = () => {
  return (
    <section className="section section-alt">
      <div className="container">
        <div style={{ marginBottom: 'var(--s-10)' }}>
          <span className="section-label">Core Offerings</span>
          <h2 className="section-heading">What I Build</h2>
          <p className="section-sub">
            Specialized solutions delivered to transform business operations and streamline daily workflows.
          </p>
        </div>

        <div className="capabilities-grid">
          {capabilitiesData.map((item: CapabilityItem) => (
            <div key={item.id} className="cap-card">
              <div className="cap-icon">
                {CAP_ICONS[item.title] || '💡'}
              </div>
              <h3 className="cap-title">{item.title}</h3>
              <p className="cap-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
