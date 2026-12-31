import React, { useCallback, useEffect, useRef, useState } from 'react';

// Small prints beside a caption. They open into the full photos, in color.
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
      <button type="button" className={photos.length === 1 ? 'prints is-single' : 'prints'} aria-haspopup="dialog" onClick={open}>
        <span className="prints-stack">
          {photos.map(({ small }) => (
            <span key={small} className="print"><img src={small} alt="" width="720" height="540" loading="lazy" decoding="async" /></span>
          ))}
        </span>
        <span className="prints-caption">
          {caption}
          <span className="prints-more">{photos.length === 1 ? 'View photo' : 'View photos'}</span>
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
