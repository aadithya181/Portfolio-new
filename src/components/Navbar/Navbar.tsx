import React, { useState, useEffect } from 'react';
import { personalInfo } from '../../data/portfolioData';
import './Navbar.css';

const LINKS = [
  { id: 'about',          label: 'About' },
  { id: 'experience',     label: 'Experience' },
  { id: 'education',      label: 'Education' },
  { id: 'skills',         label: 'Skills' },
  { id: 'projects',       label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact',        label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const pos = window.scrollY + 90;
      for (let i = LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(LINKS[i].id);
        if (el && el.offsetTop <= pos) { setActive(LINKS[i].id); break; }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goto = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#" className="nav-brand" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <span className="brand-hex">A</span>
            <span>Aadithya R</span>
            <span className="brand-online-dot" aria-hidden="true" />
          </a>

          <nav className="nav-links">
            {LINKS.map(l => (
              <a key={l.id} href={`#${l.id}`}
                className={`nav-a${active === l.id ? ' active' : ''}`}
                onClick={e => goto(e, l.id)}>
                {l.label}
              </a>
            ))}
          </nav>

          <a href={personalInfo.resumeUrl} download className="btn btn-primary nav-cta"
            style={{ fontSize: '0.83rem', padding: '0.5rem 1.1rem' }}>
            Resume ↓
          </a>

          <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            <span style={{ transform: open ? 'rotate(45deg) translate(5px, 5px)' : '' }} />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span style={{ transform: open ? 'rotate(-45deg) translate(5px, -5px)' : '' }} />
          </button>
        </div>
      </header>

      <div className={`nav-drawer${open ? ' open' : ''}`}>
        {LINKS.map(l => (
          <a key={l.id} href={`#${l.id}`}
            className={`drawer-a${active === l.id ? ' active' : ''}`}
            onClick={e => goto(e, l.id)}>
            {l.label}
          </a>
        ))}
        <div className="drawer-divider" />
        <a href={personalInfo.resumeUrl} download className="btn btn-primary" style={{ justifyContent: 'center' }}>
          Download Resume
        </a>
      </div>
    </>
  );
};
