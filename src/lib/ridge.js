const heightAt = (x, seed) => {
  const u = (x / 1000) * Math.PI * 2;
  return (
    0.55 * Math.abs(Math.sin(u * 0.9 + seed)) +
    0.3 * Math.abs(Math.sin(u * 2.1 + seed * 2.3)) +
    0.1 * Math.sin(u * 5.3 + seed) +
    0.05 * Math.sin(u * 13 + seed * 3)
  );
};

// Draws a mountain skyline as an SVG path, 1000 units wide. The same seed always gives the same ridge.
export const ridgePath = ({ base, height, seed, bottom, step = 10 }) => {
  let path = `M0 ${bottom}`;
  for (let x = 0; x <= 1000; x += step) path += `L${x} ${(base - height * heightAt(x, seed)).toFixed(1)}`;
  return `${path}L1000 ${bottom}z`;
};

// Projects rises right behind the last job, so Experience needs its skyline too.
export const PROJECTS_SEED = 3.2;

// The skyline on top of a section, in a 1000 by 100 box.
const EDGE = { base: 92, height: 86 };
export const edgePath = (seed) => ridgePath({ ...EDGE, seed, bottom: 100 });
// How high the ground is at x (0 to 1), as a share of the edge's height.
export const edgeHeightAt = (x, seed) => (100 - EDGE.base + EDGE.height * heightAt(x * 1000, seed)) / 100;
