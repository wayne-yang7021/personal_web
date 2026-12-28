import React, { useEffect, useRef } from 'react';
import ExperienceObject from './ExperienceObject';
import Flag from './Flag';
import Hiker from './Hiker';
import Ridge from './Ridge';
import StopText from './StopText';
import { experience } from '../data/site';

// People who ask for less motion, and browsers without WebGL, get the flat mountain.
export const canShow3d = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return Boolean(document.createElement('canvas').getContext('webgl'));
  } catch {
    return false;
  }
};

// The mountain in 3D. The scene stays on the screen while the texts scroll: beside it on wide screens, below it on phones.
const Mountain3D = ({ onFail }) => {
  const mountain = useRef(null);

  useEffect(() => {
    let stop;
    let isGone = false;
    // Loads and builds the scene shortly before it comes into view.
    const approach = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      approach.disconnect();
      import('../scene/mountain')
        .then(({ startMountain }) => {
          if (!isGone) stop = startMountain(mountain.current, onFail);
        })
        .catch(() => {
          if (!isGone) onFail();
        });
    }, { rootMargin: '150% 0px' });
    approach.observe(mountain.current);
    return () => {
      isGone = true;
      approach.disconnect();
      stop?.();
    };
  }, [onFail]);

  return (
    <div ref={mountain} className="mountain is-3d">
      <div className="stage-3d" aria-hidden="true">
        <canvas />
        <Flag />
        {experience.map((job) => <ExperienceObject key={job.organization} name={job.object} />)}
        <Hiker />
        <Ridge seed={0.9} />
      </div>
      <ol>
        {experience.map((job) => (
          <li key={job.organization} className="stop">
            <div className="wrap"><StopText job={job} /></div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Mountain3D;
