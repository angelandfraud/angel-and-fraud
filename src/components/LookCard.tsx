import React, { useState } from 'react';
import { Eye } from 'lucide-react';

export interface LookItem {
  id: number;
  folderName: string;
  name: string;
  type: 'angel' | 'fraud';
  specCode: string;
  description: string;
  materials: string[];
  sizes: string[];
}

interface LookCardProps {
  look: LookItem;
  onViewDetails: (look: LookItem) => void;
}

export const LookCard: React.FC<LookCardProps> = ({ look, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);

  const img1 = `/assets/${look.folderName}/1.jpg`;
  const img2 = `/assets/${look.folderName}/2.jpg`;

  return (
    <div 
      className="glass-card look-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(look)}
    >
      {/* Image Container with Cross-Fade */}
      <div className="card-image-container">
        <img 
          src={img1} 
          alt={`${look.name} Front`} 
          className={`card-image img-front ${isHovered ? 'fade-out' : 'fade-in'}`}
        />
        <img 
          src={img2} 
          alt={`${look.name} Detail`} 
          className={`card-image img-detail ${isHovered ? 'fade-in' : 'fade-out'}`}
        />
        
        {/* Glow overlay */}
        <div className="card-glass-gloss"></div>

        {/* Category Pill */}
        <span className={`look-category font-mono ${look.type}`}>
          {look.type}
        </span>
      </div>

      {/* Card Info */}
      <div className="card-info">
        <div className="card-header font-mono">
          <span className="look-id">LOOK // 0{look.id}</span>
          <span className="look-spec">{look.specCode}</span>
        </div>
        <h3 className="look-title">{look.name}</h3>
        <p className="look-desc-short">{look.description}</p>
        
        {/* View Details Button */}
        <button className="view-details-btn font-mono">
          <Eye size={12} />
          <span>VIEW EXHIBIT</span>
        </button>
      </div>

      <style>{`
        .look-card {
          cursor: none;
          transition: var(--transition-smooth);
        }
        @media (max-width: 1024px) {
          .look-card {
            cursor: pointer;
          }
        }
        .card-image-container {
          position: relative;
          aspect-ratio: 3/4;
          width: 100%;
          overflow: hidden;
          background: rgba(0,0,0,0.03);
          border-bottom: 1px solid var(--border-color);
        }
        .card-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), 
                      opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .img-front {
          z-index: 1;
        }
        .img-detail {
          z-index: 0;
        }
        
        .fade-in {
          opacity: 1;
        }
        .fade-out {
          opacity: 0;
        }
        
        .look-card:hover .card-image {
          transform: scale(1.05);
        }
        
        .card-glass-gloss {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.15) 0%,
            transparent 50%,
            rgba(0, 0, 0, 0.05) 100%
          );
          pointer-events: none;
          z-index: 2;
        }
        
        .look-category {
          position: absolute;
          top: 16px;
          right: 16px;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.6rem;
          font-weight: 500;
          z-index: 3;
          border: 1px solid rgba(255,255,255,0.25);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
        .look-category.angel {
          background: rgba(255, 255, 255, 0.6);
          color: #7c6846;
          border-color: rgba(187, 180, 165, 0.4);
        }
        .look-category.fraud {
          background: rgba(15, 15, 18, 0.7);
          color: #ff3b30;
          border-color: rgba(255, 59, 48, 0.3);
        }
        
        .card-info {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.02));
        }
        .theme-fraud .card-info {
          background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.01));
        }
        @media (max-width: 768px) {
          .card-info {
            padding: 16px;
          }
        }
        
        .card-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          color: var(--text-tertiary);
          margin-bottom: 8px;
        }
        
        .look-title {
          font-size: 1rem;
          margin-bottom: 8px;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          transition: var(--transition-fast);
        }
        
        .look-card:hover .look-title {
          color: var(--accent-color);
        }
        
        .look-desc-short {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 20px;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex-grow: 1;
        }
        
        .view-details-btn {
          border: 1px solid var(--border-color);
          background: transparent;
          color: var(--text-primary);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.65rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          cursor: none;
          transition: var(--transition-smooth);
          width: 100%;
        }
        @media (max-width: 1024px) {
          .view-details-btn {
            cursor: pointer;
          }
        }
        
        .look-card:hover .view-details-btn {
          background: var(--text-primary);
          color: var(--bg-primary);
          border-color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};
