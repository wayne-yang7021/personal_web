import React from 'react';

// Wayne's photo, standing between the drawn hills. The front hill hides where the photo ends.
const Portrait = () => (
  <div className="portrait">
    <svg viewBox="0 0 344 360" aria-hidden="true">
      <path className="portrait-peak" d="M14 300L104 118 204 300z" />
      <path className="portrait-peak-shade" d="M104 118L204 300H128L112 232 122 196z" />
      <path className="portrait-snow" d="M104 118l29 53-13-5-9 15-12-13-11 9-12-6z" />
      <path className="portrait-peak" d="M180 312L270 196 336 312z" />
      <path className="portrait-peak-shade" d="M270 196L336 312H296L274 250z" />
      <path className="portrait-far" d="M4 322C16 262 84 258 140 246S318 214 340 320z" />
    </svg>
    <img src="wayne.webp" alt="Wayne smiling outdoors with his hands in his pockets" width="759" height="1400" loading="lazy" decoding="async" />
    <svg viewBox="0 0 344 360" aria-hidden="true">
      <path className="portrait-near" d="M0 332C30 290 110 300 180 290S322 276 344 328C312 364 50 368 0 332z" />
      <path className="portrait-tree" d="M44 318l9-42 9 42zM90 322l8-34 8 34z" />
      <path className="portrait-tree-far" d="M62 322l12-60 12 60zM318 310l8-36 8 36z" />
    </svg>
  </div>
);

export default Portrait;
