import React from 'react';
import Ridge from './Ridge';
import { notes } from '../data/site';

// In the order the pipeline runs.
const STEPS = [
  ['Detect', 'Object detection finds what is already in the picture.'],
  ['Measure', 'Depth estimation (MiDaS) works out how far away each thing is.'],
  ['Reason', 'A vision-language model reads the context of the scene.'],
  ['Place', 'With a diffusion model, the pipeline predicts the best insertion point by context, occlusion and lighting.'],
];

const Research = () => (
  <section id="research" className="band is-3">
    <Ridge seed={5.1} />
    <div className="wrap">
      <div className="split">
        <h2 className="approach">{notes.length ? 'Research & notes' : 'Research'}</h2>
        <div>
          <p className="lead">Where does a product belong in a picture?</p>
          <p>At CHLab, National Taiwan University, I developed a visual product placement pipeline. It builds a structured description of a scene, then decides where a new object fits.</p>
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
