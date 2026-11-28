import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    // Get current visitor count from localStorage
    const currentCount = parseInt(localStorage.getItem('visitorCount') || '0', 10);
    const hasVisited = sessionStorage.getItem('hasVisited');

    // Only increment if this is a new session
    if (!hasVisited) {
      const newCount = currentCount + 1;
      localStorage.setItem('visitorCount', newCount.toString());
      sessionStorage.setItem('hasVisited', 'true');
      setVisitorCount(newCount);
    } else {
      setVisitorCount(currentCount);
    }
  }, []);

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3>Designaddict<span>Interiors</span></h3>
              <p>
                A Pune-based interior design consultancy delivering residential and commercial 
                interior solutions with creativity, functionality, and professional execution.
              </p>
              <div className="footer-stats">
                <div>
                  <strong>18+</strong>
                  <span>Years Experience</span>
                </div>
                <div>
                  <strong>500+</strong>
                  <span>Projects</span>
                </div>
              </div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <Link to="home" smooth={true} duration={500} offset={-80}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="about" smooth={true} duration={500} offset={-80}>
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="services" smooth={true} duration={500} offset={-80}>
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="projects" smooth={true} duration={500} offset={-80}>
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="contact" smooth={true} duration={500} offset={-80}>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Our Services</h4>
              <ul>
                <li>Residential Interior Design</li>
                <li>Commercial Interior Design</li>
                <li>Furniture Design</li>
                <li>Interior Decoration</li>
                <li>Project Management</li>
                <li>3D Visualization</li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact Info</h4>
              <ul className="footer-contact">
                <li>
                  <strong>Phone:</strong><br />
                  <a href="tel:+919970420073">+91 99704 20073</a>
                </li>
                <li>
                  <strong>Email:</strong><br />
                  <a href="mailto:info@designaddict.us">info@designaddict.us</a>
                </li>
                <li>
                  <strong>Location:</strong><br />
                  Pune, Maharashtra
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Designaddict Interiors. All rights reserved.</p>
            <p>Demo design and underlying code &copy; TRIVERSE SOLUTIONS LLP</p>
          </div>
          <div className="visitor-count">
            <p>Visitor Count: <span>{visitorCount.toLocaleString()}</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
