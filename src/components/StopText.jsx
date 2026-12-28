import React from 'react';
import ExperienceObject from './ExperienceObject';

// What one stop on the mountain says about a job.
const StopText = ({ job }) => (
  <div className="stop-text">
    <ExperienceObject name={job.object} />
    <h3 className={job.organization.length > 20 ? 'is-long' : undefined}>{job.organization}</h3>
    <p className="stop-role">{job.role}<br />{job.dates}</p>
    <div className="stop-story">{job.story.map((text) => <p key={text}>{text}</p>)}</div>
    {job.photos.length > 0 && (
      <div className="stop-photos">
        {job.photos.map((photo) => <img key={photo.src} {...photo} loading="lazy" decoding="async" />)}
      </div>
    )}
  </div>
);

export default StopText;
