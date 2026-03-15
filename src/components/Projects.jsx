import React from 'react';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: 'Quiz Game (Web App)',
    description: 'Developed a fully functional multiple-choice quiz application featuring smooth UX and fluid UI animations.',
    tags: ['HTML', 'CSS', 'Javascript', 'Canva', 'Vercel'],
    github: '#',
    live: '#',
    image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Quiz Game (Java Swing App)',
    description: 'Developed a fully functional multiple-choice quiz application using Java Swing with Netbeans IDE featuring easy and enhanced GUI.',
    tags: ['Java', 'Java Swing', 'Netbeans IDE', 'Canva'],
    github: '#',
    live: '#',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Business Opportunity Recommendation System',
    description: 'Built a 95% accurate AI Business Success Predictor using advanced prompt engineering and Logistic Regression.',
    tags: ['Python', 'Machine Learning', 'Logistic Regression', 'Prompt Eng'],
    github: '#',
    live: '#',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Featured Work</h2>
        
        <div className="projects-grid">
          {projectsData.map(project => (
            <div key={project.id} className="project-card glass">
              <div className="project-image">
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} className="project-link" aria-label="Github Repo">
                      <FiGithub size={22} />
                    </a>
                    <a href={project.live} className="project-link" aria-label="Live Site">
                      <FiExternalLink size={22} />
                    </a>
                  </div>
                </div>
                <img src={project.image} alt={project.title} />
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
