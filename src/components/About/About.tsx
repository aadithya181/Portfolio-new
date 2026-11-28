import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Layers, Code2, Users, MapPin, Mail, Building2 } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import './About.css';

const STATS = [
  { icon: Briefcase, val: 2, suffix: '+', label: 'Years Experience' },
  { icon: Layers, val: 6, suffix: '+', label: 'Projects Built' },
  { icon: Code2, val: 4, suffix: '', label: 'API Integrations' },
  { icon: Users, val: 16, suffix: '+', label: 'Responsibilities' },
];

const CountUp: React.FC<{ target: number; suffix: string; active: boolean }> = ({ target, suffix, active }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1200;
    const steps = 36;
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
      { threshold: 0.25 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about-section-bg">
      <div className="container">
        <div className="reveal text-center about-header">
          <span className="s-label">About Me</span>
          <h2 className="s-title">About Me</h2>
          <p className="about-sub">
            Get to know more about me, my work and what drives me.
          </p>
        </div>

        <div className="about-profile-grid">
          <div className="about-photo-col reveal reveal-left delay-1">
            <div className="about-photo-card">
              <img
                src={`${import.meta.env.BASE_URL}my-portrait.png`}
                alt="Aadithya R Portrait"
                className="portrait-img"
              />
            </div>
          </div>

          <div className="about-info-col reveal reveal-right delay-2">
            <h3 className="about-name">
              I&apos;m Aadithya <span className="about-name-accent">R</span>
            </h3>
            <div className="about-role">Web Application Developer</div>

            <p className="about-bio">
              I am a Web Application Developer and low-code expert based in Chennai, India.
              I am passionate about solving problems, building impactful business applications,
              automating workflows, and supporting education programmes through technology at Team Everest.
            </p>

            <div className="about-pill-chips">
              <span className="about-chip">
                <MapPin size={14} strokeWidth={2.2} className="chip-icon-pin" />
                Chennai, India
              </span>
              <a href={`mailto:${personalInfo.email}`} className="about-chip">
                <Mail size={14} strokeWidth={2.2} className="chip-icon-mail" />
                {personalInfo.email}
              </a>
              <span className="about-chip">
                <Building2 size={14} strokeWidth={2.2} className="chip-icon-org" />
                Team Everest (2+ Years)
              </span>
            </div>
          </div>
        </div>

        <div className="about-stats-grid" ref={statsRef}>
          {STATS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={idx} className="about-stat-card reveal delay-1">
                <div className="about-stat-icon">
                  <Icon size={20} strokeWidth={2.1} />
                </div>
                <div className="about-stat-val">
                  <CountUp target={s.val} suffix={s.suffix} active={statsActive} />
                </div>
                <div className="about-stat-lbl">{s.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
