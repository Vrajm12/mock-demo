import React from 'react';
import { FaTrophy, FaBuilding, FaPencilRuler, FaClock, FaFileInvoiceDollar, FaHandshake } from 'react-icons/fa';
import './WhyChoose.css';

const WhyChoose = () => {
  const benefits = [
    {
      Icon: FaTrophy,
      title: '18+ Years of Industry Experience',
      description: 'Proven track record in delivering exceptional interior design projects'
    },
    {
      Icon: FaBuilding,
      title: 'Residential & Commercial Expertise',
      description: 'Comprehensive solutions for homes, offices, healthcare, and hospitality'
    },
    {
      Icon: FaPencilRuler,
      title: 'Client-Specific, Customized Designs',
      description: 'Every project tailored to your unique needs and preferences'
    },
    {
      Icon: FaClock,
      title: 'Time-Bound Project Execution',
      description: 'Structured planning and timely delivery without compromising quality'
    },
    {
      Icon: FaFileInvoiceDollar,
      title: 'Free Site Visits and Estimates',
      description: 'Complimentary initial consultation and project quotation'
    },
    {
      Icon: FaHandshake,
      title: 'End-to-End Project Management',
      description: 'Professional coordination from concept to final handover'
    }
  ];

  return (
    <section className="why-choose">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Why Choose Us</span>
          <h2>Designaddict Interiors Advantage</h2>
          <p className="section-subtitle">
            What sets us apart in the interior design industry
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.Icon;
            return (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">
                  <Icon />
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
