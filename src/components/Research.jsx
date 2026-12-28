import React from 'react';
import Ridge from './Ridge';
import { notes, research } from '../data/site';

// In the order the pipeline runs.
const STEPS = [
  ['Detect', 'YOLOv8 detects objects in the scene, while SAM 2 generates segmentation masks to isolate individual objects and capture their boundaries.'],
  ['Measure', 'MiDaS estimates relative depth from individual video frames, providing spatial cues about the scene and the relationships between objects.'],
  ['Reason', 'A vision-language model combines semantic context with spatial and depth information to determine suitable placement locations, product scale, and potential occlusions.'],
  ['Blend', 'We explored diffusion-based image editing to integrate inserted products into the scene and improve the visual consistency of the final result.'],
];

const Research = () => (
  <section id="research" className="band is-3">
    <Ridge seed={5.1} />
    <div className="wrap">
      <div className="split">
        <h2 className="approach">{notes.length ? 'Research & notes' : 'Research'}</h2>
        <div className="reading">
          <p className="lead">How can AI determine where a product naturally belongs in a video?</p>
          <p>At CHLab, I worked on ADSPA, an automated video product placement system that explores how computer vision and generative AI can enable personalized video advertising.</p>
          <p>My research focused on understanding the semantic context, spatial layout, and depth of a scene to determine suitable product placement locations, scale, and occlusion. I also explored diffusion-based image editing to integrate products naturally into the footage.</p>
          <p className="research-info">
            <strong>{research.role}</strong><br />
            {research.organization}, {research.university}<br />
            {research.dates}<br />
            Advisor: {research.advisor}
          </p>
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
