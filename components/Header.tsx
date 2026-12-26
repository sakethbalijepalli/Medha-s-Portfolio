import React, { useEffect, useRef, useState } from 'react';
import { Link, usePath } from '../lib/router';
import { MenuIcon, XIcon } from './icons/Icons';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  const path = usePath();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`top ${scrolled || open || path !== '/' ? 'top-solid' : ''}`}>
      <Link className="top-name" href="/">Medha Srigiri</Link>
      <button
        ref={toggle}
        className="top-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(o => !o)}
      >
        {open ? <XIcon /> : <MenuIcon />}<span>{open ? 'Close' : 'Menu'}</span>
      </button>
      <nav id="site-nav" className={open ? 'is-open' : ''} aria-label="Main">
        {NAV_ITEMS.map(i => <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>)}
      </nav>
    </header>
  );
};
export default Header;
