import React from 'react';
import Ridge from './Ridge';
import { notes } from '../data/site';

// In the order the pipeline runs.
const STEPS = [
  ['Detect', 'YOLOv8 finds the objects in the scene, and SAM 2 separates each one from its background.'],
  ['Measure', 'MiDaS estimates how far away everything is.'],
  ['Reason', 'Guided by that map, a vision-language model determines where the product goes, and how large it should be.'],
  ['Blend', 'Diffusion-based image editing blends the product into the scene. We tried this as a team.'],
];

const Research = () => (
  <section id="research" className="band is-3">
    <Ridge seed={5.1} />
    <div className="wrap">
      <div className="split">
        <h2 className="approach">{notes.length ? 'Research & notes' : 'Research'}</h2>
        <div>
          <p className="lead">Where does a product belong in a picture?</p>
          <p>At CHLab, National Taiwan University, I developed ADSPA, an automated video product placement system. It looks for suitable places from semantic context, spatial layout and scene geometry. My advisor was Prof. Chih-Hung Peng.</p>
        </div>
      </div>
      <ol className="steps">
        {STEPS.map(([title, text]) => (
          <li key={title}><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
      {notes.length > 0 && (
        <ul className="notes">
          {notes.map((note) => (
            <li key={note.url}><a href={note.url}><h3>{note.title}</h3></a><p>{note.summary}</p></li>
          ))}
        </ul>
      )}
    </div>
  </section>
);

export default Research;
