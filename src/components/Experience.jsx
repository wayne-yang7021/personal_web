import React, { useCallback, useState } from 'react';
import Climb from './Climb';
import Massif from './Massif';

const Experience = () => {
  const [start, setStart] = useState(null);
  const open = (index) => {
    window.history.pushState({ climb: index }, '');
    setStart(index);
  };
  const close = useCallback(() => setStart(null), []);

  return (
    <section id="experience" className="band is-1 experience">
      <div className="wrap experience-intro">
        <h2 className="approach">Experience</h2>
        <p className="lead">The summit is my most recent work. Pick a sign to walk that part of the trail.</p>
      </div>
      <Massif onPick={open} />
      {start !== null && <Climb start={start} onClose={close} />}
    </section>
  );
};

export default Experience;
