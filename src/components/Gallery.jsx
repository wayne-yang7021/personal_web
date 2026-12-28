import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const SHARED = 'project-cover'; // the cover that turns into the picture on the item's own page

// Runs `change` as a view transition where the browser has them (Safari 18, Chrome), and plainly elsewhere.
const withTransition = (change) => {
  const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || isCalm) {
    change();
    return Promise.resolve();
  }
  return document.startViewTransition(change).finished.catch(() => {});
};

// Covers that each open into a page of their own, for projects and research.
// `note` returns the small line on a cover, `details` what the page says under the title.
const Gallery = ({ id, items, note, details }) => {
  const dialog = useRef(null);
  const covers = useRef([]);
  const openIndex = useRef(null);
  const [index, setIndex] = useState(0);
  const current = items[index];

  const open = (next) => {
    const cover = covers.current[next];
    cover.style.viewTransitionName = SHARED;
    openIndex.current = next;
    // The back button, or a swipe back on a phone, then closes the page.
    window.history.pushState({ [id]: next }, '');
    withTransition(() => {
      cover.style.viewTransitionName = '';
      flushSync(() => setIndex(next));
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    });
  };

  const hide = useCallback(() => {
    if (openIndex.current === null) return;
    const cover = covers.current[openIndex.current];
    openIndex.current = null;
    withTransition(() => {
      dialog.current.close();
      cover.style.viewTransitionName = SHARED;
    }).then(() => {
      cover.style.viewTransitionName = '';
    });
  }, []);

  useEffect(() => {
    window.addEventListener('popstate', hide);
    return () => window.removeEventListener('popstate', hide);
  }, [hide]);

  const close = () => window.history.back();

  return (
    <>
      <ul className={items.length === 1 ? 'covers is-single' : 'covers'}>
        {items.map((item, i) => (
          <li key={item.title}>
            <button type="button" className="cover" aria-haspopup="dialog" onClick={() => open(i)}>
              <span className="cover-frame">
                <img ref={(element) => { covers.current[i] = element; }} src={item.cover} alt="" width="1200" height="900" loading="lazy" decoding="async" />
              </span>
              <span className="cover-title">{item.title}</span>
              <span className="cover-info">
                <span>{item.summary}</span>
                <span className="cover-tools">{note(item)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="project-page"
        aria-labelledby={`${id}-title`}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
      >
        <button type="button" className="button project-close" onClick={close}>Close</button>
        <img src={current.cover} alt="" width="1200" height="900" />
        <div className="project-text">
          <h2 id={`${id}-title`}>{current.title}</h2>
          {details(current)}
        </div>
      </dialog>
    </>
  );
};

export default Gallery;
