import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaClock, FaGift } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('Thank you for your inquiry! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get In Touch</span>
          <h2>Start Your Project Today</h2>
          <p className="section-subtitle">
            Ready to transform your space? Contact us for a free consultation and estimate
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon"><FaPhone /></div>
              <h3>Call or WhatsApp</h3>
              <p><a href="tel:+919970420073">+91 99704 20073</a></p>
              <p className="info-note">If call is missed, please SMS: "INTERIOR [ADDRESS]"</p>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaEnvelope /></div>
              <h3>Email Us</h3>
              <p><a href="mailto:info@designaddict.us">info@designaddict.us</a></p>
              <p><a href="mailto:designaddict.pune@gmail.com">designaddict.pune@gmail.com</a></p>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaClock /></div>
              <h3>Working Hours</h3>
              <p>Monday – Friday: 10:00 AM – 6:00 PM</p>
              <p>Saturday: Open (by appointment)</p>
              <p>Sunday: Closed</p>
            </div>

            <div className="info-card highlight">
              <div className="info-icon"><FaGift /></div>
              <h3>Get a Free Visit & Estimate</h3>
              <p>We offer complimentary site visits and project estimates for all inquiries in Pune and surrounding areas.</p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Project Details *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project, space type, timeline, and requirements..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
