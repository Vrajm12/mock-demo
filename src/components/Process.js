import React from 'react';
import './Process.css';

const Process = () => {
  const steps = [
    {
      number: '01',
      title: 'Understanding Client Requirements',
      description: 'Initial consultation to understand your vision, needs, budget, and timeline'
    },
    {
      number: '02',
      title: 'Concept Design & Space Planning',
      description: 'Creating initial design concepts with space optimization and layout planning'
    },
    {
      number: '03',
      title: '3D Visualization & Material Selection',
      description: 'Detailed 3D renderings with material, color, and finish selections'
    },
    {
      number: '04',
      title: 'Execution & Project Management',
      description: 'Professional execution with structured coordination and quality control'
    },
    {
      number: '05',
      title: 'Final Handover',
      description: 'Timely delivery with final walkthrough and post-completion support'
    }
  ];

  return (
    <section id="process" className="process">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Process</span>
          <h2>How We Work</h2>
          <p className="section-subtitle">
            A systematic approach to transform your space from concept to reality
          </p>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
