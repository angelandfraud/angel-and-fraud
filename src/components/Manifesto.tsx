import React, { useState } from 'react';

export const Manifesto: React.FC = () => {
  // State for Flat-lay active views ('front' | 'back') for Croc, Leopard, Digital
  const [flatLayViews, setFlatLayViews] = useState({
    croc: 'front',
    leopard: 'front',
    digital: 'front',
  });

  const toggleFlatLay = (category: 'croc' | 'leopard' | 'digital') => {
    setFlatLayViews((prev) => ({
      ...prev,
      [category]: prev[category] === 'front' ? 'back' : 'front',
    }));
  };

  return (
    <div className="page-transition manifesto-page container">
      {/* House Title */}
      <section className="manifesto-header text-center">
        <span className="section-label font-mono">// BRAND CORE VALUES</span>
        <h2 className="manifesto-main-title">THE MANIFESTO & THE ARCHIVE</h2>
        <p className="manifesto-desc">
          Unveiling the blueprints behind our design atelier. Analyze our high-res flat lays, toggle front/back design maps, and explore our atelier coordinates.
        </p>
      </section>

      {/* Narrative Section */}
      <section className="narrative-section mb-16">
        <div className="narrative-card glass-panel">
          <div className="narrative-quotes">
            <blockquote>
              "To design is to deceive. The drape hides the seam; the texture mimics the wild. High fashion is the pure synthesis of this duality—the ultimate Angel and the ultimate Fraud."
            </blockquote>
            <cite className="font-mono">— CREATIVE DIRECTION, LOEWE ATELIER</cite>
          </div>
          
          <div className="narrative-text">
            <h3>THE DECEPTIVE SURFACE</h3>
            <p>
              In our debut collection, Duality, we challenge the visual hierarchy. By applying high-gloss embossing to calfskin, we simulate the scale of the crocodile (Fraud). By printing feline camouflage on liquid satin, we wrap the body in organic shadows (Leopard). By digitalizing pixelated combat patterns, we project structured defense (War).
            </p>
            <p>
              Underneath this deception lies the pure structure of our garments (Angel). Each lining is made of organic silk. Every structural seam is reinforced with high-gauge steel wire. The buttons are carved from natural corozo nuts. We hide the pure craftsmanship beneath the striking surface, rewarding those who examine the interior.
            </p>
          </div>
        </div>
      </section>

      {/* Flat Lay Archive */}
      <section className="flat-lay-archive mb-16">
        <div className="archive-title-row">
          <h3 className="section-title">// FLAT-LAY BLUEPRINTS</h3>
          <span className="font-mono text-tertiary">TAP TO FLIP DESIGN MAP</span>
        </div>

        <div className="flat-lay-grid">
          {/* Croc Flat Lay */}
          <div className="flat-lay-card glass-card" onClick={() => toggleFlatLay('croc')}>
            <div className="flat-lay-media">
              <img
                src={
                  flatLayViews.croc === 'front'
                    ? '/assets/CrocFlatLayFront.png'
                    : '/assets/CrocFlatLayBack.png'
                }
                alt="Croc Flat Lay"
                className="flat-lay-img"
              />
              <span className="flat-lay-pill font-mono">{flatLayViews.croc === 'front' ? 'FRONT VIEW' : 'BACK VIEW'}</span>
            </div>
            <div className="flat-lay-info">
              <div className="flat-lay-header font-mono">
                <span>CAT: CROC_FLAT_LAY</span>
                <span>V1.0_CROC</span>
              </div>
              <h4 className="flat-lay-name">CROC PRINT FLAT-LAY</h4>
              <p className="flat-lay-desc">
                High-definition technical placement map showing the symmetry of croc scale alignment across the front and rear panels.
              </p>
            </div>
          </div>

          {/* Leopard Flat Lay */}
          <div className="flat-lay-card glass-card" onClick={() => toggleFlatLay('leopard')}>
            <div className="flat-lay-media">
              <img
                src={
                  flatLayViews.leopard === 'front'
                    ? '/assets/LeopardFlatLayFront.png'
                    : '/assets/LeopardFlatLayBack.png'
                }
                alt="Leopard Flat Lay"
                className="flat-lay-img"
              />
              <span className="flat-lay-pill font-mono">{flatLayViews.leopard === 'front' ? 'FRONT VIEW' : 'BACK VIEW'}</span>
            </div>
            <div className="flat-lay-info">
              <div className="flat-lay-header font-mono">
                <span>CAT: LEO_FLAT_LAY</span>
                <span>V1.0_LEO</span>
              </div>
              <h4 className="flat-lay-name">LEOPARD FLUID FLAT-LAY</h4>
              <p className="flat-lay-desc">
                Satin shear flow map documenting the warp and weft alignment of leopard print threads to ensure consistent optical curves.
              </p>
            </div>
          </div>

          {/* Digital Flat Lay */}
          <div className="flat-lay-card glass-card" onClick={() => toggleFlatLay('digital')}>
            <div className="flat-lay-media">
              <img
                src={
                  flatLayViews.digital === 'front'
                    ? '/assets/DigitalFlatLayFront.png'
                    : '/assets/DigitalFlatLayBack.png'
                }
                alt="Digital Flat Lay"
                className="flat-lay-img"
              />
              <span className="flat-lay-pill font-mono">{flatLayViews.digital === 'front' ? 'FRONT VIEW' : 'BACK VIEW'}</span>
            </div>
            <div className="flat-lay-info">
              <div className="flat-lay-header font-mono">
                <span>CAT: DIGI_FLAT_LAY</span>
                <span>V1.0_DIGI</span>
              </div>
              <h4 className="flat-lay-name">DIGITAL WAR FLAT-LAY</h4>
              <p className="flat-lay-desc">
                Pixel layout chart documenting the placement of tactical camouflage segments and zippered reinforcement lines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coordinates & Blueprints Section */}
      <section className="inquiry-section" id="atelier-location">
        <div className="inquiry-wrapper">
          {/* Centered Atelier blueprints */}
          <div className="atelier-blueprints glass-panel">
            <h4 className="font-mono blueprints-title">// ATELIER COORDINATES</h4>
            <div className="coordinate-lines font-mono">
              <div className="coord-block">
                <span className="coord-header">ATELIER // BENGALURU</span>
                <span className="coord-value">12.9716° N, 77.5946° E</span>
                <span className="coord-tel">PHONE: +91 9739698927</span>
                <span className="coord-email">EMAIL: angelandfraud@gmail.com</span>
              </div>
            </div>

            <div className="design-grid-canvas">
              <div className="design-line horiz" style={{ top: '25%' }}></div>
              <div className="design-line horiz" style={{ top: '50%' }}></div>
              <div className="design-line horiz" style={{ top: '75%' }}></div>
              <div className="design-line vert" style={{ left: '25%' }}></div>
              <div className="design-line vert" style={{ left: '50%' }}></div>
              <div className="design-line vert" style={{ left: '75%' }}></div>
              
              <div className="tech-drawing-circle"></div>
              <div className="tech-drawing-circle outer"></div>
              
              <span className="blueprint-tag font-mono top-left">GRID_SCALE: 1:12</span>
              <span className="blueprint-tag font-mono top-right">REF_GLASS: DUAL_SATIN</span>
              <span className="blueprint-tag font-mono bottom-left">SYS_MORTISE: TIGHT</span>
              <span className="blueprint-tag font-mono bottom-right">© AF_2026</span>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .manifesto-page {
          padding-top: 60px;
          padding-bottom: 80px;
        }
        .manifesto-header {
          margin-bottom: 40px;
        }
        .manifesto-main-title {
          font-size: 2.2rem;
          margin-bottom: 16px;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }
        .manifesto-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          max-width: 580px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Narrative */
        .narrative-card {
          padding: 60px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          border-radius: 20px;
          align-items: center;
        }
        @media (max-width: 991px) {
          .narrative-card {
            grid-template-columns: 1fr;
            padding: 40px;
            gap: 40px;
          }
        }
        @media (max-width: 768px) {
          .narrative-card {
            padding: 24px;
            border-radius: 16px;
          }
        }
        
        .narrative-quotes blockquote {
          font-family: var(--font-serif);
          font-size: 1.4rem;
          line-height: 1.5;
          margin-bottom: 20px;
          font-style: italic;
          color: var(--text-primary);
          border-left: 3px solid var(--accent-color);
          padding-left: 20px;
        }
        @media (max-width: 768px) {
          .narrative-quotes blockquote {
            font-size: 1.15rem;
            padding-left: 14px;
          }
        }
        .narrative-quotes cite {
          font-size: 0.65rem;
          color: var(--text-tertiary);
          font-style: normal;
        }
        
        .narrative-text h3 {
          font-size: 1.1rem;
          margin-bottom: 16px;
          color: var(--text-primary);
          letter-spacing: 0.1em;
        }
        .narrative-text p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 16px;
        }
        .narrative-text p:last-child {
          margin-bottom: 0;
        }

        /* Flat Lay Grid */
        .flat-lay-archive {
          margin-bottom: 60px;
        }
        .archive-title-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 24px;
        }
        @media (max-width: 768px) {
          .archive-title-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
        }
        .archive-title-row .section-title {
          font-size: 1.2rem;
          color: var(--text-primary);
        }
        .archive-title-row span {
          font-size: 0.65rem;
        }
        
        .flat-lay-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        @media (max-width: 991px) {
          .flat-lay-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }
        @media (max-width: 768px) {
          .flat-lay-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
        
        .flat-lay-card {
          cursor: none;
        }
        @media (max-width: 1024px) {
          .flat-lay-card {
            cursor: pointer;
          }
        }
        
        .flat-lay-media {
          position: relative;
          aspect-ratio: 3/4;
          overflow: hidden;
          background: rgba(0,0,0,0.03);
          border-bottom: 1px solid var(--border-color);
        }
        .flat-lay-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .flat-lay-card:hover .flat-lay-img {
          transform: scale(1.03);
        }
        
        .flat-lay-pill {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #ffffff;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 0.55rem;
          border: 1px solid rgba(255,255,255,0.15);
        }
        
        .flat-lay-info {
          padding: 24px;
        }
        .flat-lay-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          color: var(--text-tertiary);
          margin-bottom: 8px;
        }
        .flat-lay-name {
          font-size: 0.95rem;
          color: var(--text-primary);
          margin-bottom: 8px;
        }
        .flat-lay-desc {
          font-size: 0.75rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Inquiry Section & Coordinates Wrapper */
        .inquiry-section {
          padding-top: 20px;
        }
        .inquiry-wrapper {
          display: flex;
          justify-content: center;
          width: 100%;
        }
        
        /* Atelier Blueprints Card */
        .atelier-blueprints {
          padding: 40px;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          height: 100%;
          min-height: 500px;
          width: 100%;
          max-width: 600px; /* Centered max width design */
        }
        @media (max-width: 768px) {
          .atelier-blueprints {
            padding: 24px 16px;
            border-radius: 16px;
            min-height: 400px;
          }
        }
        .blueprints-title {
          font-size: 0.75rem;
          color: var(--text-primary);
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 8px;
        }
        .coord-block {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        .coord-header {
          font-weight: bold;
          font-family: var(--font-serif);
          color: var(--text-primary);
          font-size: 0.9rem;
          letter-spacing: 0.05em;
        }
        .coord-value {
          color: var(--accent-color);
        }
        
        .design-grid-canvas {
          flex-grow: 1;
          border: 1px solid var(--border-color);
          position: relative;
          background: rgba(0,0,0,0.01);
          border-radius: 12px;
          overflow: hidden;
          min-height: 250px;
        }
        .theme-fraud .design-grid-canvas {
          background: rgba(255,255,255,0.01);
        }
        .design-line {
          position: absolute;
          background: var(--border-color);
          opacity: 0.6;
        }
        .design-line.horiz {
          width: 100%;
          height: 1px;
        }
        .design-line.vert {
          height: 100%;
          width: 1px;
        }
        
        .tech-drawing-circle {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100px;
          height: 100px;
          border: 1px dashed var(--border-color);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          opacity: 0.5;
        }
        .tech-drawing-circle.outer {
          width: 180px;
          height: 180px;
          border-style: solid;
        }
        
        .blueprint-tag {
          position: absolute;
          font-size: 0.5rem;
          color: var(--text-tertiary);
          background: var(--bg-primary);
          padding: 2px 6px;
          border: 1px solid var(--border-color);
          border-radius: 3px;
        }
        .blueprint-tag.top-left { top: 10px; left: 10px; }
        .blueprint-tag.top-right { top: 10px; right: 10px; }
        .blueprint-tag.bottom-left { bottom: 10px; left: 10px; }
        .blueprint-tag.bottom-right { bottom: 10px; right: 10px; }
      `}</style>
    </div>
  );
};
