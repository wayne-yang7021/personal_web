import React from 'react';

// One thing from each job, standing beside the trail. Drawn 120 wide and 150 tall, feet at y = 150.
const DRAWINGS = {
  paper: (
    <>
      <path className="o-ink" d="M56 100h8v50h-8z" />
      <path className="o-light" d="M18 8h84v98H18z" />
      <path className="o-line" d="M34 32l-9 9 9 9M50 32l9 9-9 9M68 41h22M28 68h34M28 84h24" />
      <path className="o-hot-line" d="M66 78l10 10 18-24" />
    </>
  ),
  charger: (
    <>
      <path className="o-hot" d="M26 24q0-12 12-12h34q12 0 12 12v126H26z" />
      <path className="o-light" d="M36 26h38v30H36z" />
      <path className="o-ink" d="M58 68L42 98h12l-5 26 21-34H57l6-22z" />
      <path className="o-line" d="M84 92h8q8 0 8 9v18q0 8 6 8t6-8V62L100 48" />
    </>
  ),
  camera: (
    <>
      <path className="o-line" d="M60 84L30 150M60 84l30 66M60 84v66" />
      <path className="o-ink" d="M12 34h72v48H12zM84 48l24-13v46L84 68z" />
      <circle className="o-ink" cx="32" cy="20" r="16" /><circle className="o-ink" cx="66" cy="22" r="13" />
      <circle className="o-light" cx="32" cy="20" r="6" /><circle className="o-light" cx="66" cy="22" r="5" />
      <path className="o-hot" d="M22 46h26v10H22z" />
    </>
  ),
  map: (
    <>
      <path className="o-ink" d="M57 96h6v54h-6z" />
      <path className="o-hot" d="M60 122C34 88 22 72 22 48a38 38 0 0176 0c0 24-12 40-38 74z" />
      <circle className="o-light" cx="60" cy="48" r="17" />
    </>
  ),
  chat: (
    <>
      <path className="o-ink" d="M30 30h60q8 0 8 8v104q0 8-8 8H30q-8 0-8-8V38q0-8 8-8z" />
      <path className="o-light" d="M29 42h62v92H29z" />
      <path className="o-soft" d="M35 52h36v16H35zM35 96h32v16H35z" />
      <path className="o-hot" d="M47 74h38v16H47zM60 0h52q6 0 6 6v26q0 6-6 6H82L70 50V38H60q-6 0-6-6V6q0-6 6-6z" />
      <path className="o-line is-light" d="M66 14h40M66 25h26" />
    </>
  ),
};

const ExperienceObject = ({ name }) => (
  <svg className="stop-object" viewBox="0 0 120 156" aria-hidden="true">
    <ellipse className="o-ground" cx="60" cy="149" rx="58" ry="7" />
    {DRAWINGS[name]}
  </svg>
);

export default ExperienceObject;
