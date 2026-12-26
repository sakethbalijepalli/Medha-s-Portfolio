import React from 'react';
import './close.css';
import { Link } from '../lib/router';
import { Book, Dates, Form, Her, Quote, Stages, Watch } from './parts';

const Shot: React.FC<{ id: string; w: number; h: number; alt: string; className?: string; first?: boolean }> = ({ id, w, h, alt, className, first }) => (
  <img className={className} src={`/images/close/${id}.webp`} srcSet={`/images/close/${id}-800.webp 800w, /images/close/${id}.webp ${w}w`} sizes="(max-width: 860px) 100vw, 66vw" width={w} height={h} alt={alt} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'auto'} />
);

const Close: React.FC = () => (
  <div className="close-home">
    <section className="open" aria-label="Medha Srigiri">
      <Shot id="eyes" w={1261} h={1040} first alt="Close view of Medha on stage, eyes wide, both hands raised in front of her face" />
      <div className="open-words">
        <h1>Medha Srigiri</h1>
        <p>Kuchipudi dancer, performing in the U.S. and India.</p>
        <Link className="more" href="/contact">Book Medha</Link>
        <a className="more" href="#watch">Watch her dance</a>
      </div>
    </section>
    <section className="pair" aria-label="Close views">
      <Shot id="hands" w={800} h={600} alt="Medha’s hands folded at her waist, fingertips dyed red" />
      <Shot id="look" w={1300} h={1300} alt="Medha glancing aside in a sea-green sari, one arm curved overhead" />
    </section>
    <Dates />
    <Form img="/images/close/feet.webp" w={1560} h={1240} />
    <Quote n={0} />
    <Watch />
    <Shot id="reach" w={1480} h={1080} className="wide" alt="Medha smiling upward, one hand high against a deep blue backdrop" />
    <Stages />
    <Her img="/images/close/sit.webp" w={900} h={900} alt="Medha seated in a red and blue costume, looking to one side" />
    <Book />
  </div>
);
export default Close;
