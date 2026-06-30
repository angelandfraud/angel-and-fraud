import React, { useState } from 'react';
import { ArrowRight, Sparkles, ShieldAlert } from 'lucide-react';

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
  const [activePanel, setActivePanel] = useState<number | null>(null);

  const flagshipLooks = [
    {
      id: 1,
      image: '/assets/Front_Croc.png',
      title: 'CROC CONVICTION',
      subtitle: 'LOOK 01 // FRAUD DESTRUCTION',
      desc: 'Heavy croc embossing overlaid with raw, industrial utility hardware.',
      tag: 'fraud',
    },
    {
      id: 2,
      image: '/assets/Front_Leopard.png',
      title: 'LEOPARD SILK',
      subtitle: 'LOOK 03 // TEXTURED SHEEN',
      desc: 'Liquid satin drapery printed with organic, high-contrast feline camouflage.',
      tag: 'fraud',
    },
    {
      id: 3,
      image: '/assets/Front_War.png',
      title: 'DIGITAL WAR',
      subtitle: 'LOOK 04 // TACTICAL GLITCH',
      desc: 'Multi-layer pixelated military camouflage synthesized with structured techwear.',
      tag: 'fraud',
    },
  ];

  return (
    <div className="page-transition home-page">
      <section className="hero-title-section text-center">
        <span className="subtitle-brand font-mono">COUTURE COLLECTION // VOL. I</span>
      </section>

      {/* Flagship Split Panel */}
      <section className="flagship-split-container container">
        <div className="split-panels-wrapper">
          {flagshipLooks.map((look, index) => (
            <div
              key={look.id}
              className={`split-panel glass-panel ${
                activePanel === index ? 'expanded' : activePanel !== null ? 'collapsed' : ''
              }`}
              onMouseEnter={() => setActivePanel(index)}
              onMouseLeave={() => setActivePanel(null)}
              onClick={() => setCurrentPage('collection')}
            >
              <div 
                className="panel-image-bg"
                style={{ backgroundImage: `url(${look.image})` }}
              ></div>
              <div className="panel-overlay"></div>
              
              {/* Content within Panel */}
              <div className="panel-content">
                <span className="panel-subtitle font-mono">{look.subtitle}</span>
                <h2 className="panel-title">{look.title}</h2>
                <p className="panel-desc">{look.desc}</p>
                <div className="panel-explore font-mono">
                  <span>VIEW LOOKBOOK</span>
                  <ArrowRight size={12} />
                </div>
              </div>

              {/* Tag indicator */}
              <div className="panel-tag font-mono">
                {look.tag === 'angel' ? <Sparkles size={12} /> : <ShieldAlert size={12} />}
                <span>{look.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Manifesto */}
      <section className="manifesto-intro-section container">
        <div className="manifesto-grid glass-panel">
          <div className="manifesto-header">
            <h2 className="section-title">THE MANIFESTO</h2>
            <div className="duality-indicator font-mono">
              <span>ANGEL</span>
              <span className="separator">/</span>
              <span>FRAUD</span>
            </div>
          </div>
          
          <div className="manifesto-body">
            <p className="manifesto-lead">
              We operate in the space between the pristine and the deceptive. High fashion is a beautiful lie—a mask constructed of exquisite materials to alter our state of presence.
            </p>
            <div className="manifesto-columns">
              <div className="manifesto-col">
                <h4 className="font-mono col-header">// THE ANGEL (PURITY)</h4>
                <p>
                  Representing the structure, the skeleton, and the raw cotton drapery. Angel is the geometry of space. It is characterized by clean lines, organic silver glows, silk sheen, and structural perfection that celebrates architectural presence.
                </p>
              </div>
              <div className="manifesto-col">
                <h4 className="font-mono col-header">// THE FRAUD (DECEPTION)</h4>
                <p>
                  Representing the texture, the surface embellishment, and organic camouflage. Fraud is croc prints, leopard spots, and digital war paints. It is the surface tension that captures attention, demanding scrutiny through hyper-realistic texture.
                </p>
              </div>
            </div>

            <div className="manifesto-action-row">
              <button 
                onClick={() => setCurrentPage('collection')} 
                className="action-btn font-mono"
              >
                <span>ENTER THE COLLECTION</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .home-page {
          padding-bottom: 80px;
        }
        .hero-title-section {
          padding: 80px 20px 40px;
        }
        @media (max-width: 768px) {
          .hero-title-section {
            padding: 40px 16px 20px;
          }
        }
        .subtitle-brand {
          font-size: 0.75rem;
          color: var(--text-tertiary);
          letter-spacing: 0.2em;
          display: block;
          margin-bottom: 12px;
        }
        .main-title {
          font-size: 4.5rem;
          line-height: 1.1;
          letter-spacing: 0.1em;
          margin-bottom: 24px;
        }
        @media (max-width: 991px) {
          .main-title {
            font-size: 3.5rem;
          }
        }
        @media (max-width: 768px) {
          .main-title {
            font-size: 2.2rem;
            letter-spacing: 0.05em;
          }
        }
        .hero-intro-text {
          font-size: 1.1rem;
          color: var(--text-secondary);
          max-width: 650px;
          margin: 0 auto;
          line-height: 1.6;
          font-weight: 300;
        }
        @media (max-width: 768px) {
          .hero-intro-text {
            font-size: 0.95rem;
          }
        }

        /* Split Panels */
        .flagship-split-container {
          margin-top: 40px;
          margin-bottom: 80px;
        }
        @media (max-width: 768px) {
          .flagship-split-container {
            margin-bottom: 40px;
          }
        }
        .split-panels-wrapper {
          display: flex;
          gap: 20px;
          height: 600px;
          width: 100%;
        }
        @media (max-width: 991px) {
          .split-panels-wrapper {
            height: 500px;
          }
        }
        @media (max-width: 768px) {
          .split-panels-wrapper {
            flex-direction: column;
            height: auto;
            gap: 16px;
          }
        }
        
        .split-panel {
          flex: 1;
          position: relative;
          overflow: hidden;
          border-radius: 20px;
          transition: flex 0.8s cubic-bezier(0.16, 1, 0.3, 1), 
                      transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.5s ease;
          height: 100%;
          cursor: none;
        }
        @media (max-width: 768px) {
          .split-panel {
            height: 350px;
            cursor: pointer;
            flex: none !important;
          }
        }
        
        .split-panel.expanded {
          flex: 1.8;
          border-color: var(--glass-border-hover);
        }
        .split-panel.collapsed {
          flex: 0.6;
          opacity: 0.6;
        }
        
        .panel-image-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .split-panel:hover .panel-image-bg {
          transform: scale(1.03);
        }
        
        .panel-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.1) 0%,
            rgba(0,0,0,0.2) 50%,
            rgba(0,0,0,0.7) 100%
          );
          z-index: 1;
        }
        .theme-fraud .panel-overlay {
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.2) 0%,
            rgba(0,0,0,0.4) 50%,
            rgba(0,0,0,0.85) 100%
          );
        }
        
        .panel-content {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 40px;
          z-index: 2;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transform: translateY(20px);
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (max-width: 768px) {
          .panel-content {
            padding: 24px;
            transform: translateY(0);
          }
        }
        .split-panel:hover .panel-content,
        .split-panel.expanded .panel-content {
          transform: translateY(0);
        }
        
        .panel-subtitle {
          font-size: 0.65rem;
          color: rgba(255,255,255,0.7);
          letter-spacing: 0.1em;
        }
        .panel-title {
          font-size: 1.8rem;
          letter-spacing: 0.05em;
          color: #ffffff;
        }
        @media (max-width: 768px) {
          .panel-title {
            font-size: 1.4rem;
          }
        }
        
        .panel-desc {
          font-size: 0.85rem;
          line-height: 1.5;
          color: rgba(255,255,255,0.8);
          max-width: 320px;
          opacity: 0;
          height: 0;
          overflow: hidden;
          transition: opacity 0.4s ease, height 0.4s ease;
        }
        .split-panel.expanded .panel-desc {
          opacity: 1;
          height: auto;
          margin-top: 4px;
        }
        @media (max-width: 768px) {
          .panel-desc {
            opacity: 1;
            height: auto;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
          }
        }
        
        .panel-explore {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.65rem;
          font-weight: 500;
          color: #ffffff;
          margin-top: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.3);
          width: fit-content;
          padding-bottom: 2px;
          transition: var(--transition-fast);
        }
        .panel-explore:hover {
          border-color: #ffffff;
        }
        
        .panel-tag {
          position: absolute;
          top: 30px;
          left: 30px;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.25);
          padding: 6px 12px;
          border-radius: 30px;
          font-size: 0.6rem;
          color: #ffffff;
          z-index: 2;
          text-transform: uppercase;
        }
        @media (max-width: 768px) {
          .panel-tag {
            top: 20px;
            left: 20px;
          }
        }

        /* Manifesto Section */
        .manifesto-intro-section {
          margin-bottom: 60px;
        }
        .manifesto-grid {
          padding: 80px;
          border-radius: 24px;
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 80px;
        }
        @media (max-width: 991px) {
          .manifesto-grid {
            padding: 50px;
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        @media (max-width: 768px) {
          .manifesto-grid {
            padding: 30px 20px;
            border-radius: 16px;
            gap: 30px;
          }
        }
        
        .section-title {
          font-size: 1.8rem;
          letter-spacing: 0.1em;
          color: var(--text-primary);
        }
        .duality-indicator {
          font-size: 0.75rem;
          color: var(--text-tertiary);
          margin-top: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .duality-indicator .separator {
          color: var(--accent-color);
        }
        
        .manifesto-lead {
          font-size: 1.25rem;
          font-weight: 300;
          line-height: 1.6;
          color: var(--text-primary);
          margin-bottom: 40px;
        }
        @media (max-width: 768px) {
          .manifesto-lead {
            font-size: 1.05rem;
            margin-bottom: 24px;
          }
        }
        
        .manifesto-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-bottom: 50px;
        }
        @media (max-width: 768px) {
          .manifesto-columns {
            grid-template-columns: 1fr;
            gap: 24px;
            margin-bottom: 30px;
          }
        }
        
        .col-header {
          font-size: 0.75rem;
          color: var(--text-primary);
          margin-bottom: 12px;
        }
        .manifesto-columns p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }
        
        .manifesto-action-row {
          border-top: 1px solid var(--border-color);
          padding-top: 40px;
        }
        @media (max-width: 768px) {
          .manifesto-action-row {
            padding-top: 24px;
          }
        }
        
        .action-btn {
          border: 1px solid var(--text-primary);
          background: transparent;
          color: var(--text-primary);
          padding: 14px 28px;
          border-radius: 40px;
          font-size: 0.75rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: none;
          transition: var(--transition-smooth);
        }
        @media (max-width: 1024px) {
          .action-btn {
            cursor: pointer;
            width: 100%;
            justify-content: center;
          }
        }
        .action-btn:hover {
          background: var(--text-primary);
          color: var(--bg-primary);
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.05);
        }
        .theme-fraud .action-btn:hover {
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
      `}</style>
    </div>
  );
};
