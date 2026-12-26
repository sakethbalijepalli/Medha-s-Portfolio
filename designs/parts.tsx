import React from 'react';
import { Link } from '../lib/router';
import { useNow } from '../components/ShowList';
import Video from '../components/Video';
import { PERFORMANCES } from '../data/performances';
import { REVIEWS } from '../data/press';
import { VIDEOS } from '../data/videos';
import { SHOWS, TOUR, isOn, isOver, nextShow, showDay, showTime } from '../data/tour';

// The same facts in every design. Each design arranges and styles them itself.
export const Dates: React.FC = () => {
  const now = useNow();
  const next = nextShow(now);
  if (!next) return null;
  return (
    <section className="tour" aria-labelledby="tour-h">
      <div className="tour-words">
        <h2 id="tour-h">Upcoming shows</h2>
        <h3>{TOUR.name}</h3>
        <p className="lede">A one-hour duet with Bharatanatyam dancer {TOUR.partner}.</p>
        <div className="tour-pair">
          <figure><img src="/images/tour/medha-hero.jpg" width={750} height={914} loading="lazy" alt="Medha on stage in a maroon and gold sari, eyes wide" /><figcaption>Medha Srigiri, Kuchipudi</figcaption></figure>
          <figure><img src="/images/tour/swathi-hero.jpg" width={750} height={938} loading="lazy" alt="Swathi in a purple and blue costume, jasmine in her hair, one hand at her chin" /><figcaption>Swathi Krishnakumar, Bharatanatyam</figcaption></figure>
        </div>
      </div>
      <div className="tour-dates">
        <ol>
          {SHOWS.filter(s => !isOver(s, now)).map(s => (
            <li key={s.start} className={s === next ? 'is-next' : ''}>
              <time dateTime={s.start}>{showDay(s)}</time>
              <div><strong>{s.city}</strong><span>{s.venue}, {isOn(s, now) ? 'on now' : showTime(s)}</span></div>
            </li>
          ))}
        </ol>
        <p>All times are India time.</p>
        <Link className="btn btn-red" href="/shows">Tickets and directions</Link>
      </div>
    </section>
  );
};

export const Watch: React.FC = () => (
  <section className="watch" id="watch" aria-labelledby="watch-h">
    <h2 id="watch-h">Watch her dance</h2>
    <Video video={VIDEOS[0]} />
  </section>
);

export const Form: React.FC<{ img: string; w: number; h: number }> = ({ img, w, h }) => (
  <section className="form" aria-labelledby="form-h">
    <img src={img} width={w} height={h} loading="lazy" alt="Medha’s feet on the rim of a brass plate, ankle bells tied" />
    <div>
      <h2 id="form-h">Kuchipudi is theatre you can hear</h2>
      <p>It is a classical dance-drama from Andhra Pradesh, named after the village where it began. Expect quick, buoyant footwork and stories told with the whole face.</p>
      <p>In the Tarangam, the dancer performs on the rim of a brass plate.</p>
    </div>
  </section>
);

export const Stages: React.FC = () => (
  <section className="stages" aria-labelledby="stage-h">
    <div className="stages-head"><h2 id="stage-h">On stage</h2><Link className="more" href="/performances">See all performances</Link></div>
    <ul tabIndex={0} aria-label="Recent performances, scrolls sideways">
      {PERFORMANCES.map(p => (
        <li key={p.title}>
          <img src={p.imageUrl} alt={p.alt} width={1400} height={933} loading="lazy" />
          <strong>{p.title}</strong><span>{p.location}, {p.date}</span>
        </li>
      ))}
    </ul>
  </section>
);

export const Quote: React.FC<{ n: number }> = ({ n }) => (
  <section className="quote" aria-label="Review">
    <blockquote>“{REVIEWS[n].quote}”</blockquote>
    <p><a href={REVIEWS[n].link} target="_blank" rel="noopener noreferrer">{REVIEWS[n].source}</a>, on {REVIEWS[n].about}</p>
    <Link className="more" href="/press">Read more reviews</Link>
  </section>
);

export const Her: React.FC<{ img: string; w: number; h: number; alt: string }> = ({ img, w, h, alt }) => (
  <section className="her" aria-labelledby="her-h">
    <div>
      <h2 id="her-h">Two careers, one discipline</h2>
      <p>Medha has trained in the Vempati style for 20 years. She works full-time in healthcare strategy and holds a Master’s in Kuchipudi from Aria University.</p>
      <Link className="btn btn-line" href="/about">Read her story</Link>
    </div>
    <img src={img} width={w} height={h} loading="lazy" alt={alt} />
  </section>
);

export const Book: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <section className="book" aria-labelledby="book-h">
    <div>
      <h2 id="book-h">Bring Medha to your stage</h2>
      <p className="lede">Solo performances, lecture demonstrations, workshops, choreography and collaborations.</p>
      <Link className="btn btn-red" href="/contact">Send a booking request</Link>
    </div>
    {children}
  </section>
);
