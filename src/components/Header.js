import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [searchSmallValue, setSearchSmallValue] = useState('');
  const [searchMobileValue, setSearchMobileValue] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      {!isScrolled && (
        <>
          {/* Top Bar */}
          <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="contact-info">
              <span>📞 +31 123 456 789</span>
              <span>✉️ info@kinderspeelgoed.nl</span>
            </div>
            <div className="top-bar-icons">
              👤 Inloggen | Aanmelden
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="container">
          <div className="header-content">
            <div className="header-top">
              <img src="logo.jpg" alt="Logo" className="logo-img" />
              <div className="search-container">
                <input 
                  type="text" 
                  placeholder="Zoeken..." 
                  className="search-bar" 
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
                {!searchValue && <span className="search-icon">🔍</span>}
              </div>
              <img src="/cart.png" alt="Cart" className="cart-icon" />
            </div>
            <div className="header-bottom">
              <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
                <ul>
                  <li><a href="#lasergame">Lasergame speelgoed</a></li>
                  <li><a href="#technisch">Technische bouwdozen</a></li>
                  <li><a href="#magnetisch">Magnetisch speelgoed</a></li>
                  <li><a href="#bestuurbaar">Bestuurbare auto's</a></li>
                  <li><a href="#montessori">Montessori speelgoed</a></li>
                  <li><a href="#overige">Overige</a></li>
                </ul>
              </nav>

              <button
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </div>
        </>
      )}

      {/* Scrolled Header */}
      {isScrolled && (
        <div className="scrolled-header">
          <div className="container">
            <div className="scrolled-content">
              <img src="logo.jpg" alt="Logo" className="logo-small" />
              
              <div 
                className="categories-dropdown"
                onMouseEnter={() => setIsCategoriesOpen(true)}
                onMouseLeave={() => setIsCategoriesOpen(false)}
              >
                <button className="categories-btn">
                  Categorieën ▼
                </button>
                {isCategoriesOpen && (
                  <div className="dropdown-menu">
                    <a href="#lasergame">Lasergame speelgoed</a>
                    <a href="#technisch">Technische bouwdozen</a>
                    <a href="#magnetisch">Magnetisch speelgoed</a>
                    <a href="#bestuurbaar">Bestuurbare auto's</a>
                    <a href="#montessori">Montessori speelgoed</a>
                    <a href="#overige">Overige</a>
                  </div>
                )}
              </div>
              
              <div className="search-container">
                <input 
                  type="text" 
                  placeholder="Zoeken..." 
                  className="search-small" 
                  value={searchSmallValue}
                  onChange={(e) => setSearchSmallValue(e.target.value)}
                />
                {!searchSmallValue && <span className="search-icon">🔍</span>}
              </div>
              <img src="/cart.png" alt="Cart" className="cart-small" />
              <div className="login-small">👤 Inloggen | Aanmelden</div>
            </div>
          </div>
        </div>
      )}
      
      {/* Mobile Header - Always visible on mobile */}
      <div className="mobile-header">
        <div className="container">
          <div className="mobile-content">
            <img src="logo.jpg" alt="Logo" className="logo-mobile" />
            <div className="search-container">
              <input 
                type="text" 
                placeholder="Zoeken..." 
                className="search-mobile" 
                value={searchMobileValue}
                onChange={(e) => setSearchMobileValue(e.target.value)}
              />
              {!searchMobileValue && <span className="search-icon">🔍</span>}
            </div>
            <img src="/cart.png" alt="Cart" className="cart-mobile" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;