import React, { useRef } from 'react';
import { resume } from '../data/site';

const LINKS = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['research', 'Research'],
  ['experiments', 'Experiments'],
  ['contact', 'Contact'],
];

const Menu = ({ isDepth, onToggleDepth }) => {
  const dialog = useRef(null);
  const close = () => dialog.current.close();

  return (
    <>
      <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        Menu
      </button>
      {/* A click on the dialog element itself is a click on its backdrop. */}
      <dialog ref={dialog} className="menu" aria-label="Menu" onClick={(event) => event.target === dialog.current && close()}>
        <nav>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={close}>{label}</a>
          ))}
          <a href={resume.page}>Resume</a>
        </nav>
        <div className="menu-actions">
          <button type="button" className="button" aria-pressed={isDepth} onClick={onToggleDepth}>
            {isDepth ? 'See the daylight' : 'See the depth map'}
          </button>
          <button type="button" className="button is-plain" onClick={close}>Close</button>
        </div>
      </dialog>
    </>
  );
};

export default Menu;
