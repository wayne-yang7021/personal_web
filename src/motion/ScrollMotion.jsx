import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { trailXAt } from '../lib/trail';

gsap.registerPlugin(ScrollTrigger, useGSAP);
// The iOS address bar changes the viewport height while scrolling; that is not a real resize.
ScrollTrigger.config({ ignoreMobileResize: true });

const TRAVEL = 2.5; // how far the camera moves, in the same units as data-depth
const FADE_FROM = 2.1; // layers fade as they pass the camera, before they cover the screen
const FADE_LENGTH = 1.3;

const ScrollMotion = ({ scope }) => {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const layers = gsap.utils.toArray('.layer').map((element) => ({
          depth: Number(element.dataset.depth),
          set: gsap.quickSetter(element, 'css'),
        }));
        const camera = { z: 0 };

        // A layer at depth d looks d / (d - z) times larger once the camera has moved z towards it.
        const render = () => {
          layers.forEach(({ depth, set }) => {
            const scale = Math.min(depth / Math.max(depth - camera.z, 0.01), 4);
            const opacity = gsap.utils.clamp(0, 1, 1 - (scale - FADE_FROM) / FADE_LENGTH);
            set({ scale, opacity, visibility: opacity === 0 ? 'hidden' : 'visible' });
          });
        };

        gsap.to(camera, {
          z: TRAVEL,
          ease: 'none',
          onUpdate: render,
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.4,
            toggleClass: 'is-moving',
          },
        });

        gsap.to('.hero-copy', {
          autoAlpha: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: '22% top', scrub: true },
        });

        // Titles arrive from further away, the same move as the hero camera.
        gsap.utils.toArray('.approach').forEach((title) => {
          gsap.from(title, {
            scale: 0.72,
            ease: 'none',
            scrollTrigger: { trigger: title.parentElement, start: 'top 100%', end: 'top 45%', scrub: 0.3 },
          });
        });

        // In Experience a hiker walks the trail. The walker is sticky, so only its x follows the scroll here.
        const walker = document.querySelector('.walker');
        const hiker = walker.querySelector('.hiker');
        const body = walker.querySelector('.hiker-body');
        const arm = walker.querySelector('.pole-arm');
        const legs = [...walker.querySelectorAll('.leg')].map((leg) => ({ leg, shin: leg.querySelector('.shin') }));
        const setHiker = gsap.quickSetter(hiker, 'css');
        let source;
        let trail;
        let lastY;
        let facing = 1;
        let stride = 0.9;

        const pose = () => {
          const reach = legs.map(({ leg, shin }, index) => {
            const phase = stride + index * Math.PI;
            const hip = -22 * Math.sin(phase);
            const knee = 5 + 32 * Math.max(Math.cos(phase), 0); // bends while the leg swings forward
            leg.setAttribute('transform', `rotate(${hip.toFixed(1)} 34 66)`);
            shin.setAttribute('transform', `rotate(${knee.toFixed(1)} 34 86)`);
            return 20 * Math.cos((hip * Math.PI) / 180) + 22 * Math.cos(((hip + knee) * Math.PI) / 180);
          });
          // Keeps the lower foot on the ground.
          body.setAttribute('transform', `translate(0 ${(42 - Math.max(...reach)).toFixed(1)})`);
          arm.setAttribute('transform', `rotate(${(7 * Math.sin(stride)).toFixed(1)} 37 38)`);
        };

        const walk = () => {
          const { trail: current } = walker.parentElement.dataset;
          if (current !== source) {
            source = current;
            trail = JSON.parse(current);
          }
          const y = walker.offsetTop;
          const moved = lastY === undefined ? 0 : y - lastY;
          lastY = y;
          // Unhurried: about 200px a step pair, and never faster than that even in a quick scroll.
          stride += Math.min(Math.abs(moved) / 32, 0.13);
          // Turns only at real bends, not at every small sway.
          const ahead = Math.sign(moved || 1) * (trailXAt(trail, y + 50) - trailXAt(trail, y - 50));
          if (Math.abs(ahead) > 16) facing = Math.sign(ahead);
          const size = 0.75 + 0.55 * (y / trail.height); // nearer, so larger
          pose();
          setHiker({ x: trailXAt(trail, y), scaleX: facing * size, scaleY: size, visibility: 'visible' });
        };
        ScrollTrigger.create({ trigger: '.mountain', start: 'top bottom', end: 'bottom top', onUpdate: walk, onRefresh: walk });

        // Each nearer ridge rises over the section behind it.
        gsap.utils.toArray('.band > .edge').forEach((edge) => {
          gsap.from(edge, {
            scaleY: 0.35,
            ease: 'none',
            scrollTrigger: { trigger: edge.parentElement, start: 'top 115%', end: 'top 40%', scrub: true },
          });
        });
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope },
  );

  return null;
};

export default ScrollMotion;
