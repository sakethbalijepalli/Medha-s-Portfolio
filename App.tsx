import React, { Suspense, lazy, useEffect } from 'react';
import './site.css';
import './designs/themes.css';
import { DESIGNS, Router, inDesign, navigate, useDesign, usePath, Link } from './lib/router';
import type { DesignId } from './lib/router';
import { useCostume } from './designs/costume';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './pages/About';
import Highlights from './pages/Highlights';
import Upcoming from './pages/Upcoming';
import Press from './pages/Press';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// Opening one design never downloads the other two
const Chooser = lazy(() => import('./designs/Chooser'));
const HOMES: Record<DesignId, React.LazyExoticComponent<React.FC>> = {
  steps: lazy(() => import('./designs/Steps')),
  costumes: lazy(() => import('./designs/Costumes')),
  close: lazy(() => import('./designs/Close')),
};
const Home: React.FC = () => { const Page = HOMES[useDesign()!]; return <Page />; };

const Switch: React.FC = () => {
  const path = usePath();
  const design = useDesign();
  return (
    <nav className="switch" aria-label="Designs">
      <a href="/" onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); navigate('/'); }}>All designs</a>
      {DESIGNS.map(d => (
        <a key={d.id} href={inDesign(d.id, path)} aria-current={d.id === design ? 'true' : undefined}
          onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); navigate(inDesign(d.id, path)); }}>{d.name}</a>
      ))}
    </nav>
  );
};

const NotFound: React.FC = () => (
  <section className="page-head">
    <h1>This page isn’t here</h1>
    <p className="lede">The link may be old. Everything on the site is one step from the home page.</p>
    <Link className="btn btn-red" href="/">Go to the home page</Link>
  </section>
);

const ROUTES: Record<string, { title: string; description: string; Page: React.FC }> = {
  '/': { title: 'Medha Srigiri, Kuchipudi dancer', description: 'Medha Srigiri is a Kuchipudi dancer of the Vempati style, performing in the U.S. and India. Watch her dance, find a show or book a performance.', Page: Home },
  '/shows': { title: 'Shows | Medha Srigiri', description: 'Upcoming dates, venues and tickets for Medha Srigiri, and her past performances.', Page: Upcoming },
  '/performances': { title: 'Performances | Medha Srigiri', description: 'Video and photographs from Medha Srigiri’s Kuchipudi performances in the U.S. and India.', Page: Highlights },
  '/gallery': { title: 'Gallery | Medha Srigiri', description: 'Photographs of Kuchipudi dancer Medha Srigiri on stage.', Page: Gallery },
  '/press': { title: 'Press | Medha Srigiri', description: 'Reviews and interviews featuring Kuchipudi dancer Medha Srigiri.', Page: Press },
  '/about': { title: 'About | Medha Srigiri', description: 'Medha Srigiri’s training, teachers, roles and education.', Page: About },
  '/contact': { title: 'Contact | Medha Srigiri', description: 'Book Medha Srigiri for a performance, workshop, lecture demonstration or collaboration.', Page: Contact },
};

const Site: React.FC = () => {
  const path = usePath();
  const design = useDesign();
  const [costume] = useCostume();
  const route = ROUTES[path];

  useEffect(() => {
    document.title = route?.title ?? 'Page not found | Medha Srigiri';
    if (!route) return;
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://medhasrigiri.com${path === '/' ? '/' : path}`);
  }, [path, route]);

  const Page = route?.Page ?? NotFound;
  return (
    <>
    <a className="skip" href="#main">Skip to content</a>
    <Switch />
    <div className="site" data-design={design} data-costume={design === 'costumes' ? costume : undefined}>
      <Header />
      <main id="main" tabIndex={-1}><Suspense fallback={<div className="waiting" />}><Page key={`${design}${path}`} /></Suspense></main>
      <Footer />
    </div>
    </>
  );
};

const Pick: React.FC = () => {
  const design = useDesign();
  const path = usePath();
  return design || path !== '/' ? <Site /> : <Suspense fallback={null}><Chooser /></Suspense>;
};
const App: React.FC = () => <Router><Pick /></Router>;
export default App;
