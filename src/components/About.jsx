import React from 'react';
import Ridge from './Ridge';
import { education, resume, snapshots } from '../data/site';

const About = () => (
  <section id="about" className="band is-1">
    <Ridge seed={1.3} />
    <div className="wrap">
      <div className="split">
        <div className="about-side">
          <h2 className="approach">About</h2>
          <div className="snapshots">
            {snapshots.map((photo) => (
              <figure key={photo.src} className="snapshot">
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
            <p className="snapshot-note">
              That’s me!
              <svg viewBox="0 0 64 60" aria-hidden="true"><path d="M50 4C54 30 38 46 8 46M20 34L7 46l15 9" /></svg>
            </p>
          </div>
        </div>
        <div className="reading">
          <p className="lead">I’m Wayne, an Information Management graduate from National Taiwan University with a strong interest in AI and software engineering.</p>
          <p>Through internships and undergraduate research, I’ve worked on AI applications, full-stack development, and computer vision. I enjoy exploring new technologies, experimenting with ideas, and figuring out how to turn them into something people can actually use.</p>
          <p>I’m always curious about what’s possible with technology and excited to take on new challenges.</p>
          <ul className="education">
            {education.map((entry) => (
              <li key={entry.school}>
                {/* The name is right beside it, so the logo needs no alternative text. */}
                <img src={entry.logo.src} className={entry.logo.isPlain ? 'is-plain' : undefined} alt="" width={entry.logo.width} height={entry.logo.height} loading="lazy" decoding="async" />
                <span><strong>{entry.school}</strong><br />{entry.title}<br />{entry.dates}</span>
              </li>
            ))}
          </ul>
          <p><a className="button is-link" href={resume.page}>Read my resume</a></p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
