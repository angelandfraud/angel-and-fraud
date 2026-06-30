import React from 'react';
import { Phone, Globe, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="house-footer container">
      <div className="footer-panel glass-panel">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col brand-col">
            <div className="footer-logo mb-4">
              <img 
                src="/assets/LogoBlack.png" 
                alt="Angel and Fraud Logo" 
                className="logo-img" 
                style={{ height: '24px', objectFit: 'contain' }} 
              />
            </div>
            <p className="footer-desc">
              A luxury fashion house balancing purity of form with raw, deceptive textures. Optimized for physical curation and digital distribution.
            </p>
            <div className="footer-copyright font-mono" style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
              <span>© {new Date().getFullYear()}</span>
              <img 
                src="/assets/LogoBlack.png" 
                alt="Logo" 
                className="logo-img" 
                style={{ height: '9px', objectFit: 'contain', opacity: 0.6 }} 
              />
              <span>. ALL RIGHTS RESERVED.</span>
            </div>
          </div>

          {/* Contact Details */}
          <div className="footer-col links-col">
            <h4 className="footer-col-title font-mono">COMMUNICATIONS</h4>
            <ul className="footer-links-list">
              <li>
                <a href="tel:9739698927" className="footer-link">
                  <Phone size={14} className="link-icon" />
                  <span className="font-mono">9739698927</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:angelandfraud@gmail.com" 
                  className="footer-link"
                >
                  <Mail size={14} className="link-icon" />
                  <span className="font-mono">angelandfraud@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://instagram.com/angelandfraud" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-link"
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    width="14" 
                    height="14" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    fill="none" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="link-icon"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span className="font-mono">@angelandfraud</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://angelandfraud.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-link"
                >
                  <Globe size={14} className="link-icon" />
                  <span className="font-mono">angelandfraud.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Scroll to Top */}
        <button 
          onClick={scrollToTop} 
          className="scroll-top-btn font-mono"
          title="Scroll back to top"
        >
          <span>Back to top</span>
          <ArrowUp size={12} />
        </button>
      </div>

      <style>{`
        .house-footer {
          margin-top: auto;
          padding-top: 80px;
          padding-bottom: 40px;
          position: relative;
          z-index: 10;
        }
        @media (max-width: 768px) {
          .house-footer {
            padding-top: 40px;
            padding-bottom: 20px;
          }
        }
        .footer-panel {
          padding: 60px;
          border-radius: 24px;
          position: relative;
          overflow: hidden;
        }
        @media (max-width: 991px) {
          .footer-panel {
            padding: 40px;
          }
        }
        @media (max-width: 768px) {
          .footer-panel {
            padding: 30px 20px;
            border-radius: 16px;
          }
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 60px;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }
        
        .footer-logo {
          height: 24px;
          display: flex;
          align-items: center;
          transition: var(--transition-smooth);
        }
        .logo-img {
          height: 100%;
          object-fit: contain;
          transition: var(--transition-smooth);
        }
        .theme-fraud .logo-img {
          filter: invert(1);
        }
        
        .footer-desc {
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 300;
          line-height: 1.6;
          margin-bottom: 30px;
          max-width: 380px;
        }
        
        .footer-copyright {
          color: var(--text-tertiary);
          font-size: 0.65rem;
        }
        
        .footer-col-title {
          font-size: 0.7rem;
          color: var(--text-primary);
          margin-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 8px;
        }
        @media (max-width: 768px) {
          .footer-col-title {
            margin-bottom: 16px;
          }
        }
        
        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        
        .footer-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.8rem;
          transition: var(--transition-fast);
          width: fit-content;
        }
        .footer-link:hover {
          color: var(--text-primary);
          transform: translateX(4px);
        }
        .link-icon {
          color: var(--accent-color);
          opacity: 0.8;
        }
        
        .footer-specs {
          display: flex;
          flex-direction: column;
          gap: 12px;
          color: var(--text-secondary);
          font-size: 0.7rem;
        }
        
        .scroll-top-btn {
          position: absolute;
          right: 40px;
          bottom: 40px;
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.65rem;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: none;
          box-shadow: 0 4px 10px rgba(0,0,0,0.02);
          transition: var(--transition-smooth);
        }
        @media (max-width: 768px) {
          .scroll-top-btn {
            position: static;
            margin-top: 32px;
            cursor: pointer;
            width: 100%;
            justify-content: center;
          }
        }
        .scroll-top-btn:hover {
          transform: translateY(-2px);
          background: var(--text-primary);
          color: var(--bg-primary);
          border-color: var(--text-primary);
        }
        .scroll-top-btn:hover .link-icon {
          color: var(--bg-primary);
        }
      `}</style>
    </footer>
  );
};
