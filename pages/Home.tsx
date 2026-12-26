import React from 'react';
import { Link } from '../lib/router';
import Video from '../components/Video';
import Scene from '../components/Scene';
import PlateScene from '../components/PlateScene';
import { useNow } from '../components/ShowList';
import { PERFORMANCES } from '../data/performances';
import { REVIEWS } from '../data/press';
import { VIDEOS } from '../data/videos';
import { SHOWS, TOUR, isOn, isOver, nextShow, showDay, showTime } from '../data/tour';
import { mediumSrc } from '../data/gallery';

const SNAPS = [
  ['medha-yamini-dalal-photography-50.jpg', 'Medha balanced on one leg against a gray stone wall'],
  ['_GMD5554.jpg', 'Medha with arms crossed before her face, eyes wide'],
  ['4M1A1082.jpg', 'Medha standing with hands on hips in a sea-green sari'],
];

const Home: React.FC = () => {
  const now = useNow();
  const next = nextShow(now);
  return (
    <>
      <section className="hero">
        <div className="hero-art">
          <Scene kind="silk"><img src="/images/3d/silk.webp" width={1680} height={1030} fetchPriority="high" alt="" /></Scene>
          <img className="hero-photo" src="/images/medha-mono.webp" width={1200} height={1530} fetchPriority="high" alt="Black and white portrait of Medha looking up, both arms raised, hands in mudras" />
        </div>
        <div className="hero-band">
          <h1>Medha Srigiri</h1>
          <div className="hero-words">
            <p>Kuchipudi dancer, performing in the U.S. and India.</p>
            <div className="btns">
              <Link className="btn btn-sea" href="/contact">Book Medha</Link>
              <a className="btn btn-line" href="#watch">Watch her dance</a>
            </div>
          </div>
        </div>
      </section>

      {next && (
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
                  <div>
                    <strong>{s.city}</strong>
                    <span>{s.venue}, {isOn(s, now) ? 'on now' : showTime(s)}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p>All times are India time.</p>
            <Link className="btn btn-red" href="/shows">Tickets and directions</Link>
          </div>
        </section>
      )}

      <section className="brass" aria-labelledby="form-h">
        <h2 id="form-h">Kuchipudi is theatre you can hear</h2>
        <PlateScene />
        <div className="brass-words">
          <p>It is a classical dance-drama from Andhra Pradesh, named after the village where it began. Expect quick, buoyant footwork and stories told with the whole face.</p>
          <p>In the Tarangam, the dancer performs on the rim of a brass plate.</p>
          <img src={mediumSrc('/images/gallery/_GMD5036.jpg')} width={960} height={640} loading="lazy" alt="Medha’s feet on the rim of a brass plate, ankle bells tied" />
        </div>
      </section>

      <section className="watch" id="watch" aria-labelledby="watch-h">
        <h2 id="watch-h">Watch her dance</h2>
        <Video video={VIDEOS[0]} />
      </section>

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

      <section className="quote" aria-label="Review">
        <blockquote>“{REVIEWS[1].quote}”</blockquote>
        <p><a href={REVIEWS[1].link} target="_blank" rel="noopener noreferrer">{REVIEWS[1].source}</a>, on {REVIEWS[1].about}</p>
        <Link className="more" href="/press">Read more reviews</Link>
      </section>

      <section className="her" aria-labelledby="her-h">
        <div>
          <h2 id="her-h">Two careers, one discipline</h2>
          <p>Medha has trained in the Vempati style for 20 years. She works full-time in healthcare strategy and holds a Master’s in Kuchipudi from Aria University.</p>
          <Link className="btn btn-line" href="/about">Read her story</Link>
        </div>
        <img src={mediumSrc('/images/gallery/medha-yamini-dalal-photography-24.jpg')} width={960} height={1443} loading="lazy" alt="Medha beside a carved stone wall, one hand in a mudra" />
      </section>

      <section className="snaps" aria-labelledby="strip-h">
        <div><h2 id="strip-h">Up close</h2><Link className="more" href="/gallery">Open the gallery</Link></div>
        {SNAPS.map(([f, alt]) => <img key={f} src={mediumSrc(`/images/gallery/${f}`)} alt={alt} width={960} height={1440} loading="lazy" />)}
      </section>

      <section className="book" aria-labelledby="book-h">
        <img className="book-fan" src="/images/3d/silk.webp" width={1680} height={1030} loading="lazy" alt="" />
        <h2 id="book-h">Bring Medha to your stage</h2>
        <p className="lede">Solo performances, lecture demonstrations, workshops, choreography and collaborations.</p>
        <Link className="btn btn-red" href="/contact">Send a booking request</Link>
      </section>
    </>
  );
};
export default Home;
