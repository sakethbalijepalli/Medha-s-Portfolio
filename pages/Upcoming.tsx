import React from 'react';
import ShowList, { useNow } from '../components/ShowList';
import { Link } from '../lib/router';
import { PROGRAMME, SHOWS, TOUR, nextShow } from '../data/tour';

const Upcoming: React.FC = () => {
  const next = nextShow(useNow());
  const cities = new Set(SHOWS.map(s => s.city)).size;
  return (
    <div className="shows-page">
      <section className="page-head">
        <h1>{TOUR.name}</h1>
        {next ? (
          <p className="lede">A one-hour Kuchipudi and Bharatanatyam duet by Medha Srigiri and {TOUR.partner}. {SHOWS.length} shows in {cities} cities, all times in India Standard Time.</p>
        ) : (
          <>
            <p className="lede">The tour has finished, and no new dates are listed yet. Sign up at the bottom of this page to hear first, or invite Medha to your city.</p>
            <Link className="btn btn-light" href="/contact">Invite Medha</Link>
          </>
        )}
      </section>
      <section aria-labelledby="dates-h"><h2 id="dates-h" className="vh">Tour dates</h2><ShowList /></section>
      <section className="programme" aria-labelledby="prog-h">
        <img src="/images/tour/swathi-hero.jpg" width={750} height={938} loading="lazy" alt="Swathi Krishnakumar in a purple and blue costume, jasmine in her hair" />
        <div>
          <h2 id="prog-h">What you’ll see</h2>
          <ul>{PROGRAMME.map(p => <li key={p.piece}><strong>{p.piece}</strong><span>{p.by}</span></li>)}</ul>
          <p>Swathi is a Bangalore-based Bharatanatyam dancer of the Thanjavur school. She and Medha met through their M.A. in Kuchipudi.</p>
          <p className="links">
            <a href={TOUR.site} target="_blank" rel="noopener noreferrer">Full credits and route on the tour site</a>
            <a href={TOUR.partnerInstagram} target="_blank" rel="noopener noreferrer">Swathi on Instagram</a>
          </p>
        </div>
      </section>
    </div>
  );
};
export default Upcoming;
