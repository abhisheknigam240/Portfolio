import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Awards', href: '#accomplishments' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="container header-container">
        <a href="#home" className="logo gradient-text">Portfolio.</a>
        
        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link">{link.name}</a>
              </li>
            ))}
          </ul>
          <div className="social-links">
            <a href="https://github.com/abhisheknigam240" target="_blank" rel="noreferrer" className="social-icon"><FiGithub /></a>
            <a href="https://www.linkedin.com/in/abhishek-nigam-9469a3239/" target="_blank" rel="noreferrer" className="social-icon"><FiLinkedin /></a>
            <a href="mailto:abhisheknigam240@gmail.com" className="btn btn-primary btn-sm">Let\'s Talk</a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''} glass`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li className="mobile-socials">
            <a href="https://github.com/abhisheknigam240" target="_blank" rel="noreferrer"><FiGithub size={24} /></a>
            <a href="https://www.linkedin.com/in/abhishek-nigam-9469a3239/" target="_blank" rel="noreferrer"><FiLinkedin size={24} /></a>
            <a href="mailto:abhisheknigam240@gmail.com"><FiMail size={24} /></a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
