import React, { useEffect, useRef, useState } from 'react';
import './steps.css';
import { Link } from '../lib/router';
import { ringBells } from '../lib/bellSound';
import { Book, Dates, Form, Her, Quote, Stages, Watch } from './parts';

// Eight poses for the eight beats of a rhythm cycle. `tall` is the height against a standing figure.
const POSES = [
  { id: 'sea-stand', w: 465, h: 1100, tall: 1, alt: 'standing with hands on hips in a sea-green sari' },
  { id: 'violet-lunge', w: 745, h: 606, tall: 0.6, alt: 'in a deep side lunge in purple silk' },
  { id: 'red-lift', w: 440, h: 1100, tall: 1.12, alt: 'on one leg, one arm raised, in red and blue' },
  { id: 'sea-seat', w: 703, h: 757, tall: 0.66, alt: 'seated in a sea-green sari, fingers shaping a flower' },
  { id: 'violet-reach', w: 472, h: 1100, tall: 1.14, alt: 'stepping with one arm high in purple silk' },
  { id: 'red-seat', w: 704, h: 789, tall: 0.64, alt: 'seated cross-legged in red and blue' },
  { id: 'pink-step', w: 488, h: 730, tall: 0.98, alt: 'mid-step in a pink sari' },
  { id: 'violet-turn', w: 491, h: 1100, tall: 1, alt: 'with both hands drawn to one shoulder in purple silk' },
];
const BEAT = 460;

const Steps: React.FC = () => {
  const [on, setOn] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number>();

  const stop = () => { window.clearInterval(timer.current); setPlaying(false); setOn(null); };
  useEffect(() => () => window.clearInterval(timer.current), []);

  const hit = (i: number) => { setOn(i); ringBells(1); };
  const play = () => {
    if (playing) return stop();
    let beat = 0;
    setPlaying(true);
    hit(0);
    // Two rounds of eight, then it rests
    timer.current = window.setInterval(() => { beat += 1; if (beat >= 16) stop(); else hit(beat % 8); }, BEAT);
  };

  return (
    <div className="steps-home">
      <section className={`eight ${playing ? 'is-playing' : ''}`} aria-label="Medha Srigiri">
        <ul>
          {POSES.map((p, i) => (
            <li key={p.id} className={on === i ? 'is-on' : ''}>
              <button onClick={() => { if (playing) stop(); hit(i); }} aria-label={`Beat ${i + 1}: Medha ${p.alt}`}>
                <img src={`/images/steps/${p.id}.webp`} width={p.w} height={p.h} alt="" fetchPriority={i < 4 ? 'high' : 'auto'} style={{ '--tall': p.tall, '--r': p.w / p.h } as React.CSSProperties} />
              </button>
            </li>
          ))}
        </ul>
        <div className="eight-bar">
          <h1>Medha Srigiri</h1>
          <p>Kuchipudi dancer, performing in the U.S. and India.</p>
          <div className="btns">
            <button className="btn eight-play" onClick={play}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4.5v15l12.5-7.5z'} /></svg>
              {playing ? 'Stop' : 'Play the eight beats'}
            </button>
            <Link className="btn btn-line" href="/contact">Book Medha</Link>
          </div>
        </div>
      </section>
      <Dates />
      <Form img="/images/close/feet.webp" w={1560} h={1240} />
      <Watch />
      <Stages />
      <Quote n={1} />
      <Her img="/images/gallery/medium/_GMD5533.jpg" w={960} h={1344} alt="Medha with hands on hips and a fierce expression" />
      <Book>
        <div className="book-line" aria-hidden="true">
          {[1, 3, 6].map(i => <img key={i} src={`/images/steps/${POSES[i].id}.webp`} width={POSES[i].w} height={POSES[i].h} alt="" loading="lazy" />)}
        </div>
      </Book>
    </div>
  );
};
export default Steps;
