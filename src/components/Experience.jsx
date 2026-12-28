import React, { useLayoutEffect, useRef, useState } from 'react';
import Ridge from './Ridge';
import ExperienceObject from './ExperienceObject';
import Hiker from './Hiker';
import { peakPath, peakShadePath } from '../lib/ridge';
import { trailPath } from '../lib/trail';
import { experience } from '../data/site';

const SEEDS = [0, 4.6, 0.9, 5.4]; // one skyline for each stop; the first has the peak instead

// Measures the stops and leads the trail past each of them, on the side without text.
const useTrail = (mountain) => {
  const [trail, setTrail] = useState(null);

  useLayoutEffect(() => {
    const element = mountain.current;
    const measure = () => {
      const box = element.getBoundingClientRect();
      const isWide = box.width >= 800;
      const points = [[box.width / 2, 0]];
      element.querySelectorAll('.stop-text').forEach((text, index) => {
        const body = text.parentElement.getBoundingClientRect();
        const { top, bottom } = text.getBoundingClientRect();
        const fromSide = isWide ? body.width * 0.44 : 20;
        const x = index % 2 === 0 ? body.right - fromSide : body.left + fromSide;
        // Straight on for a little below the text, so that the hiker's head is clear of it before the trail turns.
        points.push([x - box.left, top - box.top], [x - box.left, bottom - box.top + 60]);
      });
      points.push([box.width / 2, box.height]);
      setTrail({ points, sway: isWide ? box.width * 0.014 : 5, width: box.width, height: box.height, widths: isWide ? [6, 40] : [5, 24] });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [mountain]);

  return trail;
};

const Experience = () => {
  const mountain = useRef(null);
  const trail = useTrail(mountain);

  return (
    <section id="experience" className="experience">
      <div className="band is-1 experience-intro">
        <div className="wrap split">
          <h2 className="approach">Experience</h2>
          <p className="lead">The summit is my most recent work. Follow the trail down to 2023, where it started.</p>
        </div>
      </div>
      <div ref={mountain} className="mountain">
        <svg className="peak" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          <path d={peakPath} />
          <path className="peak-shade" d={peakShadePath} />
        </svg>
        <ol>
          {experience.map((job, index) => (
            <li key={job.organization} className={`stop is-${index + 1}`}>
              {index > 0 && <Ridge seed={SEEDS[index % SEEDS.length]} />}
              <div className="wrap stop-body">
                <div className="stop-text">
                  <ExperienceObject name={job.object} />
                  <h3 className={job.organization.length > 20 ? 'is-long' : undefined}>{job.organization}</h3>
                  <p className="stop-role">{job.role}<br />{job.dates}</p>
                  <div className="stop-story">{job.story.map((text) => <p key={text}>{text}</p>)}</div>
                  {job.photos.length > 0 && (
                    <div className="stop-photos">
                      {job.photos.map((photo) => <img key={photo.src} {...photo} loading="lazy" decoding="async" />)}
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
        {trail && (
          <div className="trail" data-trail={JSON.stringify(trail)} aria-hidden="true">
            <svg width={trail.width} height={trail.height}><path d={trailPath(trail, trail.height, trail.widths)} /></svg>
            <svg className="flag" viewBox="0 0 60 90"><path className="pole" d="M27 0h6v90h-6z" /><path className="o-hot" d="M33 4l27 13-27 13z" /></svg>
            <div className="walker">
              <Hiker />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
