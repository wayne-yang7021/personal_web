import React from 'react';
import Gallery from './Gallery';
import PlacementFilm from './PlacementFilm';
import Ridge from './Ridge';
import { notes, research } from '../data/site';

const detailsOf = (study) => (
  <>
    <p className="project-subtitle">{study.fullTitle}</p>
    {study.story.map((text) => <p key={text}>{text}</p>)}
    <h3>How it works</h3>
    <ol className="method">
      {study.steps.map(([name, text]) => <li key={name}><strong>{name}:</strong> {text}</li>)}
    </ol>
    {study.film && <PlacementFilm />}
    <h3>{study.role}</h3>
    <p>{study.organization}, {study.university}<br />{study.dates}<br />Advisor: {study.advisor}</p>
  </>
);

const Research = () => (
  <section id="research" className="band is-3">
    <Ridge seed={5.1} />
    <div className="wrap">
      <h2 className="section-title">{notes.length ? 'Research & notes' : 'Research'}</h2>
      <Gallery id="study" items={research} note={(study) => `${study.organization}, ${study.dates}`} details={detailsOf} />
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
