import { trailXAt } from '../lib/trail';
import { createGait } from './gait';

// Walks the hiker down the trail of the flat mountain. The walker is sticky, so only its x follows the scroll here.
export const startWalk = (walker, scroller) => {
  const hiker = walker.querySelector('.hiker');
  const step = createGait(hiker);
  let source;
  let trail;
  let lastY;
  let facing = 1;
  let frame = 0;

  const walk = () => {
    frame = 0;
    const { trail: current } = walker.parentElement.dataset;
    if (current !== source) {
      source = current;
      trail = JSON.parse(current);
    }
    const y = walker.offsetTop;
    const moved = lastY === undefined ? 0 : y - lastY;
    lastY = y;
    // Unhurried: about 200px a step pair, and never faster than that even in a quick scroll.
    step(Math.min(Math.abs(moved) / 32, 0.13));
    // Turns only at real bends, not at every small sway.
    const ahead = Math.sign(moved || 1) * (trailXAt(trail, y + 50) - trailXAt(trail, y - 50));
    if (Math.abs(ahead) > 16) facing = Math.sign(ahead);
    const size = 0.75 + 0.55 * (y / trail.height); // nearer, so larger
    hiker.style.transform = `translateX(${trailXAt(trail, y).toFixed(1)}px) scale(${(facing * size).toFixed(3)}, ${size.toFixed(3)})`;
    hiker.style.visibility = 'visible';
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(walk);
  };

  request();
  scroller.addEventListener('scroll', request, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    scroller.removeEventListener('scroll', request);
  };
};
