import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Ridge from './Ridge';
import Flag from './Flag';
import Hiker from './Hiker';
import StopText from './StopText';
import { peakPath, peakShadePath } from '../lib/ridge';
import { trailPath } from '../lib/trail';
import { startWalk } from '../motion/walk';
import { experience } from '../data/site';

const SEEDS = [0, 4.6, 0.9, 5.4, 2.7]; // one skyline for each stop; the first has the peak instead

// Measures the stops and leads the trail past each of them, on the side without text.
const useTrail = (mountain) => {
  const [trail, setTrail] = useState(null);

  useLayoutEffect(() => {
    const element = mountain.current;
    const measure = () => {
      const box = element.getBoundingClientRect();
      if (!box.height) return; // the page around it is not open yet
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

// The flat mountain: the trail runs between the texts, and the hiker walks down it.
const FlatMountain = () => {
  const mountain = useRef(null);
  const walker = useRef(null);
  const trail = useTrail(mountain);
  const isMeasured = trail !== null;

  useEffect(() => {
    if (!isMeasured || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    return startWalk(walker.current, mountain.current.closest('dialog'));
  }, [isMeasured]);

  return (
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
              <StopText job={job} />
            </div>
          </li>
        ))}
      </ol>
      {trail && (
        <div className="trail" data-trail={JSON.stringify(trail)} aria-hidden="true">
          <svg width={trail.width} height={trail.height}><path d={trailPath(trail, trail.height, trail.widths)} /></svg>
          <Flag />
          <div ref={walker} className="walker">
            <Hiker />
          </div>
        </div>
      )}
    </div>
  );
};

export default FlatMountain;
