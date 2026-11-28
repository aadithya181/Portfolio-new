import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

type SkillCategoryFilter = 'All' | 'Development' | 'Low-code' | 'Tools' | 'Integrations';

interface TechTile {
  name: string;
  category: Exclude<SkillCategoryFilter, 'All'>;
  glyph: React.ReactNode;
}

const CATEGORIES: SkillCategoryFilter[] = ['All', 'Development', 'Low-code', 'Tools', 'Integrations'];

const TECH_TILES: TechTile[] = [
  {
    name: 'Zoho Creator',
    category: 'Low-code',
    glyph: (
      <svg viewBox="0 0 36 18" width="38" height="20" aria-hidden="true">
        <rect x="1" y="3" width="7" height="10" rx="1.5" fill="none" stroke="#EF4444" strokeWidth="2.1" transform="rotate(-7 4.5 8)" />
        <rect x="9.5" y="4" width="7" height="10" rx="1.5" fill="none" stroke="#22C55E" strokeWidth="2.1" transform="rotate(6 13 9)" />
        <rect x="18" y="3" width="7" height="10" rx="1.5" fill="none" stroke="#3B82F6" strokeWidth="2.1" transform="rotate(-6 21.5 8)" />
        <rect x="26.5" y="4" width="7" height="10" rx="1.5" fill="none" stroke="#F59E0B" strokeWidth="2.1" transform="rotate(7 30 9)" />
      </svg>
    ),
  },
  {
    name: 'Deluge',
    category: 'Low-code',
    glyph: <span className="tile-code-badge tile-purple">&lt;/&gt;</span>,
  },
  {
    name: 'React',
    category: 'Development',
    glyph: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" width="32" height="28" aria-hidden="true">
        <circle cx="0" cy="0" r="2.05" fill="#06B6D4" />
        <g stroke="#06B6D4" strokeWidth="1.15" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    category: 'Development',
    glyph: <span className="tile-square-badge tile-js">JS</span>,
  },
  {
    name: 'HTML',
    category: 'Development',
    glyph: <span className="tile-square-badge tile-html">5</span>,
  },
  {
    name: 'CSS',
    category: 'Development',
    glyph: <span className="tile-square-badge tile-css">3</span>,
  },
  {
    name: 'Node.js',
    category: 'Development',
    glyph: <span className="tile-square-badge tile-node">JS</span>,
  },
  {
    name: 'GitHub',
    category: 'Tools',
    glyph: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="#0F172A" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'Supabase',
    category: 'Tools',
    glyph: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="#10B981" aria-hidden="true">
        <path d="M13.5 2L4 14h7.5L10.5 22L20 10h-7.5L13.5 2z" />
      </svg>
    ),
  },
  {
    name: 'REST APIs',
    category: 'Integrations',
    glyph: <span className="tile-code-badge tile-blue">API</span>,
  },
  {
    name: 'Airtable',
    category: 'Integrations',
    glyph: <span className="tile-square-badge tile-airtable">AT</span>,
  },
  {
    name: 'Postman',
    category: 'Tools',
    glyph: <span className="tile-square-badge tile-postman">PM</span>,
  },
  {
    name: 'Figma',
    category: 'Tools',
    glyph: <span className="tile-square-badge tile-figma">Fg</span>,
  },
  {
    name: 'Webhooks',
    category: 'Integrations',
    glyph: <span className="tile-code-badge tile-indigo">⚡</span>,
  },
  {
    name: 'WhatsApp API',
    category: 'Integrations',
    glyph: <span className="tile-square-badge tile-wa">WA</span>,
  },
];

export const Skills: React.FC = () => {
  const [activeCat, setActiveCat] = useState<SkillCategoryFilter>('All');

  const visibleTiles =
    activeCat === 'All'
      ? TECH_TILES.slice(0, 10)
      : TECH_TILES.filter(t => t.category === activeCat);

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="reveal text-center skills-header">
          <span className="s-label">Technical Skills</span>
          <h2 className="s-title">What I Work With</h2>
          <p className="skills-sub">
            Core tools, platforms, and technologies honed through hands-on application development.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-tabs" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCat === cat}
              className={`skills-tab-btn${activeCat === cat ? ' active' : ''}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Tile Grid */}
        <div className="skills-tile-grid">
          {visibleTiles.map((tile, idx) => (
            <motion.div
              key={tile.name}
              className="skill-tile-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ y: -5, scale: 1.03 }}
            >
              <div className="skill-tile-icon">{tile.glyph}</div>
              <span className="skill-tile-name">{tile.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
