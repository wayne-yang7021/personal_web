import { trailPath, trailXAt } from './trail';

// The whole mountain of Experience, as a low-poly drawing with a signpost for each job. Units: the mountain is 760 tall, and x = 0 is its middle.
export const HEIGHT = 760;
const SUMMIT = 44;
const FOOT = 770;
const RADIUS = 600;
const RINGS = 15;
const SIDES = 26;
const SHADES = 8; // --m0 is bright and high, --m7 dark and low
const TURN = 88; // how far the trail swings to each side
const LIGHT = [-0.6, 0.55, 0.58];

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
// The same numbers on every visit, so the mountain never changes.
const createRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const project = ([x, y, z]) => [x, FOOT - y + z * 0.16];

const createFacets = () => {
  const random = createRandom(41);
  const tall = FOOT - SUMMIT;
  const rings = Array.from({ length: RINGS + 1 }, (_, ring) => {
    const r = ring / RINGS;
    return Array.from({ length: SIDES + 1 }, (_, side) => {
      const inner = side > 0 && side < SIDES;
      const angle = ((side + (ring % 2 && inner ? 0.5 : 0) + (inner ? (random() - 0.5) * 0.5 : 0)) / SIDES) * Math.PI;
      const spur = (Math.sin(angle * 9 + 1) * 24 + Math.sin(angle * 5 + r * 5) * 20 + (random() - 0.5) * 34) * Math.min(r * 3, 1) * Math.sin(angle) ** 0.7; // smooth at the sides, so the outline has no gaps
      const reach = r * RADIUS + (ring ? spur * 0.7 : 0);
      return [-Math.cos(angle) * reach, tall * (1 - r) ** 1.12 + spur * 0.5 * (1 - r), Math.sin(angle) * reach];
    });
  });

  const shades = Array.from({ length: SHADES }, () => '');
  const add = (a, b, c) => {
    const u = b.map((part, i) => part - a[i]);
    const v = c.map((part, i) => part - a[i]);
    const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const length = Math.hypot(...normal);
    if (!length) return;
    const facing = normal[1] < 0 ? -1 : 1;
    const lit = clamp((facing * normal.reduce((sum, part, i) => sum + part * LIGHT[i], 0)) / length);
    const low = 1 - (a[1] + b[1] + c[1]) / 3 / tall;
    const shade = Math.round(clamp(0.48 * low + 0.72 * (1 - lit)) * (SHADES - 1));
    shades[shade] += `M${[a, b, c].map((point) => project(point).map((part) => part.toFixed(0)).join(' ')).join('L')}z`;
  };
  for (let ring = 0; ring < RINGS; ring += 1) {
    for (let side = 0; side < SIDES; side += 1) {
      const [a, b] = [rings[ring][side], rings[ring][side + 1]];
      const [c, d] = [rings[ring + 1][side], rings[ring + 1][side + 1]];
      add(a, b, c);
      add(b, c, d);
    }
  }
  return shades;
};

// Where the signposts stand: on the turns of the trail, evenly from the summit down.
const placeStops = (count) => Array.from({ length: count }, (_, i) => ({
  x: i % 2 === 0 ? TURN : -TURN,
  y: HEIGHT * (0.235 + (0.69 * i) / Math.max(count - 1, 1)),
}));

const createTrees = (trail) => {
  const random = createRandom(9);
  const trees = [];
  while (trees.length < 46) {
    const y = 300 + 470 * random();
    const x = (random() - 0.5) * 2 * (y - 90) * 0.84;
    if (Math.abs(x - trailXAt(trail, y)) > 48) trees.push({ x, y, tall: (26 + random() * 22) * (0.55 + y / HEIGHT) });
  }
  return trees.sort((a, b) => a.y - b.y);
};

export const createMassif = (count) => {
  const stops = placeStops(count);
  const end = FOOT + 280; // on under the next section
  const trail = { points: [[0, SUMMIT], ...stops.map(({ x, y }) => [x, y]), [0, end]], sway: 5 };
  return { stops, facets: createFacets(), trees: createTrees(trail), trail: trailPath(trail, end, [5, 46]) };
};
