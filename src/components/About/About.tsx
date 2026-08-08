import React, { useEffect, useRef, useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import './About.css';

interface StatItem { val: number; suffix: string; label: string; sub: string; }

const STATS: StatItem[] = [
  { val: 2,  suffix: '+', label: 'Years Experience', sub: 'Full-time at Team Everest' },
  { val: 6,  suffix: '+', label: 'Projects Built',   sub: 'Business apps & workflows' },
  { val: 4,  suffix: '',  label: 'API Integrations', sub: 'Airtable, WhatsApp & more' },
  { val: 16, suffix: '+', label: 'Responsibilities', sub: 'End-to-end dev lifecycle' },
];

const CountUp: React.FC<{ target: number; suffix: string; active: boolean }> = ({ target, suffix, active }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1400;
    const steps = 40;
    const step = target / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, interval);
    return () => clearInterval(timer);
  }, [active, target]);

  return <>{count}{suffix}</>;
};

export const About: React.FC = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsActive(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about-section-bg">
      <div className="container">
        {/* Title matching Screenshot 3 */}
        <div className="about-title-wrap reveal">
          <h2 className="about-main-title">
            <span className="about-icon">👤</span> About <span className="title-purple">Me</span>
          </h2>
        </div>

        {/* About Grid matching Screenshot 3 */}
        <div className="about-profile-grid">
          {/* Left: Photo Card */}
          <div className="about-photo-col reveal reveal-left delay-1">
            <div className="about-photo-card">
              <img
                src={`${import.meta.env.BASE_URL}my-portrait.png`}
                alt="Aadithya R Portrait"
                className="portrait-img"
              />
            </div>
          </div>

          {/* Right: Info Content */}
          <div className="about-info-col reveal reveal-right delay-2">
            <h3 className="about-name">I'm Aadithya R</h3>
            <div className="about-role">Web Application Developer</div>

            <p className="about-bio">
              "I am Aadithya, a Web Application Developer and low-code expert based in Chennai, India.
              I am very passionate about improving my coding skills &amp; developing applications &amp; websites.
              I build WebApps and workflow tools at Team Everest. Working for myself to improve my skills.
              Love to build full-stack solutions."
            </p>

            <div className="about-details-list">
              <div className="detail-row">
                <span className="detail-key">Email :</span>
                <span className="detail-val text-blue">{personalInfo.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">Place :</span>
                <span className="detail-val">Chennai, Tamil Nadu, India - 600114</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">Current Org :</span>
                <span className="detail-val text-purple">Team Everest (2+ Years)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid with CountUp */}
        <div className="about-stats reveal delay-3" ref={statsRef} style={{ marginTop: '2.5rem' }}>
          {STATS.map((s, i: number) => (
            <div key={i} className="a-stat-card card-animated-border">
              <div className="a-stat-val">
                <CountUp target={s.val} suffix={s.suffix} active={statsActive} />
              </div>
              <div className="a-stat-label">{s.label}</div>
              <div className="a-stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
