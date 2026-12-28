import React from 'react';
import Gallery from './Gallery';
import Ridge from './Ridge';
import { projects } from '../data/site';

const toolsOf = (project) => project.tools.join(', ');

const detailsOf = (project) => (
  <>
    {project.points.map((point) => <p key={point}>{point}</p>)}
    <h3>Built with</h3>
    <p>{toolsOf(project)}</p>
    {project.link && <a className="text-link" href={project.link}>{project.title} on GitHub</a>}
  </>
);

const Projects = () => (
  <section id="projects" className="band is-2">
    <Ridge seed={3.2} />
    <div className="wrap">
      <h2 className="section-title">Selected projects</h2>
      <Gallery id="project" items={projects} note={toolsOf} details={detailsOf} />
    </div>
  </section>
);

export default Projects;
