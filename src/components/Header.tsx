import React from 'react';
import { Sparkles, Skull } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  theme: 'angel' | 'fraud';
  setTheme: (theme: 'angel' | 'fraud') => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  setCurrentPage,
  theme,
  setTheme,
}) => {
  return (
    <header className="sticky-header">
      <div className="header-container glass-panel">
        {/* Navigation Links */}
        <nav className="header-nav">
          {['home', 'collection', 'manifesto'].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`nav-link font-mono ${currentPage === page ? 'active' : ''}`}
            >
              {page}
            </button>
          ))}
        </nav>

        {/* Logo */}
        <div className="header-logo" onClick={() => setCurrentPage('home')}>
          <img 
            src="/assets/LogoBlack.png" 
            alt="Angel and Fraud Logo" 
            className="logo-img"
          />
        </div>

        {/* Duality Theme Switcher */}
        <div className="theme-toggle-container">
          <button
            onClick={() => setTheme('angel')}
            className={`theme-toggle-btn angel-btn font-mono ${theme === 'angel' ? 'active' : ''}`}
            title="Ethereal / Purity Mode"
          >
            <Sparkles size={12} className="btn-icon" />
            <span>Angel</span>
          </button>
          <button
            onClick={() => setTheme('fraud')}
            className={`theme-toggle-btn fraud-btn font-mono ${theme === 'fraud' ? 'active' : ''}`}
            title="Industrial / Deceptive Mode"
          >
            <Skull size={12} className="btn-icon" />
            <span>Fraud</span>
          </button>
        </div>
      </div>

      <style>{`
        .sticky-header {
          position: sticky;
          top: 20px;
          z-index: 100;
          width: 100%;
          padding: 0 40px;
          margin-top: 20px;
        }
        @media (max-width: 768px) {
          .sticky-header {
            padding: 0 16px;
            top: 10px;
            margin-top: 10px;
          }
        }
        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 32px;
          border-radius: 40px;
          margin: 0 auto;
          max-width: 1400px;
          transition: var(--transition-smooth);
        }
        @media (max-width: 768px) {
          .header-container {
            padding: 10px 16px;
            border-radius: 24px;
            flex-direction: column;
            gap: 12px;
          }
        }
        .header-nav {
          display: flex;
          gap: 24px;
        }
        @media (max-width: 768px) {
          .header-nav {
            gap: 16px;
            order: 2;
            width: 100%;
            justify-content: center;
          }
        }
        .nav-link {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 0.75rem;
          cursor: none;
          position: relative;
          padding: 6px 0;
          transition: var(--transition-fast);
        }
        @media (max-width: 768px) {
          .nav-link {
            cursor: pointer;
            font-size: 0.7rem;
          }
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background-color: var(--text-primary);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-link.active {
          color: var(--text-primary);
          font-weight: 500;
        }
        .nav-link.active::after, .nav-link:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }
        
        .header-logo {
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: none;
          transition: var(--transition-smooth);
        }
        @media (max-width: 768px) {
          .header-logo {
            order: 1;
            cursor: pointer;
            height: 28px;
          }
        }
        .logo-img {
          height: 100%;
          object-fit: contain;
          transition: var(--transition-smooth);
        }
        .theme-fraud .logo-img {
          filter: invert(1);
        }
        .header-logo:hover {
          transform: scale(1.05);
        }

        .theme-toggle-container {
          display: flex;
          gap: 6px;
          background: rgba(0, 0, 0, 0.05);
          padding: 4px;
          border-radius: 30px;
          border: 1px solid var(--border-color);
          transition: var(--transition-smooth);
        }
        .theme-fraud .theme-toggle-container {
          background: rgba(255, 255, 255, 0.03);
        }
        @media (max-width: 768px) {
          .theme-toggle-container {
            order: 3;
            width: 100%;
            justify-content: center;
          }
        }
        
        .theme-toggle-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          border: none;
          background: none;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 0.65rem;
          color: var(--text-tertiary);
          cursor: none;
          transition: var(--transition-smooth);
        }
        @media (max-width: 768px) {
          .theme-toggle-btn {
            cursor: pointer;
            flex: 1;
            justify-content: center;
          }
        }
        
        .theme-toggle-btn.active {
          color: var(--text-primary);
          background: var(--bg-primary);
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          border: 1px solid var(--border-color);
        }
        
        .theme-fraud .theme-toggle-btn.active {
          box-shadow: 0 4px 15px rgba(0,0,0,0.4);
        }

        .theme-toggle-btn .btn-icon {
          opacity: 0.6;
          transition: var(--transition-fast);
        }
        .theme-toggle-btn:hover .btn-icon,
        .theme-toggle-btn.active .btn-icon {
          opacity: 1;
        }
        
        .theme-toggle-btn.angel-btn.active .btn-icon {
          color: #b59b6d;
        }
        .theme-toggle-btn.fraud-btn.active .btn-icon {
          color: var(--accent-color);
        }
      `}</style>
    </header>
  );
};
