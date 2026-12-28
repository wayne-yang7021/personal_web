import React, { useEffect, useRef, useState } from 'react';
import Ridge from './Ridge';

const EMPTY = 'Nothing';

// Each product stands on (0, 0) and is drawn upwards.
const PRODUCTS = [
  {
    name: 'Bottle',
    art: (
      <>
        <path className="p-hot" d="M-17 0v-56q0-13 9-20v-20H8v20q9 7 9 20V0z" />
        <path className="p-light" d="M-17-44h34v24h-34z" />
        <path className="p-ink" d="M-9-102H9v8H-9z" />
      </>
    ),
  },
  {
    name: 'Can',
    art: (
      <>
        <path className="p-green" d="M-18-4v-54l4-6h28l4 6v54l-4 5h-28z" />
        <path className="p-light" d="M-14-64h28l3 5h-34zM-18-22l36-22v14L-18-8z" />
      </>
    ),
  },
  {
    name: 'Cereal',
    art: (
      <>
        <path className="p-box-side" d="M20 0l12-8v-78l-12 6z" />
        <path className="p-box" d="M-28 0v-80h48V0zM-28-80l12-6h48l-12 6z" />
        <path className="p-light" d="M-18-30h28q0 16-14 16T-18-30z" />
        <path className="p-hot" d="M-20-70h32v10h-32zM-12-42a5 5 0 1010 0 5 5 0 10-10 0M0-46a5 5 0 1010 0 5 5 0 10-10 0" />
      </>
    ),
  },
  {
    name: EMPTY,
    art: <path className="p-spot" d="M-30 0a30 9 0 1060 0 30 9 0 10-60 0M0-40v26M-8-22l8 9 8-9" />,
  },
];

// A short film loop, drawn far to near: the room, the table with the product, then someone walking past.
const Film = ({ product }) => (
  <svg className="film-picture" viewBox="0 0 480 270" role="img" aria-label={`A cafe scene. On the table: ${product.name.toLowerCase()}.`}>
    <g className="film-far">
      <path className="f-wall" d="M-40-20h560v300H-40z" />
      <path className="f-sky" d="M40 22h180v112H40z" />
      <path className="f-hill" d="M40 134v-26q24-22 50-10t46-12q34-20 84 14v34z" />
      <path className="f-tower" d="M176 134V80l-3-10h5l-3-9h5l-2-9h4l1-16 1 16h4l-2 9h5l-3 9h5l-3 10v54z" />
      <path className="f-bar" d="M40 22h180v112H40zM130 22v112" />
      <path className="f-wire" d="M286-20v56" />
      <path className="f-lamp" d="M262 58q2-24 24-24t24 24z" />
    </g>
    <g className="film-table">
      <path className="f-coat" d="M306 200q-4-66 24-76l22-8 24 8q30 10 28 76z" />
      <path className="f-skin" d="M342 104h20v18q-10 8-20 0zM330 84a22 24 0 1144 0 22 24 0 11-44 0" />
      <path className="f-hair" d="M330 84q-6-34 24-34 28 0 25 40l-7 8q0-20-8-26-16 6-34 12z" />
      <path className="f-table" d="M-60 176h600v130H-60z" />
      <path className="f-edge" d="M-60 176h600v5H-60z" />
      <path className="f-sleeve" d="M396 186q-10 22-42 24" />
      <circle className="f-skin" cx="350" cy="210" r="8" />
      <g transform="translate(176 222)"><g key={product.name} className="film-product">{product.name !== EMPTY && <ellipse className="f-shadow" cx="8" rx="38" ry="7" />}{product.art}</g></g>
      <g className="film-arm">
        <path className="f-sleeve" d="M312 180l-40 15" />
        <g className="film-mug">
          <path className="f-mug" d="M238 180h26v28h-26z" />
          <path className="f-mug-handle" d="M238 186h-8v14h8" />
        </g>
        <circle className="f-skin" cx="262" cy="198" r="8" />
      </g>
    </g>
    <g className="film-near">
      <path className="f-near" d="M22 300V96q0-34 36-40V34h34v22q36 6 36 42v202z" />
      <circle className="f-near" cx="75" cy="12" r="32" />
      <path className="f-near-line" d="M34 92l-26 52h-34" />
      <path className="f-near" d="M-66 136h62v7h-62zM-50 112h20v24h-20z" />
    </g>
  </svg>
);

const Experiments = () => {
  const film = useRef(null);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isVisible, setIsVisible] = useState(false);

  // The film only runs while it is on the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting));
    observer.observe(film.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experiments" className="band is-4">
      <Ridge seed={0.4} />
      <div className="wrap">
        <h2 className="section-title">Experiments</h2>
        <div className="split is-demo">
          <div>
            <p className="lead">One scene, any product.</p>
            <p>Pick what goes on the table. The camera moves and people pass in front, and the product stays where it belongs.</p>
            <p>This is a drawing that shows the idea behind my research, not output from ADSPA.</p>
          </div>
          <div>
            <div ref={film} className={isPlaying && isVisible ? 'film is-playing' : 'film'}>
              <Film product={PRODUCTS[index]} />
            </div>
            <div className="film-controls">
              <fieldset>
                <legend className="visually-hidden">Product on the table</legend>
                {PRODUCTS.map(({ name }, i) => (
                  <label key={name}>
                    <input type="radio" name="product" checked={i === index} onChange={() => setIndex(i)} />
                    <span>{name}</span>
                  </label>
                ))}
              </fieldset>
              <button type="button" className="button is-plain" onClick={() => setIsPlaying((on) => !on)}>{isPlaying ? 'Pause' : 'Play'}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experiments;
