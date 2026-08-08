import React, { useEffect, useState, useRef } from 'react';
import './Skills.css';

interface SkillItem { name: string; level: number; primary: boolean; }
interface Group { icon: string; color: string; label: string; skills: SkillItem[]; }

const GROUPS: Group[] = [
  {
    icon: '⚡', color: '#1B5EF7', label: 'Business Application Dev',
    skills: [
      { name: 'Zoho Creator', level: 95, primary: true },
      { name: 'Deluge Scripting', level: 92, primary: true },
      { name: 'Workflow Automation', level: 90, primary: true },
      { name: 'Form & Report Dev', level: 88, primary: false },
    ],
  },
  {
    icon: '⚛️', color: '#0EA5E9', label: 'Frontend Development',
    skills: [
      { name: 'React', level: 85, primary: true },
      { name: 'JavaScript', level: 88, primary: true },
      { name: 'HTML5 & CSS3', level: 90, primary: true },
      { name: 'Responsive Web Design', level: 92, primary: false },
    ],
  },
  {
    icon: '🔗', color: '#F59E0B', label: 'Integrations & APIs',
    skills: [
      { name: 'REST APIs', level: 90, primary: true },
      { name: 'Airtable Integration', level: 85, primary: false },
      { name: 'Webhooks & Services', level: 88, primary: false },
      { name: 'WhatsApp (Turn.io)', level: 82, primary: false },
    ],
  },
  {
    icon: '🛠️', color: '#6366F1', label: 'Tools & Workflow',
    skills: [
      { name: 'Git & GitHub', level: 88, primary: true },
      { name: 'VS Code', level: 90, primary: false },
      { name: 'Postman API Testing', level: 85, primary: false },
      { name: 'Figma UI Layouts', level: 80, primary: false },
    ],
  },
];

export const Skills: React.FC = () => {
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section section-alt" ref={sectionRef}>
      <div className="container">
        <div className="reveal">
          <span className="s-label">Technical Skills</span>
          <h2 className="s-title">What I Work With</h2>
          <p className="s-sub">Core tools, platforms, and technologies honed through hands-on application development.</p>
        </div>

        <div className="skills-grid">
          {GROUPS.map((g, i: number) => (
            <div key={i} className={`skill-card card reveal delay-${i + 1}`}>
              {/* Header */}
              <div className="sk-head">
                <span className="sk-icon" style={{ background: `${g.color}15`, color: g.color }}>
                  {g.icon}
                </span>
                <div>
                  <h3 className="sk-label">{g.label}</h3>
                  <div className="sk-count">{g.skills.length} core technologies</div>
                </div>
              </div>

              {/* Progress items */}
              <div className="sk-bars">
                {g.skills.map((s, si: number) => (
                  <div key={si} className="sk-bar-item">
                    <div className="sk-bar-row">
                      <span className="sk-bar-name">
                        {s.name}
                        {s.primary && <span className="sk-star" title="Primary Skill">★</span>}
                      </span>
                      <span className="sk-bar-pct">{s.level}%</span>
                    </div>
                    <div className="sk-track">
                      <div
                        className="sk-fill"
                        style={{
                          width: animated ? `${s.level}%` : '0%',
                          background: `linear-gradient(90deg, ${g.color}, ${g.color}DD)`,
                          transitionDelay: `${si * 100}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
