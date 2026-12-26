import React from 'react';
import Video from '../components/Video';
import { PERFORMANCES } from '../data/performances';
import { VIDEOS, YOUTUBE_CHANNEL } from '../data/videos';

const Highlights: React.FC = () => (
  <div className="perf-page">
    <section className="page-head"><h1>Performances</h1></section>
    <section className="perf-list" aria-label="Past performances">
      {PERFORMANCES.map((p, i) => (
        <figure key={p.title}>
          <img src={p.imageUrl} alt={p.alt} width={1400} height={933} loading={i ? 'lazy' : 'eager'} />
          <figcaption><h2>{p.title}</h2><p>{p.location}, {p.date}</p></figcaption>
        </figure>
      ))}
    </section>
    <section className="watch" aria-labelledby="v-h">
      <h2 id="v-h">Watch her dance</h2>
      <div className="videos">{VIDEOS.map(v => <Video key={v.id} video={v} />)}</div>
      <a className="more" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">More on YouTube</a>
    </section>
  </div>
);
export default Highlights;
