import { useState, useEffect } from 'react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Start', id: 'hero' },
    { label: 'Ery', id: 'menu' },
    { label: 'Uniwersum', id: 'about' },
    { label: 'Archiwum', id: 'gallery' },
    { label: 'HoloNet', id: 'reservation' }
  ];

  return (
    <nav
      className={`sw-nav ${isScrolled ? 'sw-nav-scrolled' : 'sw-nav-default'}`}
      role="navigation"
      aria-label="Główna nawigacja"
    >
      <div className="sw-nav-container">
        <div className="sw-nav-row">
          <button
            onClick={() => scrollToSection('hero')}
            className="sw-brand"
            aria-label="Wróć do strony głównej"
          >
            Holopedia
          </button>

          {/* Desktop Navigation */}
          <ul className="sw-nav-list">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="sw-nav-link group"
                >
                  {item.label}
                  <span className="sw-nav-link-underline"></span>
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => scrollToSection('reservation')}
                className="sw-nav-action"
              >
                <span>Losowe hasło</span>
              </button>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sw-mobile-toggle"
            aria-label={isMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={isMenuOpen}
          >
            <span className="text-2xl leading-none" aria-hidden="true">
              {isMenuOpen ? 'x' : '≡'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="sw-mobile-menu">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className="sw-mobile-link"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
