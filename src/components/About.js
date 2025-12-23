import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <span className="section-label">About Us</span>
          <h2>Creating Spaces That Inspire</h2>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p className="lead">
              Designaddict Interiors is a professional interior design consultancy specializing in 
              creative, functional, and customized interior solutions. Founded and led by ID Amol, 
              the studio has successfully delivered interior projects across homes, offices, showrooms, 
              healthcare, and hospitality spaces.
            </p>
            <p>
              We believe great design is a balance of aesthetics, functionality, and execution. 
              Every project is approached with a clear understanding of client needs, timelines, 
              and usability — turning ideas into thoughtfully designed environments.
            </p>
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Client-Centric Approach</h4>
                  <p>Every design tailored to your specific needs and lifestyle</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Professional Execution</h4>
                  <p>Structured planning with time-bound delivery</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>18+ Years Experience</h4>
                  <p>Proven expertise in residential and commercial projects</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" 
                alt="Modern interior design workspace"
                className="about-img"
              />
              <div className="image-overlay">
                <h3>ID Amol</h3>
                <p>Principal Designer & Founder</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
