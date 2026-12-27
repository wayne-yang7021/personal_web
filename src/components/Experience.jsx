import React, { useEffect, useRef } from 'react';
import Ridge from './Ridge';
import ExperienceObject from './ExperienceObject';
import { PROJECTS_SEED, edgeHeightAt } from '../lib/ridge';
import { experience } from '../data/site';

// Far to near, like the rest of the page: the oldest job is the furthest hill.
const ERAS = [...experience].reverse();
const SEEDS = [2.1, 4.6, 0.9, 3.7, 5.4]; // one skyline for each job
const OBJECT_AT = 0.8; // where the object stands, from left to right

// Each hill sticks while the next one rises in front of it. One that is taller than the
// screen sticks only once its end is visible, so no text is ever covered before it can be read.
const useStickyTops = (list) => {
  useEffect(() => {
    const items = [...list.current.children];
    const update = () =>
      items.forEach((item) => {
        item.style.top = `${Math.min(0, window.innerHeight - item.offsetHeight)}px`;
      });
    const observer = new ResizeObserver(update);
    items.forEach((item) => observer.observe(item));
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [list]);
};

const Experience = () => {
  const list = useRef(null);
  useStickyTops(list);

  return (
    <section id="experience" className="experience">
      <div className="band is-1 experience-intro">
        <div className="wrap split">
          <h2 className="approach">Experience</h2>
          <p className="lead">From 2023 to 2026. The nearer the hill, the more recent the work.</p>
        </div>
      </div>
      <ol ref={list} className="eras">
        {ERAS.map((job, index) => {
          const nextSeed = index === ERAS.length - 1 ? PROJECTS_SEED : SEEDS[index + 1];
          return (
            <li key={job.organization} className={`era is-${index + 1}`}>
              <Ridge seed={SEEDS[index]} />
              <div className="wrap era-body">
                <div>
                  <h3 className={job.organization.length > 20 ? 'is-long' : undefined}>{job.organization}</h3>
                  <p className="era-role">{job.role}<br />{job.dates}</p>
                </div>
                <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
              <ExperienceObject name={job.object} style={{ '--at': OBJECT_AT, '--ground-height': edgeHeightAt(OBJECT_AT, nextSeed) }} />
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Experience;
