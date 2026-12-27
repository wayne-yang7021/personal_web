import React from 'react';
import Ridge from './Ridge';
import { projects } from '../data/site';

const Projects = () => (
  <section id="projects" className="band is-2">
    <Ridge seed={3.2} />
    <div className="wrap">
      <h2 className="section-title">Selected projects</h2>
      {projects.map((project) => (
        <article key={project.title} className="project">
          <h3 className="approach">{project.title}</h3>
          <div>
            <p>{project.description}</p>
            <p><strong>{project.tools}</strong></p>
            {project.link && <a className="text-link" href={project.link}>{project.title} on GitHub</a>}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
