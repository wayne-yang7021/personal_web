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

        // In Experience a cat walks down the trail. It is sticky, so only its x follows the scroll here.
        const walker = document.querySelector('.walker');
        const cat = walker.firstElementChild;
        const setCat = gsap.quickSetter(cat, 'css');
        let source;
        let trail;
        let lastX;
        let facing = 1;
        const walk = () => {
          const { trail: current } = walker.parentElement.dataset;
          if (current !== source) {
            source = current;
            trail = JSON.parse(current);
          }
          const y = walker.offsetTop;
          const x = trailXAt(trail, y);
          if (Math.abs(x - lastX) > 0.5) facing = x > lastX ? 1 : -1;
          lastX = x;
          const size = 0.7 + 0.6 * (y / trail.height); // nearer, so larger
          setCat({ x, y: -Math.abs(Math.sin(y / 14)) * 3, scaleX: facing * size, scaleY: size, visibility: 'visible' });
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
