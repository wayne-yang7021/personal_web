import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import FlatMountain from './FlatMountain';
import Mountain3D, { canShow3d } from './Mountain3D';
import { readingLine } from '../lib/climb';

// The walk down the mountain, on a page of its own. It starts at the job whose sign was picked and runs on to the others.
const Climb = ({ start, onClose }) => {
  const dialog = useRef(null);
  const [is3d, setIs3d] = useState(canShow3d);
  const showFlat = useCallback(() => setIs3d(false), []);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
    const stage = element.querySelector('.stage-3d');
    const text = element.querySelectorAll('.stop-text')[start];
    element.scrollTop += text.getBoundingClientRect().top - readingLine(stage ? stage.offsetHeight : 0);
  }, [start, is3d]);

  // The back button, or a swipe back on a phone, closes the page. Going back from a photo leaves it open.
  useEffect(() => {
    const onPopState = ({ state }) => {
      if (state?.climb !== undefined) return;
      dialog.current.close();
      onClose();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [onClose]);

  const close = () => window.history.back();

  return (
    <dialog
      ref={dialog}
      className="climb"
      aria-label="Experience"
      onCancel={(event) => {
        // React also sends the cancel of an opened photo through here.
        if (event.target !== dialog.current) return;
        event.preventDefault();
        close();
      }}
    >
      <button type="button" className="button project-close" onClick={close}>Close</button>
      {is3d ? <Mountain3D onFail={showFlat} /> : <FlatMountain />}
    </dialog>
  );
};

export default Climb;
