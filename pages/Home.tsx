import React, { useState } from 'react';
import { Link } from '../lib/router';
import Video from '../components/Video';
import { useNow } from '../components/ShowList';
import { PERFORMANCES } from '../data/performances';
import { REVIEWS } from '../data/press';
import { VIDEOS } from '../data/videos';
import { SHOWS, TOUR, isOn, isOver, nextShow, showDay, showTime } from '../data/tour';
import { mediumSrc } from '../data/gallery';

const STRIP = [
  ['_GMD5554.jpg', 'Medha with arms crossed before her face, eyes wide'],
  ['_GMD3298.jpg', 'Medha in a long side lunge in blue stage light'],
  ['4M1A1082.jpg', 'Medha standing with hands on hips in a sea-green sari'],
  ['medha-yamini-dalal-photography-50.jpg', 'Medha balanced on one leg against a gray stone wall'],
];

const PerformanceStage: React.FC = () => {
  const [active, setActive] = useState(0);
  return (
    <section className="stage" aria-labelledby="stage-h">
      <h2 id="stage-h">On stage</h2>
      <div className="stage-view">
        {PERFORMANCES.map((p, i) => (
          <img key={p.title} src={p.imageUrl} alt={i === active ? p.alt : ''} aria-hidden={i !== active} className={i === active ? 'is-lit' : ''} loading="lazy" />
        ))}
      </div>
      <ul className="stage-list">
        {PERFORMANCES.map((p, i) => (
          <li key={p.title}>
            <button aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <strong>{p.title}</strong><span>{p.location}, {p.date}</span>
            </button>
          </li>
        ))}
      </ul>
      <Link className="more" href="/performances">See all performances</Link>
    </section>
  );
};

const Home: React.FC = () => {
  const now = useNow();
  const next = nextShow(now);
  return (
    <>
      <section className="hero">
        <img className="hero-photo" src="/images/Home_page_photo.JPG" width={1920} height={1280} fetchPriority="high" alt="Medha in a green silk sari at dusk, one hand raised to her ear, a lit temple on the hill behind her" />
        <h1>Medha Srigiri</h1>
        <div className="hero-foot">
          <p>Kuchipudi dancer, performing in the U.S. and India.</p>
          <div className="btns">
            <Link className="btn btn-red" href="/contact">Book Medha</Link>
            <a className="btn btn-line" href="#watch">Watch her dance</a>
          </div>
        </div>
      </section>

      {next && (
        <section className="tour" aria-labelledby="tour-h">
          <div className="tour-words">
            <h2 id="tour-h">Upcoming shows</h2>
            <h3>{TOUR.name}</h3>
            <p className="lede">A one-hour duet with Bharatanatyam dancer {TOUR.partner}.</p>
            <ol className="tour-dates">
              {SHOWS.filter(s => !isOver(s, now)).map(s => (
                <li key={s.start} className={s === next ? 'is-next' : undefined}>
                  <time dateTime={s.start}>{showDay(s)}</time>
                  <span><strong>{s.city}</strong>{s.venue}, {isOn(s, now) ? 'on now' : showTime(s)}</span>
                </li>
              ))}
            </ol>
            <p className="tour-note">All times are India time.</p>
            <Link className="btn btn-light" href="/shows">Tickets and directions</Link>
          </div>
          <div className="tour-pair">
            <figure><img src="/images/tour/medha-hero.jpg" width={750} height={914} loading="lazy" alt="Medha on stage in a maroon and gold sari, eyes wide" /><figcaption>Medha Srigiri, Kuchipudi</figcaption></figure>
            <figure><img src="/images/tour/swathi-hero.jpg" width={750} height={938} loading="lazy" alt="Swathi in a purple and blue costume, jasmine in her hair, one hand at her chin" /><figcaption>Swathi Krishnakumar, Bharatanatyam</figcaption></figure>
          </div>
        </section>
      )}

      <section className="form-of" aria-labelledby="form-h">
        <div className="form-words">
          <h2 id="form-h">Kuchipudi is theatre you can hear</h2>
          <p>It is a classical dance-drama from Andhra Pradesh, named after the village where it began. Expect quick, buoyant footwork and stories told with the whole face.</p>
          <p>In the Tarangam, the dancer performs on the rim of a brass plate.</p>
        </div>
        <img src="/images/gallery/_GMD5036.jpg" width={2400} height={1600} loading="lazy" alt="Medha’s feet on the rim of a brass plate, ankle bells tied" />
      </section>

      <section className="watch" id="watch" aria-labelledby="watch-h">
        <h2 id="watch-h">Watch her dance</h2>
        <Video video={VIDEOS[0]} />
      </section>

      <PerformanceStage />

      <section className="quote" aria-label="Review">
        <blockquote>“{REVIEWS[1].quote}”</blockquote>
        <p><a href={REVIEWS[1].link} target="_blank" rel="noopener noreferrer">{REVIEWS[1].source}</a>, on {REVIEWS[1].about}</p>
        <Link className="more" href="/press">Read more reviews</Link>
      </section>

      <section className="her" aria-labelledby="her-h">
        <img src="/images/gallery/Picsart_24-04-21_11-28-33-465.jpg" width={1600} height={2400} loading="lazy" alt="Black and white portrait of Medha with both arms raised, hands in mudras" />
        <div>
          <h2 id="her-h">Two careers, one discipline</h2>
          <p>Medha has trained in the Vempati style for over 17 years. She works full-time in healthcare strategy and holds a Master’s in Kuchipudi from Aria University.</p>
          <Link className="btn btn-red" href="/about">Read her story</Link>
        </div>
      </section>

      <section className="strip" aria-labelledby="strip-h">
        <h2 id="strip-h">Up close</h2>
        <div className="strip-row">
          {STRIP.map(([f, alt]) => <img key={f} src={mediumSrc(`/images/gallery/${f}`)} alt={alt} width={960} height={1440} loading="lazy" />)}
        </div>
        <Link className="more" href="/gallery">Open the gallery</Link>
      </section>

      <section className="book" aria-labelledby="book-h">
        <h2 id="book-h">Bring Medha to your stage</h2>
        <p className="lede">Solo performances, lecture demonstrations, workshops, choreography and collaborations.</p>
        <Link className="btn btn-light" href="/contact">Send a booking request</Link>
      </section>
    </>
  );
};
export default Home;
