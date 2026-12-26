import React, { createContext, useContext, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export const DESIGNS = [
  { id: 'steps', name: 'Eight Steps' },
  { id: 'costumes', name: 'Costumes' },
  { id: 'close', name: 'Up Close' },
] as const;
export type DesignId = (typeof DESIGNS)[number]['id'];

const PathContext = createContext('/');
// '/steps/shows' is the page '/shows' in the design 'steps'
const split = (full: string): [DesignId | null, string] => {
  const [, first, ...rest] = full.split('/');
  const d = DESIGNS.find(x => x.id === first);
  return d ? [d.id, `/${rest.join('/')}`] : [null, full];
};
export const useDesign = () => split(useContext(PathContext))[0];
export const usePath = () => split(useContext(PathContext))[1];
export const inDesign = (d: DesignId | null, href: string) => (d && href.startsWith('/') ? `/${d}${href === '/' ? '' : href}` : href);

const clean = (p: string) => p.replace(/\/+$/, '') || '/';
const NAVIGATE = 'site:navigate';

export function navigate(to: string) {
  if (to !== window.location.pathname) window.history.pushState(null, '', to);
  window.dispatchEvent(new Event(NAVIGATE));
}

export const Router: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState(() => clean(window.location.pathname));

  useEffect(() => {
    // Back and Forward: the browser restores the scroll position itself.
    const onPop = () => setPath(clean(window.location.pathname));
    const onNavigate = () => {
      const update = () => {
        flushSync(() => setPath(clean(window.location.pathname)));
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.getElementById('main')?.focus({ preventScroll: true });
      };
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!calm && 'startViewTransition' in document) document.startViewTransition(update);
      else update();
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener(NAVIGATE, onNavigate);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener(NAVIGATE, onNavigate);
    };
  }, []);

  return <PathContext.Provider value={path}>{children}</PathContext.Provider>;
};

// A real link: it can be shared, opened in a new tab and crawled.
export const Link: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> = ({ href: page, onClick, ...rest }) => {
  const path = usePath();
  const href = inDesign(useDesign(), page);
  return (
    <a
      href={href}
      aria-current={path === page ? 'page' : undefined}
      onClick={e => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    />
  );
};
