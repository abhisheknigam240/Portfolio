import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowUp } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo gradient-text">Portfolio.</h3>
            <p className="footer-tagline">
              Building modern digital experiences with focus on performance, 
              accessibility, and beautiful design.
            </p>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4>Get In Touch</h4>
            <p>Ready to start your next project with me?</p>
            <a href="mailto:abhisheknigam240@gmail.com" className="email-link">
              <FiMail className="icon" /> abhisheknigam240@gmail.com
            </a>
            <div className="social-container">
              <a href="https://github.com/abhisheknigam240" className="social-circle" aria-label="GitHub" target="_blank" rel="noreferrer"><FiGithub /></a>
              <a href="https://www.linkedin.com/in/abhishek-nigam-9469a3239/" className="social-circle" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FiLinkedin /></a>
              <a href="https://x.com/nigam90661" className="social-circle" aria-label="Twitter" target="_blank" rel="noreferrer"><FiTwitter /></a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Abhishek Nigam. All rights reserved.</p>
          <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
