import React from 'react';
import './chooser.css';
import { Link } from '../lib/router';

const NEW = [
  ['steps', 'Eight Steps', 'Eight poses on eight colors. Press play and she dances through them in time, with ankle bells.'],
  ['costumes', 'Costumes', 'A wall of whole stage photos. Choose a costume and the whole site changes to its colors.'],
  ['close', 'Up Close', 'Quiet and white. Large close views of her eyes, hands and feet, with small type.'],
];
const BEFORE = [['day', 'Daylight', 'On medhasrigiri.com now'], ['stage', 'Stage light', 'Saved'], ['silk', 'Silk and brass', 'Saved, with the 3D fan and bells']];

const Chooser: React.FC = () => (
  <main className="choose" id="main" tabIndex={-1}>
    <h1>Three new designs for Medha’s site</h1>
    <p>Open one and look around. Every page works in all three, and the bar at the top moves you between them.</p>
    <ul className="choose-new">
      {NEW.map(([id, name, about]) => (
        <li key={id}>
          <Link href={`/${id}`}>
            <img src={`/images/choose/${id}.webp`} width={960} height={570} alt="" />
            <h2>{name}</h2>
          </Link>
          <p>{about}</p>
        </li>
      ))}
    </ul>
    <h2 className="choose-h">The designs you already have</h2>
    <ul className="choose-old">
      {BEFORE.map(([id, name, note]) => <li key={id}><img src={`/images/choose/${id}.webp`} width={960} height={600} alt={`${name} home page`} loading="lazy" /><h3>{name}</h3><p>{note}</p></li>)}
    </ul>
  </main>
);
export default Chooser;
