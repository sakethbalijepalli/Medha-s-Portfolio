import React from 'react';
import { Link } from '../lib/router';
import Muggu, { diamond } from '../components/Muggu';

const BOOK_SHAPE = diamond(9);

const EDUCATION = [
  { degree: 'Master of Arts in Kuchipudi', place: 'Aria University', period: '2023 to 2025', note: 'Research on evolving pedagogies: how to modernize dance education while keeping its classical foundations.' },
  { degree: 'Master of Science in Healthcare Management', place: 'Weatherhead School of Management, Case Western Reserve University', period: '2020 to 2021', note: '' },
  { degree: 'Bachelor of Science in Biochemistry', place: 'Case Western Reserve University', period: '2017 to 2021', note: 'Minors in Biology, Chemistry and Mathematics.' },
];

const About: React.FC = () => (
  <div className="about-page">
    <section className="about-open">
      <div className="about-words">
        <h1>Medha has danced the Vempati style for over 17 years</h1>
        <p>Her foundation was built in the United States with <strong>Sujatha Vinjamuri</strong> and her aunt, <strong>Shailaja Akula</strong>. They shaped her technique and her understanding of what the art form is for.</p>
      </div>
      <img src="/images/gallery/medha-yamini-dalal-photography-50.jpg" width={1600} height={2400} alt="Medha balanced on one leg against a gray stone wall" />
    </section>
    <section className="about-story">
      <h2>A solo debut, then lead roles</h2>
      <div>
        <p>Medha gave her <strong>Rangapravesam</strong>, the solo debut of a classical dancer, in 2017. Growing up in the Kuchipudi community in the U.S., she was cast in lead roles in several ballets, including Vedas, Navagraha and Cosmic Shiva.</p>
        <p>She completed her Master’s in Kuchipudi at Aria University. <strong>Katyayani Kanak</strong> now mentors her and has been instrumental in shaping her as a solo artist.</p>
      </div>
    </section>
    <section className="about-work">
      <img src="/images/gallery/medium/medha-yamini-dalal-photography-24.jpg" width={960} height={1443} loading="lazy" alt="Medha beside a carved stone wall, one hand in a mudra" />
      <div>
        <h2>Healthcare by day</h2>
        <p>Medha works full-time in healthcare strategy and operations. She splits her time between the U.S. and India and performs in both, bringing the same focus and precision to each career.</p>
      </div>
    </section>
    <section className="edu" aria-labelledby="edu-h">
      <h2 id="edu-h">Education</h2>
      <ul>{EDUCATION.map(e => <li key={e.degree}><h3>{e.degree}</h3><p>{e.place}, {e.period}</p>{e.note && <p>{e.note}</p>}</li>)}</ul>
    </section>
    <section className="book">
      <Muggu size={9} shape={BOOK_SHAPE} />
      <h2>Bring Medha to your stage</h2>
      <Link className="btn btn-red" href="/contact">Send a booking request</Link>
    </section>
  </div>
);
export default About;
