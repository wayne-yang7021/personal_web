// Builds the mountain of Experience: a low-poly height field, a trail that winds down it, and trees.
// One unit is about the height of the hiker. The summit is at x = 0, z = 0.
const HEIGHT = 17;
const RADIUS = 20;
const EXTENT = 46; // half the width of the ground
const CELLS = 112;
const CELL = (EXTENT * 2) / CELLS;
const TRAIL_WIDTH = 0.85;
const TRAIL_STEPS = 720;
const TRAIL_END = 1.25; // the trail runs on past the last stop

const mix = (a, b, t) => a + (b - a) * t;
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (t) => t * t * (3 - 2 * t);
const rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);

// The same numbers on every visit, so the mountain never changes.
const createRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const slope = (r) => HEIGHT * Math.max(1 - r / RADIUS, 0) ** 1.18;

// t runs from 0 at the summit to 1 at the foot.
export const trailAt = (t) => {
  const r = 0.2 + 18.6 * t ** 0.85;
  const angle = 0.5 + 9.2 * t + 0.14 * Math.sin(t * 34);
  return { x: r * Math.cos(angle), y: slope(r), z: r * Math.sin(angle), r, angle };
};

const roughness = (x, z) => {
  const r = Math.hypot(x, z);
  const angle = Math.atan2(z, x);
  const spurs = Math.sin(angle * 5 + 1.2) * 0.9 + Math.sin(angle * 9 + r * 0.25) * 0.5;
  const bumps = Math.sin(x * 0.83 + z * 0.31) + Math.sin(z * 1.07 - x * 0.47 + 2) + 0.6 * Math.sin(x * 2.1 + z * 1.7);
  const hills = 1.6 * Math.sin(x * 0.17 + 1) * Math.sin(z * 0.19 + 2) + 1.4;
  return spurs * smooth(clamp(r / 7)) * clamp((26 - r) / 12) + bumps * 0.3 * clamp(r / 4) + hills * smooth(clamp((r - 16) / 14));
};

const PALETTE = ['#e4edb4', '#bcd796', '#9fc78c', '#82b786', '#5f9f7c'].map(rgb);
const colorAt = (height) => {
  const at = clamp(1 - height / HEIGHT) * (PALETTE.length - 1);
  const index = Math.min(Math.floor(at), PALETTE.length - 2);
  return PALETTE[index].map((channel, i) => mix(channel, PALETTE[index + 1][i], at - index));
};

// Shade is a cool green, like the hills in the rest of the site.
const SHADOW = rgb('#1f6d64');

export const buildTerrain = () => {
  const positions = [];
  const colors = [];
  const light = [-0.55, 0.72, 0.42];
  const triangle = (a, b, c, color, contrast = 0.52) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const length = Math.hypot(...n) || 1;
    const lit = (n[0] * light[0] + n[1] * light[1] + n[2] * light[2]) / length;
    const dark = contrast * (1 - 1.2 * clamp(lit));
    positions.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i += 1) colors.push(...color.map((channel, part) => mix(channel, SHADOW[part], dark)));
  };

  const path = Array.from({ length: TRAIL_STEPS + 1 }, (_, i) => trailAt((i / TRAIL_STEPS) * TRAIL_END));
  const coarse = path.filter((_, i) => i % 3 === 0);
  const nearestTrail = (x, z) => {
    let best = Infinity;
    let y = 0;
    for (const point of coarse) {
      const distance = (point.x - x) ** 2 + (point.z - z) ** 2;
      if (distance < best) {
        best = distance;
        y = point.y;
      }
    }
    return [Math.sqrt(best), y];
  };

  // The ground is flattened along the trail, so the trail sits on a ledge.
  const size = CELLS + 1;
  const heights = new Float32Array(size * size);
  const clearance = new Float32Array(size * size);
  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      const x = column * CELL - EXTENT;
      const z = row * CELL - EXTENT;
      const r = Math.hypot(x, z);
      const [distance, y] = r < RADIUS + 6 ? nearestTrail(x, z) : [99, 0];
      const wild = slope(r) + roughness(x, z);
      heights[row * size + column] = r < 1.2 ? slope(r) : mix(y, wild, smooth(clamp((distance - 0.75) / 1.6)));
      clearance[row * size + column] = distance;
    }
  }

  // Height of the drawn surface, on the same triangles as the mesh.
  const heightAt = (x, z) => {
    const column = clamp((x + EXTENT) / CELL, 0, CELLS - 0.001);
    const row = clamp((z + EXTENT) / CELL, 0, CELLS - 0.001);
    const c = Math.floor(column);
    const r = Math.floor(row);
    const u = column - c;
    const v = row - r;
    const at = (i, j) => heights[(r + j) * size + c + i];
    return u + v < 1
      ? at(0, 0) + u * (at(1, 0) - at(0, 0)) + v * (at(0, 1) - at(0, 0))
      : at(1, 1) + (1 - u) * (at(0, 1) - at(1, 1)) + (1 - v) * (at(1, 0) - at(1, 1));
  };

  for (let row = 0; row < CELLS; row += 1) {
    for (let column = 0; column < CELLS; column += 1) {
      const corner = (i, j) => [(column + i) * CELL - EXTENT, heights[(row + j) * size + column + i], (row + j) * CELL - EXTENT];
      const [a, b, c, d] = [corner(0, 0), corner(1, 0), corner(0, 1), corner(1, 1)];
      triangle(a, c, b, colorAt((a[1] + b[1] + c[1]) / 3));
      triangle(b, c, d, colorAt((b[1] + c[1] + d[1]) / 3));
    }
  }

  const random = createRandom(77);
  const greens = ['#2b7d68', '#1f6d64', '#3d8f70'].map(rgb);
  for (let planted = 0; planted < 260; ) {
    const r = 6 + 34 * random();
    const angle = random() * Math.PI * 2;
    const x = r * Math.cos(angle);
    const z = r * Math.sin(angle);
    const near = clearance[Math.round((z + EXTENT) / CELL) * size + Math.round((x + EXTENT) / CELL)];
    if (near < 1.7) continue;
    planted += 1;
    const tall = 0.9 + random() * 1.1;
    const wide = tall * 0.3;
    const y = heightAt(x, z) - 0.15;
    const color = greens[planted % 3];
    for (let side = 0; side < 5; side += 1) {
      const from = (side / 5) * Math.PI * 2;
      const to = ((side + 1) / 5) * Math.PI * 2;
      triangle([x, y + tall, z], [x + wide * Math.cos(to), y, z + wide * Math.sin(to)], [x + wide * Math.cos(from), y, z + wide * Math.sin(from)], color, 0.7);
    }
  }

  const trailStart = positions.length / 3;
  const cream = rgb('#fff8d8');
  const across = [-0.5, -0.17, 0.17, 0.5];
  const rung = (i) => {
    const point = path[i];
    const before = path[Math.max(i - 1, 0)];
    const after = path[Math.min(i + 1, TRAIL_STEPS)];
    const [dx, dz] = [after.x - before.x, after.z - before.z];
    const width = TRAIL_WIDTH / (Math.hypot(dx, dz) || 1);
    return across.map((side) => {
      const x = point.x - dz * width * side;
      const z = point.z + dx * width * side;
      return [x, heightAt(x, z) + 0.07, z];
    });
  };
  for (let i = 0; i < TRAIL_STEPS; i += 1) {
    const [from, to] = [rung(i), rung(i + 1)];
    for (let k = 0; k < across.length - 1; k += 1) {
      triangle(from[k], from[k + 1], to[k], cream, 0);
      triangle(from[k + 1], to[k + 1], to[k], cream, 0);
    }
  }

  return { positions: new Float32Array(positions), colors: new Float32Array(colors), trailStart, heightAt };
};
