import React from 'react';

// The hiker on the trail, facing right. ScrollMotion turns each leg at the hip (34, 66) and the knee (34, 86).
const Leg = ({ name }) => (
  <g className={`leg ${name}`}>
    <path d="M34 66v20" />
    <g className="shin"><path d="M34 86v18" /><path className="boot" d="M29 101h10l6 4v4H29z" /></g>
  </g>
);

const Hiker = () => (
  <svg className="hiker" viewBox="0 0 70 110">
    <g className="hiker-body">
      <Leg name="is-far" />
      <Leg name="is-near" />
      <rect className="pack" x="9" y="29" width="20" height="33" rx="6" />
      <path className="pack-roll" d="M11 26h17" />
      <path className="torso" d="M36 36L34 64" />
      <circle cx="41" cy="17" r="8.5" />
      <path className="hat" d="M29 14q2-12 12-12t11 10l7 3z" />
      <g className="pole-arm">
        <path className="arm" d="M37 38l5 13 11-1" />
        <path className="pole" d="M53 44l5 64" />
      </g>
    </g>
  </svg>
);

export default Hiker;
