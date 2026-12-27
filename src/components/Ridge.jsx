import React from 'react';
import { ridgePath } from '../lib/ridge';

// The skyline on top of a section, drawn over the section behind it.
const Ridge = ({ seed }) => (
  <svg className="edge" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
    <path d={ridgePath({ base: 92, height: 86, seed, bottom: 100 })} />
  </svg>
);

export default Ridge;
