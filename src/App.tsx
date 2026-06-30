import { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Collection } from './components/Collection';
import { Manifesto } from './components/Manifesto';
import { LiquidBackground } from './components/LiquidBackground';

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [theme, setTheme] = useState<'angel' | 'fraud'>('angel');


  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Sync theme class on document body
  useEffect(() => {
    document.body.classList.remove('theme-angel', 'theme-fraud');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Handle mobile detection and custom mouse coordinates
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth > 1024) {
        const { clientX: x, clientY: y } = e;
        if (cursorRef.current) {
          cursorRef.current.style.left = `${x}px`;
          cursorRef.current.style.top = `${y}px`;
        }
        if (followerRef.current) {
          followerRef.current.style.left = `${x}px`;
          followerRef.current.style.top = `${y}px`;
        }
      }
    };

    // Event delegation for hover states
    const handleMouseOver = (e: MouseEvent) => {
      if (window.innerWidth > 1024) {
        const target = e.target as HTMLElement;
        const isInteractive = 
          target.closest('a') || 
          target.closest('button') || 
          target.closest('.glass-card') || 
          target.closest('.glass-panel') ||
          target.closest('.header-logo') ||
          target.closest('input') ||
          target.closest('textarea') ||
          target.closest('select');
        
        if (isInteractive) {
          document.body.classList.add('link-hovered');
        } else {
          document.body.classList.remove('link-hovered');
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Callback to open mail client for Look booking
  const handleInquireLook = (lookName: string) => {
    const subject = encodeURIComponent(`Atelier Request: ${lookName}`);
    const body = encodeURIComponent(`Hello Angel & Fraud Atelier,\n\nI would like to request information/viewing for: ${lookName}.\n\nPlease let me know your availability.\n\nBest regards,\n[Your Name]`);
    window.location.href = `mailto:angelandfraud@gmail.com?subject=${subject}&body=${body}`;
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'collection':
        return <Collection onInquireLook={handleInquireLook} />;
      case 'manifesto':
        return <Manifesto />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <>
      {/* Liquid Glass Background */}
      <LiquidBackground />

      {/* Custom Cursor elements (hidden on mobile) */}
      {!isMobile && (
        <>
          <div ref={cursorRef} className="custom-cursor"></div>
          <div ref={followerRef} className="custom-cursor-follower"></div>
        </>
      )}

      {/* Header Navigation */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Pages Content */}
      <main style={{ flexGrow: 1, position: 'relative', zIndex: 1 }}>
        {renderActivePage()}
      </main>

      {/* Universal Footer */}
      <Footer />
    </>
  );
}

export default App;
