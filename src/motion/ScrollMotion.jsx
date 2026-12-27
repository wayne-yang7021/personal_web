import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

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

        // In Experience, a hill moves back as the next one rises in front of it.
        gsap.utils.toArray('.era').forEach((era, index, eras) => {
          if (index === 0) return;
          gsap.to(eras[index - 1].querySelector('.era-body'), {
            scale: 0.9,
            opacity: 0.15,
            ease: 'none',
            scrollTrigger: { trigger: era, start: 'top 80%', end: 'top 5%', scrub: true },
          });
        });

        // Each nearer ridge rises over the section behind it.
        gsap.utils.toArray('.band:not(#projects) > .edge').forEach((edge) => {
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
