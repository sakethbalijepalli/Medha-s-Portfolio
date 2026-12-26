import React from 'react';
import { FEATURES, REVIEWS } from '../data/press';

const Press: React.FC = () => (
  <div className="press-page">
    <section className="page-head"><h1>Press</h1></section>
    <section aria-label="Reviews" className="reviews">
      {REVIEWS.map(r => (
        <figure key={r.link}>
          <blockquote>“{r.quote}”</blockquote>
          <figcaption><strong>{r.source}</strong><span>{r.about}</span><a href={r.link} target="_blank" rel="noopener noreferrer">Read the review<span className="vh"> in {r.source}</span></a></figcaption>
        </figure>
      ))}
    </section>
    <section className="features" aria-labelledby="f-h">
      <h2 id="f-h">Also featured in</h2>
      <ul>{FEATURES.map(f => <li key={f.link}><a href={f.link} target="_blank" rel="noopener noreferrer">{f.title}</a><span>{f.source}. {f.note}</span></li>)}</ul>
    </section>
  </div>
);
export default Press;
