import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Ridge from './Ridge';
import { PROJECTS_SEED } from '../lib/ridge';
import { projects } from '../data/site';

const SHARED = 'project-cover'; // the cover that turns into the picture on the project's own page

// Runs `change` as a view transition where the browser has them (Safari 18, Chrome), and plainly elsewhere.
const withTransition = (change) => {
  const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || isCalm) {
    change();
    return Promise.resolve();
  }
  return document.startViewTransition(change).finished.catch(() => {});
};

const Projects = () => {
  const dialog = useRef(null);
  const covers = useRef([]);
  const openIndex = useRef(null);
  const [index, setIndex] = useState(0);
  const project = projects[index];

  const open = (next) => {
    const cover = covers.current[next];
    cover.style.viewTransitionName = SHARED;
    openIndex.current = next;
    // The back button, or a swipe back on a phone, then closes the project.
    window.history.pushState({ project: next }, '');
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
    <section id="projects" className="band is-2">
      <Ridge seed={PROJECTS_SEED} />
      <div className="wrap">
        <h2 className="section-title">Selected projects</h2>
        <ul className="covers">
          {projects.map((item, i) => (
            <li key={item.title}>
              <button type="button" className="cover" aria-haspopup="dialog" onClick={() => open(i)}>
                <span className="cover-frame">
                  <img ref={(element) => { covers.current[i] = element; }} src={item.cover} alt="" width="1200" height="900" loading="lazy" decoding="async" />
                </span>
                <span className="cover-title">{item.title}</span>
                <span className="cover-info">
                  <span>{item.summary}</span>
                  <span className="cover-tools">{item.tools.join(', ')}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className="project-page"
        aria-labelledby="project-title"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
      >
        <button type="button" className="button project-close" onClick={close}>Close</button>
        <img src={project.cover} alt="" width="1200" height="900" />
        <div className="project-text">
          <h2 id="project-title">{project.title}</h2>
          {project.points.map((point) => <p key={point}>{point}</p>)}
          <h3>Built with</h3>
          <p>{project.tools.join(', ')}</p>
          {project.link && <a className="text-link" href={project.link}>{project.title} on GitHub</a>}
        </div>
      </dialog>
    </section>
  );
};

export default Projects;
