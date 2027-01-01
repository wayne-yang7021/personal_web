// The condition of the side by side layout in index.css.
const SIDE_BY_SIDE = '(min-width: 800px), (min-width: 560px) and (max-height: 500px)';
export const isSideBySide = () => window.matchMedia(SIDE_BY_SIDE).matches;

// How far down the screen a job is when the hiker stands at its sign. `covered` is the height that the 3D scene takes on phones held upright.
export const readingLine = (covered) => (
  isSideBySide() ? window.innerHeight * 0.32 : covered + (window.innerHeight - covered) * 0.25
);
