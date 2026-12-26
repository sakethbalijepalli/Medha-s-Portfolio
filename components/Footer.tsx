import React from 'react';
import { Link } from '../lib/router';
import SubscribeForm from './SubscribeForm';
import { EMAIL, NAV_ITEMS, SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => (
  <footer className="foot">
    <div className="foot-news">
      <h2>Hear about new shows</h2>
      <SubscribeForm />
    </div>
    <div className="foot-links">
      <nav aria-label="Footer">
        {NAV_ITEMS.map(i => <Link key={i.href} href={i.href}>{i.label}</Link>)}
      </nav>
      <div>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="social">
          {SOCIAL_LINKS.map(s => (
            <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">{s.icon}</a>
          ))}
        </div>
      </div>
    </div>
    <p className="foot-legal">© {new Date().getFullYear()} Medha Srigiri. All rights reserved.</p>
  </footer>
);
export default Footer;
