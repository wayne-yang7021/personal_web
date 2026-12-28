import React from 'react';
import { ridgePath } from '../lib/ridge';
import { activities, contact, education, experience, projects, research, resume, skills } from '../data/site';

const HILLS = [
  ['is-far', ridgePath({ base: 90, height: 84, seed: 0.6, bottom: 200 })],
  ['is-middle', ridgePath({ base: 130, height: 84, seed: 2.2, bottom: 200 })],
  ['is-near', ridgePath({ base: 175, height: 90, seed: 4.1, bottom: 200 })],
];

const plain = (url) => url.replace(/^https:\/\/(www\.)?/, '');
const ofKind = (kind) => experience.filter((job) => job.kind === kind);

const Entry = ({ title, place, dates, note, points }) => (
  <article className="cv-entry">
    <header>
      <h3>{title}</h3>
      <p className="cv-place">{place}</p>
      {dates && <p className="cv-dates">{dates}</p>}
    </header>
    <div>
      {note && <p>{note}</p>}
      <ul>
        {points.map((point) => (
          <li key={point.text ?? point}>{point.text ?? point}{point.pdf && <span className="cv-pdf-only"> {point.pdf}</span>}</li>
        ))}
      </ul>
    </div>
  </article>
);

const Job = ({ job }) => (
  <Entry title={job.role} place={job.organization} dates={job.dates} note={job.advisor && `Advisor: ${job.advisor}`} points={job.points} />
);

const Section = ({ title, children }) => (
  <section className="cv-section"><h2>{title}</h2>{children}</section>
);

const Resume = () => (
  <div className="site cv">
    <nav className="cv-bar" aria-label="Resume">
      <a href="./">Back to the site</a>
      <a className="button" href={resume.pdf} download>Download PDF</a>
    </nav>
    <header className="cv-head">
      <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
        {HILLS.map(([name, path]) => <path key={name} className={name} d={path} />)}
      </svg>
      <div className="wrap">
        <h1>Tung Wei <span className="cv-nowrap">(Wayne) Yang</span></h1>
        <p className="cv-links">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.github}>{plain(contact.github)}</a>
          <a href={contact.linkedin}>{plain(contact.linkedin)}</a>
        </p>
      </div>
    </header>
    <main className="wrap">
      <Section title="Education">
        {education.map((entry) => <Entry key={entry.school} title={entry.school} place={entry.title} dates={entry.dates} points={entry.points} />)}
      </Section>
      <Section title="Work">{ofKind('work').map((job) => <Job key={job.organization} job={job} />)}</Section>
      <Section title="Projects">
        <Entry title={projects[0].title} place={projects[0].tools.join(', ')} points={projects[0].points} />
        {ofKind('project').map((job) => <Job key={job.organization} job={job} />)}
      </Section>
      <Section title="Research">{research.map((study) => <Job key={study.title} job={{ ...study, role: `${study.role}, ${study.university}` }} />)}</Section>
      {['Leadership', 'Community'].map((kind) => (
        <Section key={kind} title={kind}>
          {activities.filter((item) => item.kind === kind).map((item) => (
            <Entry key={item.title} title={item.title} place={item.organization} dates={item.dates} points={item.points} />
          ))}
        </Section>
      ))}
      <Section title="Skills">
        <dl className="cv-skills">
          {skills.map(([name, list]) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}
        </dl>
      </Section>
    </main>
  </div>
);

export default Resume;
