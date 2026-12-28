import React from 'react';
import { ridgePath } from '../lib/ridge';

const FAR = ridgePath({ base: 150, height: 130, seed: 0.6, bottom: 600 });
const MIDDLE = ridgePath({ base: 110, height: 100, seed: 2.2, bottom: 600 });
const NEAR = ridgePath({ base: 100, height: 95, seed: 4.1, bottom: 600 });

// The eight flared segments of Taipei 101.
const SEGMENTS = Array.from({ length: 8 }, (_, i) => `M34 ${130 + i * 24}h52l-7 24H41z`).join('');

const Hills = ({ className, path }) => (
  <svg className={`hills ${className}`} viewBox="0 0 1000 600" preserveAspectRatio="none">
    <path d={path} />
  </svg>
);

const Tank = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="tank" d="M0 14Q31-10 62 14v64H0z" />
    <path className="tank-shine" d="M9 20q5-4 9-5v63H9z" />
    <path className="wire" d="M7 78v24M31 78v24M55 78v24M7 98l48-16M0 34h62M0 56h62" />
  </g>
);

const Rooftops = () => (
  <svg className="rooftops" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMax slice">
    <g className="roof-back">
      <path d="M-300 420V230H0v-20h150v-40h120v80h70v170zM640 420V200h130v-30h110v60h120v-14h300v204z" />
    </g>
    <g className="roof-lit is-dim">
      <path d="M174 196h16v22h-16zM204 196h16v22h-16zM234 196h16v22h-16zM794 196h16v22h-16zM824 196h16v22h-16z" />
    </g>
    <g className="roof">
      <path d="M-300 420V290h430v-22h110v52h170v-60h180v40h150v-20h200v-24h360v164z" />
      <path d="M690 282v-46l96-18v64z" />
      <path d="M524 260v-20h34v20zM842 282v-18h30v18z" />
    </g>
    <Tank x={424} y={162} />
    <Tank x={496} y={168} />
    <Tank x={174} y={170} />
    <Tank x={780} y={184} />
    <g className="roof">
      {/* A cat on the first tank. */}
      <path d="M441 164c-3-14 3-20 9-21l1-10 6 6h5l6-6 1 12c4 7 4 13 3 19zM470 162c9 1 14-3 14-11 5 9-2 17-14 16z" />
      {/* Potted plants along the parapet. */}
      <path d="M592 300h18l-3 14h-12zM598 300c-12-6-14-16-12-24 9 5 14 13 14 24zM602 300c-2-14 4-24 12-28 3 12-2 22-12 28zM628 300h16l-3 14h-10zM636 300c-9-6-9-14-6-22 8 6 10 14 6 22z" />
      <path className="wire" d="M650 300V176M626 196h48M632 212h36M638 228h24M250 320v-34h150v34M280 286v34M310 286v34M340 286v34M370 286v34" />
    </g>
    <g className="roof-lit">
      <path d="M712 262v-16l24-4v20zM748 262v-22l20-4v26zM446 330h22v34h-22zM476 330h22v34h-22zM300 352h30v26h-30zM580 336h40v24h-40zM150 330h22v34h-22zM860 330h30v26h-30zM-60 330h26v30h-26zM1060 320h26v30h-26z" />
    </g>
  </svg>
);

const Name = ({ className, children }) => (
  <span className={`name ${className}`}><span>{children}</span></span>
);

const Hero = ({ isDepth, onToggleDepth }) => (
  <section className="hero" aria-label="Introduction">
    <div className="stage">
      <h1 className="visually-hidden">Tung Wei Yang</h1>
      {/* Back to front. data-depth is the distance from the camera, read by ScrollMotion. */}
      <div aria-hidden="true">
        <div className="layer" data-depth="14"><Hills className="is-far" path={FAR} /></div>
        <div className="layer" data-depth="9"><Name className="is-tung">TUNG</Name></div>
        <div className="layer" data-depth="7.6">
          <svg className="tower" viewBox="0 0 120 400"><path d={`${SEGMENTS}M38 322h44l10 78H28zM44 130v-22h32v22zM50 108V90h20v18zM58 90l1-62h2l1 62z`} /></svg>
        </div>
        <div className="layer" data-depth="7"><Hills className="is-middle" path={MIDDLE} /></div>
        <div className="layer" data-depth="5.4"><Name className="is-wei">WEI</Name></div>
        <div className="layer" data-depth="4.4"><Hills className="is-near" path={NEAR} /></div>
        <div className="layer" data-depth="3.2"><Name className="is-yang">YANG</Name></div>
        <div className="layer" data-depth="2"><Rooftops /></div>
      </div>
      <p className="hero-copy hero-intro">I build software, explore AI, and enjoy turning ideas into products that solve <span className="nowrap">real-world</span> problems.</p>
      <button type="button" className="hero-copy button hero-toggle" aria-pressed={isDepth} onClick={onToggleDepth}>
        {isDepth ? 'See the daylight' : 'See the depth map'}
      </button>
    </div>
  </section>
);

export default Hero;
