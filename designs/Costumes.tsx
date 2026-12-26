import React from 'react';
import './costumes.css';
import { Link } from '../lib/router';
import { PHOTOS, avif, avifSet, mediumSrc, preview } from '../data/gallery';
import { Book, Dates, Form, Her, Quote, Stages, Watch } from './parts';
import { COSTUMES, useCostume } from './costume';

const photo = (id: number) => PHOTOS.find(p => p.id === id)!;

const Costumes: React.FC = () => {
  const [costume, wear] = useCostume();
  const c = COSTUMES.find(x => x.id === costume)!;
  return (
    <div className="costumes-home">
      <section className="wall" aria-label="Medha Srigiri">
        <div className="wall-words">
          <h1>Medha Srigiri</h1>
          <p>Kuchipudi dancer, performing in the U.S. and India.</p>
          <div className="btns">
            <Link className="btn btn-red" href="/contact">Book Medha</Link>
            <a className="btn btn-line" href="#watch">Watch her dance</a>
          </div>
        </div>
        <fieldset className="wear">
          <legend>Choose a costume</legend>
          {COSTUMES.map(x => (
            <label key={x.id}>
              <input type="radio" name="costume" checked={x.id === costume} onChange={() => wear(x.id)} />
              <img src={avif(photo(x.face[0] as number).src, '480')} alt="" width={96} height={96} style={{ objectPosition: x.face[1] as string }} />
              <span>{x.name}</span>
            </label>
          ))}
        </fieldset>
        <div className="wall-photos" key={c.id}>
          {c.rows.map((row, r) => (
            <div className="wall-row" key={r}>
              {row.map(id => {
                const p = photo(id);
                return (
                  <Link key={id} href="/gallery" style={{ '--r': p.w / p.h, backgroundImage: preview(p.src) } as React.CSSProperties}>
                    <picture>
                      <source type="image/avif" srcSet={avifSet(p.src)} sizes={`(max-width: 860px) ${p.w > p.h ? 100 : 50}vw, ${Math.ceil((62 * (p.w / p.h)) / row.reduce((s, q) => s + photo(q).w / photo(q).h, 0))}vw`} />
                      <img src={mediumSrc(p.src)} alt={p.alt} width={p.w} height={p.h} fetchPriority={r ? 'auto' : 'high'} />
                    </picture>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </section>
      <Watch />
      <Dates />
      <Quote n={0} />
      <Form img="/images/gallery/_GMD5036.jpg" w={2400} h={1600} />
      <Stages />
      <Her img={mediumSrc(photo(c.her).src)} w={photo(c.her).w} h={photo(c.her).h} alt={photo(c.her).alt} />
      <Book />
    </div>
  );
};
export default Costumes;
