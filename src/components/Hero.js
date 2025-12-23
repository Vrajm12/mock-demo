import React from 'react';
import { Link } from 'react-scroll';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Turning Ideas Into<br />
            <span>Functional Art</span>
          </h1>
          <p className="hero-subtitle">
            Designaddict Interiors is a Pune-based interior design consultancy led by founder 
            and principal designer ID Amol, with over 18 years of experience creating bold, 
            client-specific spaces for residential and commercial environments.
          </p>
          <div className="hero-cta">
            <Link 
              to="contact" 
              smooth={true} 
              duration={500} 
              offset={-80}
              className="btn btn-primary"
            >
              Get a Free Consultation
            </Link>
            <Link 
              to="projects" 
              smooth={true} 
              duration={500} 
              offset={-80}
              className="btn btn-secondary"
            >
              View Our Work
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <h3>18+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3>100%</h3>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <Link to="about" smooth={true} duration={500} offset={-80}>
          <span></span>
          Scroll
        </Link>
      </div>
    </section>
  );
};

export default Hero;
