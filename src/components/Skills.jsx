import React from 'react';
import { skills } from '../data/site';

const Skills = () => (
  <section id="skills" className="band is-2 is-continued">
    <div className="wrap">
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map(([name, list]) => (
          <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
