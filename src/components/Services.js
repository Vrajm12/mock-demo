import React from 'react';
import { FaHome, FaBuilding, FaCouch, FaPalette, FaTasks, FaCube } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'Residential Interior Design',
      description: 'Custom interior solutions for apartments, villas, and housing projects designed for comfort, functionality, and lifestyle.',
      Icon: FaHome
    },
    {
      title: 'Commercial Interior Design',
      description: 'Interior design for corporate offices, showrooms, healthcare, and hospitality spaces aligned with brand identity and usage.',
      Icon: FaBuilding
    },
    {
      title: 'Furniture Design & Concept Styling',
      description: 'Custom furniture, décor planning, and styling that enhances the overall look and feel of the space.',
      Icon: FaCouch
    },
    {
      title: 'Interior Decoration',
      description: 'Material selection, lighting concepts, color planning, and decorative finishes.',
      Icon: FaPalette
    },
    {
      title: 'Project Management',
      description: 'End-to-end execution with structured planning, coordination, and time-bound delivery.',
      Icon: FaTasks
    },
    {
      title: '3D Visualization',
      description: 'Detailed 3D renderings and walkthroughs to help you visualize your space before execution.',
      Icon: FaCube
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Services</span>
          <h2>Comprehensive Interior Solutions</h2>
          <p className="section-subtitle">
            From concept to completion, we offer a full range of interior design services 
            tailored to your needs
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.Icon;
            return (
              <div key={index} className="service-card">
                <div className="service-icon">
                  <Icon />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
