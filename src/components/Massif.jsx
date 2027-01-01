import React, { useEffect, useRef, useState } from 'react';
import Flag from './Flag';
import { HEIGHT, createMassif } from '../lib/massif';
import { ridgePath } from '../lib/ridge';
import { experience } from '../data/site';

const { stops, facets, trees, trail } = createMassif(experience.length);
const HALF = 1700; // half the width of the drawing, enough for very wide screens
const hills = ridgePath({ base: 640, height: 210, seed: 1.3, bottom: 1000 });
const meadow = ridgePath({ base: 776, height: 46, seed: 3.4, bottom: 1000 });
const wide = `translate(${-HALF} 0) scale(${(2 * HALF) / 1000} 1)`;

// The whole mountain, with a signpost for every job. A sign opens the climb at that job.
const Massif = ({ onPick }) => {
  const signs = useRef(null);
  const [isSeen, setIsSeen] = useState(false);

  // The signs swing once, one after another, when they first come into view.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsSeen(true);
      observer.disconnect();
    }, { rootMargin: '-45% 0px -30%' });
    observer.observe(signs.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={isSeen ? 'massif is-seen' : 'massif'}>
      <svg viewBox={`${-HALF} 0 ${2 * HALF} ${HEIGHT}`} aria-hidden="true">
        <path className="massif-hills" d={hills} transform={wide} />
        {facets.map((path, shade) => <path key={shade} d={path} style={{ fill: `var(--m${shade})`, stroke: `var(--m${shade})` }} />)}
        <path className="massif-meadow" d={meadow} transform={wide} />
        <path className="massif-trail" d={trail} />
        {trees.map(({ x, y, tall }) => (
          <g key={`${x} ${y}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${tall.toFixed(1)})`}>
            <path className="massif-tree" d="M0-1L.25 0h-.5z" />
            <path className="massif-tree-shade" d="M0-1L.25 0H.04z" />
          </g>
        ))}
        {stops.map(({ x, y }) => <path key={y} className="massif-post" d={`M${x - 4} ${y - 40}h8v44h-8z`} />)}
      </svg>
      <Flag />
      <ol ref={signs}>
        {experience.map((job, index) => (
          <li key={job.organization} style={{ '--x': (stops[index].x / HEIGHT).toFixed(4), '--y': ((stops[index].y - 20) / HEIGHT).toFixed(4), '--order': index }}>
            <button type="button" className="waymark" aria-haspopup="dialog" onClick={() => onPick(index)}>
              <span className="waymark-name">{job.organization}</span>
              <span className="waymark-role">{job.role}</span>
              <span className="waymark-tip"><svg viewBox="0 0 12 20" aria-hidden="true"><path d="M2 2l8 8-8 8" /></svg></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Massif;
