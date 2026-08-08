import React from 'react';
import { highlightsData } from '../../data/portfolioData';
import { StatItem } from '../../types/portfolio';
import './Highlights.css';

export const Highlights: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="highlights-banner">
          {/* Stats */}
          <div className="highlights-stats-row">
            {highlightsData.stats.map((stat: StatItem, idx: number) => (
              <div key={idx} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="highlights-summary">
            <span className="summary-label">Key Domain Impact: </span>
            <span>{highlightsData.summaryText}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
