import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Modern Villa Interior',
      category: 'Residential',
      description: 'Contemporary design with clean lines and natural materials',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80'
    },
    {
      title: 'Corporate Office Space',
      category: 'Commercial',
      description: 'Professional workspace promoting productivity and collaboration',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'
    },
    {
      title: 'Luxury Apartment',
      category: 'Residential',
      description: 'Elegant interior with custom furniture and premium finishes',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80'
    },
    {
      title: 'Boutique Showroom',
      category: 'Commercial',
      description: 'Stylish retail space with brand-aligned design elements',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80'
    },
    {
      title: 'Healthcare Facility',
      category: 'Commercial',
      description: 'Functional and calming environment for patient comfort',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80'
    },
    {
      title: 'Penthouse Design',
      category: 'Residential',
      description: 'Sophisticated living space with panoramic views',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Portfolio</span>
          <h2>Featured Projects</h2>
          <p className="section-subtitle">
            Explore a selection of our residential and commercial interior projects that 
            reflect our design philosophy, creativity, and execution quality
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <p>Want to see more of our work?</p>
          <a href="#contact" className="btn btn-primary">Request Portfolio</a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
