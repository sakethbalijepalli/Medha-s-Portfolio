import React, { useState } from 'react';
import type { PerformanceVideo } from '../data/videos';

// YouTube loads only after the visitor presses play.
const Video: React.FC<{ video: PerformanceVideo }> = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
        />
      ) : (
        <button onClick={() => setPlaying(true)}>
          <img src={video.poster} alt="" width={1280} height={720} loading="lazy" />
          <span className="btn btn-red">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
            Play video<span className="vh">: {video.title}</span>
          </span>
        </button>
      )}
      <figcaption>{video.title}</figcaption>
    </figure>
  );
};
export default Video;
