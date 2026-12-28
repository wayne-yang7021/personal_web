// The trail in Experience. It runs through `points` ([x, y], from top to bottom) and only ever goes down,
// so its position is one x for every y. That lets the drawing and the walking cat share one function.
const smooth = (t) => t * t * (3 - 2 * t);

export const trailXAt = ({ points, sway }, y) => {
  let next = points.findIndex((point) => point[1] >= y);
  if (next === -1) next = points.length - 1;
  const [toX, toY] = points[next];
  const [fromX, fromY] = points[Math.max(next - 1, 0)];
  const t = toY === fromY ? 1 : Math.min(Math.max((y - fromY) / (toY - fromY), 0), 1);
  // No sway at the summit, where the trail has to start under the flag.
  return fromX + (toX - fromX) * smooth(t) + sway * Math.sin(y / 85) * Math.min(y / 300, 1);
};

// The outline of the trail, narrow at the summit and wide at the foot, as an SVG path.
export const trailPath = (trail, height, widths) => {
  const left = [];
  const right = [];
  const step = 8;
  for (let y = 0; y <= height + step; y += step) {
    const x = trailXAt(trail, y);
    const slope = (trailXAt(trail, y + 1) - trailXAt(trail, y - 1)) / 2;
    const half = (widths[0] + (widths[1] - widths[0]) * (y / height)) / 2;
    const length = Math.hypot(slope, 1);
    left.push(`${(x - half / length).toFixed(1)} ${(y + (half * slope) / length).toFixed(1)}`);
    right.push(`${(x + half / length).toFixed(1)} ${(y - (half * slope) / length).toFixed(1)}`);
  }
  return `M${left.join('L')}L${right.reverse().join('L')}z`;
};
