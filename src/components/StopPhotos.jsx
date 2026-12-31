import React, { useCallback, useEffect, useRef, useState } from 'react';

// The photos stand on the mountain as trail signs, one or two in a row. Units are those of the drawing, which is 344 wide.
// A sign is [x, y, width, foot]: a 4:3 photo in a frame, on posts that end at `foot`. A tree is [x, foot, height].
const FRAME = 6;
const SCENES = {
  1: {
    height: 215,
    signs: [[12, 0, 220, 204]],
    far: 'M0 177C50 147 92 165 140 153S250 133 344 163V197C250 215 80 217 0 195z',
    near: 'M0 197C60 181 120 199 180 189S290 179 344 191V205C240 217 90 217 0 207z',
    trees: [[268, 194, 52], [297, 190, 74], [324, 192, 44]],
  },
  2: {
    height: 252,
    signs: [[2, 0, 184, 200], [164, 52, 178, 238]],
    far: 'M0 186C44 170 96 176 150 192S270 206 344 196V228C250 246 80 248 0 230z',
    near: 'M0 226C60 212 120 228 180 224S290 212 344 222V240C240 254 90 254 0 242z',
    trees: [[84, 232, 40], [106, 231, 58], [128, 234, 34]],
  },
};
const heightOf = (width) => (width - 2 * FRAME) * 0.75 + 2 * FRAME;
const percent = (part, whole) => `${((part / whole) * 100).toFixed(3)}%`;

const Signs = ({ photos }) => {
  const { height, signs, far, near, trees } = SCENES[photos.length];
  const viewBox = `0 0 344 ${height}`;
  return (
    <span className="signs-scene" style={{ aspectRatio: `344 / ${height}` }}>
      <svg viewBox={viewBox} aria-hidden="true"><path className="sign-far" d={far} /></svg>
      {signs.map(([x, y, width, foot], i) => (
        <React.Fragment key={photos[i].small}>
          <svg viewBox={viewBox} aria-hidden="true">
            <path className="sign-frame" d={`M${x} ${y}h${width}v${heightOf(width)}h${-width}zM${x + width * 0.17} ${y + 20}h7V${foot}h-7zM${x + width * 0.83 - 7} ${y + 20}h7V${foot}h-7z`} />
          </svg>
          <img
            src={photos[i].small}
            alt=""
            width="720"
            height="540"
            loading="lazy"
            decoding="async"
            style={{ left: percent(x + FRAME, 344), top: percent(y + FRAME, height), width: percent(width - 2 * FRAME, 344) }}
          />
        </React.Fragment>
      ))}
      <svg viewBox={viewBox} aria-hidden="true">
        <path className="sign-near" d={near} />
        {trees.map(([x, foot, tall]) => <path key={x} className="sign-tree" d={`M${x} ${foot - tall}l${tall * 0.24} ${tall}h${tall * -0.48}z`} />)}
      </svg>
    </span>
  );
};

// The signs with a caption. They open into the full photos.
const StopPhotos = ({ caption, photos }) => {
  const dialog = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    // The back button, or a swipe back on a phone, then closes the photos.
    window.history.pushState({ photos: caption }, '');
    setIsOpen(true);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  };
  const close = () => window.history.back();
  const hide = useCallback(() => dialog.current?.close(), []);

  useEffect(() => {
    window.addEventListener('popstate', hide);
    return () => window.removeEventListener('popstate', hide);
  }, [hide]);

  return (
    <>
      <button type="button" className="signs" aria-haspopup="dialog" onClick={open}>
        <Signs photos={photos} />
        <span className="signs-caption">
          {caption}
          <span className="signs-more">{photos.length === 1 ? 'View photo' : 'View photos'}</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="photo-view"
        aria-label={caption}
        onClose={() => setIsOpen(false)}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
      >
        <button type="button" className="button project-close" onClick={close}>Close</button>
        {/* The full photos load only when someone opens them. */}
        <div className="photo-view-list">
          {isOpen && photos.map(({ src, alt }) => <img key={src} src={src} alt={alt} width="1200" height="900" />)}
        </div>
        <p>{caption}</p>
      </dialog>
    </>
  );
};

export default StopPhotos;
