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

// The skyline on top of a section, in a 1000 by 100 box.
export const edgePath = (seed) => ridgePath({ base: 92, height: 86, seed, bottom: 100 });

// The summit of Experience, in a 1000 by 500 box with its top in the middle.
const flank = (x) => {
  const t = Math.abs(x - 500) / 500;
  const rough = 16 * Math.sin(x / 21) + 9 * Math.sin(x / 9);
  return Math.min(500 * t ** 0.85 + rough * Math.min(t * 6, 1) * (1 - t), 500);
};
const outline = (from) => {
  let path = '';
  for (let x = from; x <= 1000; x += 5) path += `L${x} ${flank(x).toFixed(1)}`;
  return path;
};
export const peakPath = `M0 500${outline(0)}z`;
// The side of the peak that faces away from the sun.
export const peakShadePath = `M500 0${outline(500)}L830 440L742 372L758 322L640 246L648 196L556 104z`;
