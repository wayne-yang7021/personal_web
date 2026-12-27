import React from 'react';
import Ridge from './Ridge';
import { certification, education, experience, resumeUrl, tools } from '../data/site';

const About = () => (
  <section id="about" className="band is-1">
    <Ridge seed={1.3} />
    <div className="wrap">
      <div className="split">
        <h2 className="approach">About</h2>
        <div>
          <p className="lead">I am exploring computer vision, and I like combining technology with management to create practical solutions.</p>
          <p><strong>{education.degree}</strong>, {education.school}, {education.duration}.</p>
          <p>{education.teaching}</p>
          {resumeUrl && <p><a href={resumeUrl} download>Download my resume</a></p>}
        </div>
      </div>

      <ol className="jobs">
        {experience.map((job) => (
          <li key={job.organization}>
            <h3>{job.organization}</h3>
            <p className="job-role">{job.role}<br />{job.duration}</p>
            <div>{job.points.map((point) => <p key={point}>{point}</p>)}</div>
          </li>
        ))}
      </ol>

      <div className="split is-facts">
        <p><strong>Tools I use</strong><br />{tools}</p>
        <p><strong>Certification</strong><br />{certification}</p>
      </div>
    </div>
  </section>
);

export default About;
