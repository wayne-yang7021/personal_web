import React, { useEffect, useRef, useState } from 'react';
import Ridge from './Ridge';

const WIDTH = 400;
const HEIGHT = 320;
const BACK = 146; // y of the furthest place on the table
const FRONT = 304;
const STEP = 9;
const KEYS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Things on the table, by the y where they touch it. A larger y is nearer.
const PROPS = [
  {
    name: 'plant',
    y: 178,
    left: 78,
    right: 146,
    art: (
      <>
        <path className="leaf" d="M112 142C70 130 62 96 70 70c24 14 40 38 42 72zM112 142c-6-40 4-70 22-88 14 30 4 62-22 88zM112 142c14-34 36-48 62-50-6 28-28 48-62 50z" />
        <path className="pot" d="M86 140h52l-7 38H93z" />
      </>
    ),
  },
  {
    name: 'box',
    y: 258,
    left: 226,
    right: 352,
    art: (
      <>
        <path className="box" d="M236 178h92v80h-92z" />
        <path className="box-side" d="M236 178l18-18h92l-18 18zM328 178l18-18v80l-18 18z" />
      </>
    ),
  },
];

const BOTTLE = 'M-20 0v-68q0-16 11-24v-24H9v24q11 8 11 24V0z';

const Experiments = () => {
  const scene = useRef(null);
  const handle = useRef(null);
  const grab = useRef(null);
  const [bottle, setBottle] = useState({ x: 190, y: 226 });
  const [isHeld, setIsHeld] = useState(false);

  // Safari does not reliably apply touch-action inside an SVG, so stop the page scroll here as well.
  useEffect(() => {
    const element = handle.current;
    const holdPage = (event) => event.preventDefault();
    element.addEventListener('touchstart', holdPage, { passive: false });
    return () => element.removeEventListener('touchstart', holdPage);
  }, []);

  const nearness = (bottle.y - BACK) / (FRONT - BACK);
  const scale = 0.42 + nearness * 0.78;
  const place = `translate(${bottle.x} ${bottle.y}) scale(${scale})`;
  const cover = PROPS.find(
    (prop) => prop.y > bottle.y && bottle.x + 20 * scale > prop.left && bottle.x - 20 * scale < prop.right,
  );
  const reading = `${Math.round(nearness * 100)}% near${cover ? `, behind the ${cover.name}` : ', in plain view'}`;

  const moveTo = (x, y) => setBottle({ x: clamp(x, 22, WIDTH - 22), y: clamp(y, BACK, FRONT) });

  const toScene = (event) => {
    const box = scene.current.getBoundingClientRect();
    return [((event.clientX - box.left) * WIDTH) / box.width, ((event.clientY - box.top) * HEIGHT) / box.height];
  };

  const onPointerDown = (event) => {
    if (grab.current) return; // one finger at a time
    const [x, y] = toScene(event);
    grab.current = { id: event.pointerId, dx: bottle.x - x, dy: bottle.y - y };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsHeld(true);
  };

  const onPointerMove = (event) => {
    if (grab.current?.id !== event.pointerId) return;
    const [x, y] = toScene(event);
    moveTo(x + grab.current.dx, y + grab.current.dy);
  };

  const release = (event) => {
    if (grab.current?.id !== event.pointerId) return;
    grab.current = null;
    setIsHeld(false);
  };

  const onKeyDown = (event) => {
    const direction = KEYS[event.key];
    if (!direction) return;
    event.preventDefault();
    moveTo(bottle.x + direction[0] * STEP, bottle.y + direction[1] * STEP);
  };

  const bottleArt = (
    <g key="bottle" transform={place} className="bottle" style={{ '--shade': (1 - nearness) * 0.42 }}>
      <ellipse className="shadow" rx="27" ry="6" />
      <path className="bottle-glass" d={BOTTLE} />
      <path className="bottle-label" d="M-20-52h40v28h-40z" />
      <path className="bottle-shade" d={BOTTLE} />
    </g>
  );

  const behind = PROPS.filter((prop) => prop.y <= bottle.y);
  const inFront = PROPS.filter((prop) => prop.y > bottle.y);
  const draw = (prop) => <g key={prop.name}>{prop.art}</g>;

  return (
    <section id="experiments" className="band is-4">
      <Ridge seed={0.4} />
      <div className="wrap">
        <h2 className="section-title">Experiments</h2>
        <div className="split is-demo">
          <div>
            <p className="lead">Put the bottle in the room.</p>
            <p>Drag it, or use the arrow keys. Further back it shrinks, dims and slips behind things. This is a small drawing of the idea, not the research model.</p>
            <p className="reading" aria-hidden="true">{reading}</p>
          </div>
          <svg ref={scene} className={isHeld ? 'scene is-held' : 'scene'} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="group" aria-label="A table with a plant, a box and a bottle">
            <path className="wall" d="M0 0h400v320H0z" />
            <path className="table" d="M0 130h400v190H0z" />
            <path className="window" d="M196 20h110v78H196z" />
            <path className="window-bar" d="M251 20v78M196 59h110" />
            {behind.map(draw)}
            {bottleArt}
            {inFront.map(draw)}
            {cover && <path className="bottle-outline" transform={place} d={BOTTLE} />}
            {/* The handle stays on top and in one place in the page, so a drag survives the bottle going behind things. */}
            <g
              ref={handle}
              className="handle"
              transform={`translate(${bottle.x} ${bottle.y})`}
              tabIndex={0}
              role="slider"
              aria-label="Bottle distance"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(nearness * 100)}
              aria-valuetext={reading}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={release}
              onPointerCancel={release}
              onKeyDown={onKeyDown}
            >
              <rect x="-32" y={-124 * scale - 8} width="64" height={124 * scale + 18} rx="10" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Experiments;
