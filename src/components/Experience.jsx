import React, { useLayoutEffect, useRef, useState } from 'react';
import Ridge from './Ridge';
import ExperienceObject from './ExperienceObject';
import { peakPath, peakShadePath } from '../lib/ridge';
import { trailPath } from '../lib/trail';
import { experience } from '../data/site';

const SEEDS = [0, 4.6, 0.9, 3.7, 5.4]; // one skyline for each stop; the first has the peak instead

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
        points.push([x - box.left, top - box.top], [x - box.left, bottom - box.top]);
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
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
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
              <svg className="walking-cat" viewBox="0 0 100 74">
                <path d="M22 72V46Q6 40 5 22 4 8 13 4q5 0 3 6-5 14 9 20h37l3-17 7 7h9l7-7 2 17q0 11-11 13v29h-8V52H38v20h-7V54l-2 18z" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
