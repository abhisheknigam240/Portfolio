import React from 'react';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="hero-greeting">Hi, my name is</span>
          <h1 className="hero-title">
            <span className="gradient-text">Abhishek Nigam</span><br />
            Software Developer.
          </h1>
          <p className="hero-description">
            I'm a dedicated MCA student at the Institute of Engineering and Technology, Lucknow (2024-2026).
            I am passionate about software development, machine learning, and building intuitive digital experiences.
            I thrive in collaborative environments and love solving complex problems with code.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects <FiArrowRight />
            </a>
            <a href="/resume.pdf" download="Abhishek_Nigam_Resume.pdf" className="btn btn-outline" target="_blank" rel="noreferrer">
              Download Resume <FiDownload />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="shape-1"></div>
          <div className="shape-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
