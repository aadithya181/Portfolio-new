import React from 'react';
import { personalInfo } from '../../data/portfolioData';
import './Footer.css';

const NAV = ['about','experience','skills','projects','contact'];

export const Footer: React.FC = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-hex">A</span>
          Aadithya R
        </div>

        <nav className="footer-links">
          {NAV.map(id => (
            <a key={id} href={`#${id}`} className="footer-a">
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="footer-soc" aria-label="GitHub">🐙</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="footer-soc" aria-label="LinkedIn">💼</a>
          <a href={`mailto:${personalInfo.email}`} className="footer-soc" aria-label="Email">✉️</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Aadithya R. All rights reserved.</span>
        <span>Built with React + Vite ⚡</span>
      </div>
    </div>
  </footer>
);
