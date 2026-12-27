// Draws a mountain skyline as an SVG path, 1000 units wide. The same seed always gives the same ridge.
export const ridgePath = ({ base, height, seed, bottom, step = 10 }) => {
  let path = `M0 ${bottom}`;
  for (let x = 0; x <= 1000; x += step) {
    const u = (x / 1000) * Math.PI * 2;
    const peaks =
      0.55 * Math.abs(Math.sin(u * 0.9 + seed)) +
      0.3 * Math.abs(Math.sin(u * 2.1 + seed * 2.3)) +
      0.1 * Math.sin(u * 5.3 + seed) +
      0.05 * Math.sin(u * 13 + seed * 3);
    path += `L${x} ${(base - height * peaks).toFixed(1)}`;
  }
  return `${path}L1000 ${bottom}z`;
};
