import React from 'react';
import Ridge from './Ridge';
import { education, resume, skills } from '../data/site';

const About = () => (
  <section id="about" className="band is-1">
    <Ridge seed={1.3} />
    <div className="wrap">
      <div className="split">
        <h2 className="approach">About</h2>
        <div>
          <p className="lead">I'm Wayne. I am exploring computer vision, and I like combining technology with management to create practical solutions.</p>
          {education.map((entry) => (
            <p key={entry.school}><strong>{entry.school}</strong><br />{entry.title}, {entry.dates}</p>
          ))}
          <p><a className="button is-link" href={resume.page}>Read my resume</a></p>
        </div>
      </div>
      <dl className="skills">
        {skills.map(([name, list]) => (
          <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
