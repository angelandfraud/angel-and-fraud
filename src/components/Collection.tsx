import React, { useState } from 'react';
import { LookCard } from './LookCard';
import type { LookItem } from './LookCard';
import { X, ArrowRight, ShieldAlert, Sparkles, Filter } from 'lucide-react';

interface CollectionProps {
  onInquireLook: (lookName: string) => void;
}

export const collectionLooks: LookItem[] = [
  {
    id: 1,
    folderName: 'New folder',
    name: 'CROC UTILITY SHELL',
    type: 'fraud',
    specCode: 'AF-CROC-01',
    description: 'An oversized tactical utility vest crafted from high-gloss crocodile embossed calfskin, integrated with heavy metallic buckles and industrial webbing.',
    materials: ['Crocodile Embossed Calfskin', 'Industrial Nylon Webbing', 'Brushed Silver Buckles'],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 2,
    folderName: 'New folder (2)',
    name: 'ANGELIC CHROME DRAPE',
    type: 'angel',
    specCode: 'AF-ANG-02',
    description: 'An ethereal asymmetric gown featuring liquid silver satin drapery that cascades elegantly across the shoulders, refracting light with a soft metallic sheen.',
    materials: ['Liquid Metallic Satin', 'Pure Mulberry Silk', 'Internal Steel Ribbing'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 3,
    folderName: 'New folder (3)',
    name: 'LEOPARD FLUID COAT',
    type: 'fraud',
    specCode: 'AF-LEO-03',
    description: 'A full-length fluid trench coat printed in high-contrast feline camouflage, featuring deep side ventilation slits and a broad structured collar.',
    materials: ['Feline Camouflage Satin', 'Viscose Twill Linings', 'Corozo Nut Buttons'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 4,
    folderName: 'New folder (4)',
    name: 'WAR DECONSTRUCTED TRENCH',
    type: 'fraud',
    specCode: 'AF-WAR-04',
    description: 'A deconstructed technical trench coat featuring structured military camouflage panels, raw hand-frayed edges, and modular sleeve attachments.',
    materials: ['Military Canvas Cotton', 'Waterproof Tech Nylon', 'Matte Black Steel Rivets'],
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 5,
    folderName: 'New folder (5)',
    name: 'SILVER COUTURE SHROUD',
    type: 'angel',
    specCode: 'AF-ANG-05',
    description: 'A structured high-neck couture shroud designed to mimic liquid glass, utilizing delicate silver mesh embroidery and transparent silk organza layers.',
    materials: ['Silver Metallic Mesh', 'Transparent Silk Organza', 'Refractive Glass Beads'],
    sizes: ['XS', 'S', 'M'],
  },
  {
    id: 6,
    folderName: 'New folder (6)',
    name: 'HYBRID CROC TROUSER',
    type: 'fraud',
    specCode: 'AF-CROC-06',
    description: 'Straight-leg utility cargo trousers featuring a hybrid paneled construction: glossy croc-embossed front leg shields merged with heavyweight canvas backs.',
    materials: ['Glossy Croc-Embossed Leather', '12oz Organic Duck Canvas', 'Stainless Steel Eyelets'],
    sizes: ['28', '30', '32', '34'],
  },
  {
    id: 7,
    folderName: 'New folder (7)',
    name: 'SATIN ASYMMETRICAL WRAP',
    type: 'angel',
    specCode: 'AF-ANG-07',
    description: 'A cowl-neck asymmetrical wrap top in pure cream satin, showcasing hand-draped elements and fluid gathers that follow organic body lines.',
    materials: ['Pure Silk Satin Crepe', 'Mother of Pearl Button Closures'],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 8,
    folderName: 'New folder (8)',
    name: 'DIGITAL GLITCH BOMBER',
    type: 'fraud',
    specCode: 'AF-WAR-08',
    description: 'A padded flight bomber jacket featuring an abstract digital pixel war print, heavy industrial ribbing, and utility zipped compartments across the sleeves.',
    materials: ['Sublimated Digital Tech Nylon', 'Thermore Padded Insulation', 'Zamac Metal Zippers'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 9,
    folderName: 'New folder (9)',
    name: 'PURE COTTON SLIP DRESS',
    type: 'angel',
    specCode: 'AF-ANG-09',
    description: 'A minimalist slip dress crafted from organic hand-woven cotton, featuring raw hem finishes, a low open back, and delicate double strap lines.',
    materials: ['100% Organic Hand-Woven Cotton', 'Natural Plant Charcoal Dye'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
];

export const Collection: React.FC<CollectionProps> = ({ onInquireLook }) => {
  const [filter, setFilter] = useState<'all' | 'angel' | 'fraud'>('all');
  const [selectedLook, setSelectedLook] = useState<LookItem | null>(null);

  const filteredLooks = collectionLooks.filter((look) => {
    if (filter === 'all') return true;
    return look.type === filter;
  });

  return (
    <div className="page-transition collection-page container">
      {/* House Header */}
      <section className="collection-header text-center">
        <span className="section-label font-mono">// LOOKBOOK DISPLAY</span>
        <h2 className="collection-main-title">THE DUALITY EXHIBIT</h2>
        <p className="collection-desc">
          Browse our structured looks. Toggle between pristine angelic drapes and raw, fraudulent camouflage textures. Hover over any piece to witness detail analysis.
        </p>
      </section>

      {/* Filter Bar */}
      <div className="filter-bar-container">
        <div className="filter-bar glass-panel">
          <div className="filter-label font-mono">
            <Filter size={12} />
            <span>FILTER DUALITY:</span>
          </div>
          <div className="filter-buttons">
            <button
              onClick={() => setFilter('all')}
              className={`filter-btn font-mono ${filter === 'all' ? 'active' : ''}`}
            >
              [ ALL LOOKS ]
            </button>
            <button
              onClick={() => setFilter('angel')}
              className={`filter-btn font-mono angel ${filter === 'angel' ? 'active' : ''}`}
            >
              <Sparkles size={10} style={{ marginRight: '4px' }} />
              [ ANGEL // PURE ]
            </button>
            <button
              onClick={() => setFilter('fraud')}
              className={`filter-btn font-mono fraud ${filter === 'fraud' ? 'active' : ''}`}
            >
              <ShieldAlert size={10} style={{ marginRight: '4px' }} />
              [ FRAUD // DECEPTIVE ]
            </button>
          </div>
        </div>
      </div>

      {/* Lookbook Grid */}
      <div className="lookbook-grid">
        {filteredLooks.map((look) => (
          <LookCard 
            key={look.id} 
            look={look} 
            onViewDetails={setSelectedLook} 
          />
        ))}
      </div>

      {/* Full-Screen Exhibit Lightbox */}
      {selectedLook && (
        <div className="lightbox-overlay">
          <div className="lightbox-container glass-panel">
            {/* Close Button */}
            <button 
              className="lightbox-close font-mono"
              onClick={() => setSelectedLook(null)}
            >
              <X size={16} />
              <span>CLOSE</span>
            </button>

            {/* Left side: Images */}
            <div className="lightbox-media-section">
              <div className="lightbox-img-wrapper">
                <img 
                  src={`/assets/${selectedLook.folderName}/1.jpg`} 
                  alt={`${selectedLook.name} Look`} 
                  className="lightbox-img" 
                />
                <span className="img-label font-mono">LOOK VIEW</span>
              </div>
              <div className="lightbox-img-wrapper">
                <img 
                  src={`/assets/${selectedLook.folderName}/2.jpg`} 
                  alt={`${selectedLook.name} Detail`} 
                  className="lightbox-img" 
                />
                <span className="img-label font-mono">DETAIL VIEW</span>
              </div>
            </div>

            {/* Right side: Information */}
            <div className="lightbox-info-section">
              <div className="info-header font-mono">
                <span className={`info-pill ${selectedLook.type}`}>{selectedLook.type}</span>
                <span>ID: {selectedLook.specCode}</span>
              </div>

              <h2 className="info-title">{selectedLook.name}</h2>
              <div className="info-separator"></div>

              <p className="info-desc">{selectedLook.description}</p>

              {/* Specifications */}
              <div className="specs-block">
                <h4 className="specs-title font-mono">// MATERIAL COMPOSITION</h4>
                <ul className="specs-list">
                  {selectedLook.materials.map((mat, i) => (
                    <li key={i} className="font-mono">{mat}</li>
                  ))}
                </ul>
              </div>

              <div className="specs-block">
                <h4 className="specs-title font-mono">// AVAILABLE SIZE MATRICES</h4>
                <div className="sizes-grid">
                  {selectedLook.sizes.map((size) => (
                    <span key={size} className="size-box font-mono">{size}</span>
                  ))}
                </div>
              </div>

              {/* Inquiry Action */}
              <button
                className="inquire-action-btn font-mono"
                onClick={() => {
                  onInquireLook(selectedLook.name);
                  setSelectedLook(null);
                }}
              >
                <span>REQUEST ATELIER VIEWING</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .collection-page {
          padding-top: 60px;
          padding-bottom: 80px;
        }
        .collection-header {
          margin-bottom: 40px;
        }
        .section-label {
          font-size: 0.7rem;
          color: var(--text-tertiary);
          letter-spacing: 0.15em;
          margin-bottom: 8px;
          display: block;
        }
        .collection-main-title {
          font-size: 2.2rem;
          margin-bottom: 16px;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }
        .collection-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          max-width: 580px;
          margin: 0 auto;
          line-height: 1.6;
        }
        
        /* Filters */
        .filter-bar-container {
          margin-bottom: 48px;
          display: flex;
          justify-content: center;
        }
        .filter-bar {
          display: flex;
          align-items: center;
          padding: 8px 24px;
          border-radius: 40px;
          gap: 20px;
        }
        @media (max-width: 768px) {
          .filter-bar {
            flex-direction: column;
            border-radius: 20px;
            padding: 16px;
            width: 100%;
            gap: 12px;
          }
        }
        .filter-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.65rem;
          color: var(--text-tertiary);
        }
        .filter-buttons {
          display: flex;
          gap: 10px;
        }
        @media (max-width: 768px) {
          .filter-buttons {
            flex-direction: column;
            width: 100%;
            gap: 8px;
          }
        }
        
        .filter-btn {
          background: transparent;
          border: 1px solid transparent;
          padding: 8px 16px;
          font-size: 0.65rem;
          color: var(--text-secondary);
          border-radius: 20px;
          cursor: none;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
        }
        @media (max-width: 768px) {
          .filter-btn {
            cursor: pointer;
            width: 100%;
          }
        }
        
        .filter-btn:hover {
          color: var(--text-primary);
          border-color: var(--border-color);
        }
        .filter-btn.active {
          color: var(--text-primary);
          background: var(--bg-primary);
          border-color: var(--border-color);
          box-shadow: 0 2px 10px rgba(0,0,0,0.03);
        }
        
        .filter-btn.angel.active {
          color: #7c6846;
          box-shadow: 0 2px 10px rgba(197, 187, 168, 0.2);
        }
        .filter-btn.fraud.active {
          color: var(--accent-color);
          box-shadow: 0 2px 10px rgba(255, 59, 48, 0.1);
        }

        /* Grid */
        .lookbook-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        @media (max-width: 991px) {
          .lookbook-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }
        @media (max-width: 768px) {
          .lookbook-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
        
        /* Lightbox */
        .lightbox-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          animation: lightboxFadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (max-width: 768px) {
          .lightbox-overlay {
            padding: 10px;
          }
        }
        
        @keyframes lightboxFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .lightbox-container {
          position: relative;
          width: 100%;
          max-width: 1200px;
          height: 100%;
          max-height: 800px;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          overflow: hidden;
          border-radius: 24px;
          animation: lightboxScaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (max-width: 991px) {
          .lightbox-container {
            grid-template-columns: 1fr;
            max-height: 90vh;
            overflow-y: auto;
          }
        }
        @media (max-width: 768px) {
          .lightbox-container {
            border-radius: 16px;
          }
        }
        
        @keyframes lightboxScaleIn {
          from { transform: scale(0.95) translateY(10px); }
          to { transform: scale(1) translateY(0); }
        }
        
        .lightbox-close {
          position: absolute;
          top: 24px;
          right: 24px;
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.65rem;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: none;
          z-index: 10;
          transition: var(--transition-fast);
        }
        @media (max-width: 1024px) {
          .lightbox-close {
            cursor: pointer;
          }
        }
        .lightbox-close:hover {
          background: var(--text-primary);
          color: var(--bg-primary);
          border-color: var(--text-primary);
        }
        
        .lightbox-media-section {
          padding: 40px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          border-right: 1px solid var(--border-color);
          background: rgba(0,0,0,0.01);
          height: 100%;
          align-content: center;
        }
        @media (max-width: 991px) {
          .lightbox-media-section {
            border-right: none;
            border-bottom: 1px solid var(--border-color);
            padding: 30px;
          }
        }
        @media (max-width: 768px) {
          .lightbox-media-section {
            grid-template-columns: 1fr;
            padding: 20px;
            gap: 16px;
          }
        }
        
        .lightbox-img-wrapper {
          position: relative;
          aspect-ratio: 3/4;
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid var(--border-color);
        }
        
        .lightbox-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .img-label {
          position: absolute;
          bottom: 10px;
          left: 10px;
          background: rgba(0,0,0,0.5);
          color: #ffffff;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.55rem;
          backdrop-filter: blur(4px);
        }
        
        .lightbox-info-section {
          padding: 50px;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          height: 100%;
        }
        @media (max-width: 991px) {
          .lightbox-info-section {
            padding: 30px;
            overflow-y: visible;
          }
        }
        @media (max-width: 768px) {
          .lightbox-info-section {
            padding: 20px;
          }
        }
        
        .info-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.7rem;
          color: var(--text-tertiary);
          margin-bottom: 16px;
        }
        .info-pill {
          padding: 2px 8px;
          border-radius: 12px;
          text-transform: uppercase;
          font-size: 0.55rem;
          font-weight: 500;
          border: 1px solid var(--border-color);
        }
        .info-pill.angel {
          background: rgba(197, 187, 168, 0.1);
          color: #7c6846;
        }
        .info-pill.fraud {
          background: rgba(255, 59, 48, 0.08);
          color: var(--accent-color);
        }
        
        .info-title {
          font-size: 1.5rem;
          color: var(--text-primary);
        }
        
        .info-separator {
          height: 1px;
          background-color: var(--border-color);
          margin: 16px 0 24px;
        }
        
        .info-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 30px;
        }
        
        .specs-block {
          margin-bottom: 24px;
        }
        
        .specs-title {
          font-size: 0.65rem;
          color: var(--text-primary);
          margin-bottom: 10px;
        }
        
        .specs-list {
          list-style: square;
          list-style-position: inside;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .specs-list li {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        
        .sizes-grid {
          display: flex;
          gap: 8px;
        }
        .size-box {
          border: 1px solid var(--border-color);
          padding: 6px 12px;
          border-radius: 4px;
          font-size: 0.7rem;
          color: var(--text-secondary);
          background: rgba(0,0,0,0.01);
          min-width: 40px;
          text-align: center;
        }
        .theme-fraud .size-box {
          background: rgba(255,255,255,0.01);
        }
        
        .inquire-action-btn {
          border: 1px solid var(--text-primary);
          background: var(--text-primary);
          color: var(--bg-primary);
          padding: 14px;
          border-radius: 30px;
          font-size: 0.7rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: none;
          transition: var(--transition-smooth);
          margin-top: auto;
        }
        @media (max-width: 1024px) {
          .inquire-action-btn {
            cursor: pointer;
            margin-top: 30px;
          }
        }
        .inquire-action-btn:hover {
          transform: translateY(-2px);
          box-shadow: var(--glass-shadow-hover);
        }
      `}</style>
    </div>
  );
};
