import { useState, useEffect } from 'react';

export default function Navbar({ config }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="nav-logo" onClick={(e) => scrollTo(e, 'home')}>
          <span className="logo-name">{config.name}</span>
          <span className="logo-divider">|</span>
          <span className="logo-title">{config.title}</span>
        </a>
        <button className="nav-toggle" aria-label="תפריט" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          <li><a href="#home" onClick={(e) => scrollTo(e, 'home')}>{config.navLinks.home}</a></li>
          <li><a href="#about" onClick={(e) => scrollTo(e, 'about')}>{config.navLinks.about}</a></li>
          <li><a href="#services" onClick={(e) => scrollTo(e, 'services')}>{config.navLinks.services}</a></li>
          <li><a href="#contact" className="nav-cta" onClick={(e) => scrollTo(e, 'contact')}>{config.navLinks.contact}</a></li>
        </ul>
      </div>
    </nav>
  );
}
