import { useCart } from '../context/CartContext';
import { useState, useEffect, useRef } from 'react';

const Header = ({ toggleCart, onLogoClick }) => {
  const { totalItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartBumping, setIsCartBumping] = useState(false);
  const prevTotalItems = useRef(totalItems);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('auntyElewaTheme');
    if (!savedTheme) {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return savedTheme === 'dark';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('auntyElewaTheme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('auntyElewaTheme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (totalItems > prevTotalItems.current) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsCartBumping(true);
      const timer = setTimeout(() => setIsCartBumping(false), 300);
      return () => clearTimeout(timer);
    }
    prevTotalItems.current = totalItems;
  }, [totalItems]);

  const handleNavClick = (sectionId) => {
    if (onLogoClick) onLogoClick();
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container header-content">
        <a href="/" className="logo" onClick={(e) => { e.preventDefault(); if (onLogoClick) onLogoClick(); }}>
          <img src="/logo.png" alt="Aunty Elewa Logo" />
          <span>Aunty Elewa</span>
        </a>

        {/* Navigation Links */}
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>Home</a>
          <a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }}>About Us</a>
          <a href="#menu" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('menu'); }}>On the Menu</a>
          <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>Contact Us</a>
        </nav>

        {/* Header Actions (Cart + Mobile Toggle) */}
        <div className="header-actions">
          <button className={`theme-switch ${isDarkMode ? 'dark' : 'light'}`} onClick={() => setIsDarkMode(!isDarkMode)} aria-label="Toggle Dark Mode">
            <span className="theme-switch-thumb">
              {isDarkMode ? '🌙' : '☀️'}
            </span>
          </button>

          <button className={`cart-btn ${isCartBumping ? 'btn-pop' : ''}`} onClick={() => { toggleCart(); setIsMobileMenuOpen(false); }} aria-label="Open Cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && <span className="badge cart-badge">{totalItems}</span>}
          </button>

          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <span className="hamburger"></span>
          </button>
        </div>
      </div>
      <style>{`
        .header {
          background-color: var(--card-bg);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 1000;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          transition: all 0.3s ease;
        }
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 800;
          font-size: 1.5rem;
          color: var(--primary);
          letter-spacing: -0.02em;
          z-index: 1002;
        }
        .logo img {
          height: 40px;
          width: auto;
        }
        
        /* Navigation Actions Wrapper */
        .header-actions {
           display: flex;
           align-items: center;
           gap: 1rem;
           z-index: 1002; /* Above mobile drawer */
        }

        .nav {
          display: flex;
          align-items: center;
          gap: 2.5rem;
          margin-left: auto; /* Push nav to the right on desktop */
          margin-right: 2rem; /* Spacing before actions */
        }
        
        .nav-link {
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--text-primary);
          position: relative;
        }
        .nav-link:hover {
          color: var(--primary);
        }
        
        .theme-switch {
          background-color: var(--border);
          border: none;
          width: 42px;
          height: 22px;
          border-radius: 20px;
          position: relative;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 0 3px;
          transition: background-color 0.3s ease;
        }
        .theme-switch.dark {
          background-color: var(--primary);
        }
        .theme-switch-thumb {
          background-color: white;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          transition: transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
          transform: translateX(0);
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .theme-switch.dark .theme-switch-thumb {
          transform: translateX(20px);
        }

        .cart-btn {
          background: var(--primary-light);
          color: var(--primary);
          position: relative;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }
        .cart-btn:hover {
          transform: scale(1.05);
          background: var(--primary);
          color: white;
        }
        .cart-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          font-size: 0.7rem;
          border: 2px solid var(--card-bg);
          min-width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
        }
        .hamburger {
          display: block;
          width: 25px;
          height: 3px;
          background-color: var(--text-primary);
          position: relative;
        }
        .hamburger::before, .hamburger::after {
           content: '';
           position: absolute;
           width: 25px;
           height: 3px;
           background-color: var(--text-primary);
           left: 0;
        }
        .hamburger::before { top: -8px; }
        .hamburger::after { bottom: -8px; }

        @media (max-width: 768px) {
           .mobile-menu-btn {
             display: block;
           }
           .nav {
             position: fixed;
             top: 0;
             right: 0;
             height: 100vh;
             width: 80%;
             max-width: 300px;
             background: var(--card-bg);
             flex-direction: column;
             align-items: flex-start;
             padding: 6rem 2rem;
             box-shadow: -5px 0 15px rgba(0,0,0,0.1);
             transform: translateX(100%);
             transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
             visibility: hidden;
             margin: 0; /* Reset desktop margin */
             z-index: 1001;
           }
           .nav.nav-open {
             transform: translateX(0);
             visibility: visible;
           }
           .nav-link {
             font-size: 1.25rem;
             width: 100%;
             padding: 1rem 0;
             border-bottom: 1px solid var(--border);
           }
        }
      `}</style>
    </header>
  );
};

export default Header;
