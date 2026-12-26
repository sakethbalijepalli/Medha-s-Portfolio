import React from 'react';
import ShowList, { useNow } from '../components/ShowList';
import { Link } from '../lib/router';
import { PROGRAMME, TOUR, nextShow } from '../data/tour';

const Upcoming: React.FC = () => {
  const next = nextShow(useNow());
  return (
    <div className="shows-page">
      <section className="page-head">
        <h1>Upcoming shows</h1>
        {!next && (
          <>
            <p className="lede">The {TOUR.name} tour has finished, and no new dates are listed yet. Sign up at the bottom of this page to hear first, or invite Medha to your city.</p>
            <Link className="btn btn-red" href="/contact">Invite Medha</Link>
          </>
        )}
      </section>
      {next && (
        <section className="tour-list" aria-labelledby="dates-h">
          <h2 id="dates-h">{TOUR.name}</h2>
          <p className="lede">A one-hour Kuchipudi and Bharatanatyam duet by Medha Srigiri and {TOUR.partner}. All times are India time.</p>
          <ShowList />
        </section>
      )}
      <section className="dancers" aria-labelledby="dancers-h">
        <h2 id="dancers-h">The dancers</h2>
        <article>
          <img src="/images/tour/medha-hero.jpg" width={750} height={914} loading="lazy" alt="Medha Srigiri on stage in a maroon and gold sari, eyes wide" />
          <h3>Medha Srigiri</h3>
          <p>Medha dances Kuchipudi in the Vempati style and has trained for over 17 years. She gave her solo debut in 2017 and is mentored by Katyayani Kanak.</p>
          <Link className="more" href="/about">Read Medha’s story</Link>
        </article>
        <article>
          <img src="/images/tour/swathi-hero.jpg" width={750} height={938} loading="lazy" alt="Swathi Krishnakumar in a purple and blue costume, jasmine in her hair" />
          <h3>{TOUR.partner}</h3>
          <p>Swathi is a Bangalore-based Bharatanatyam dancer of the Thanjavur school. She and Medha met through their M.A. in Kuchipudi.</p>
          <a className="more" href={TOUR.partnerInstagram} target="_blank" rel="noopener noreferrer">Swathi on Instagram</a>
        </article>
      </section>
      <section className="programme" aria-labelledby="prog-h">
        <div>
          <h2 id="prog-h">{next ? 'What you’ll see' : 'What they danced'}</h2>
          <a className="more" href={TOUR.site} target="_blank" rel="noopener noreferrer">Full credits on the tour site</a>
        </div>
        <ul>{PROGRAMME.map(p => <li key={p.piece}><strong>{p.piece}</strong><span>{p.by}</span></li>)}</ul>
      </section>
    </div>
  );
};
export default Upcoming;
