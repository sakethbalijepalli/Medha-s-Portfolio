import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import type { Stage } from '../three/stage';

export interface SceneHandle { turn: (amount: number) => void; ring: () => void; live: boolean; }
interface Props {
  kind: 'silk' | 'brass';
  className?: string;
  children: React.ReactNode; // the still picture, shown first and kept if 3D is off
  onBellTap?: () => void;
  onLive?: (on: boolean) => void;
  handle?: React.Ref<SceneHandle>;
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const saving = () => (navigator as { connection?: { saveData?: boolean } }).connection?.saveData === true;

// The still paints straight away. The 3D code is fetched only when the scene comes near the screen,
// after the page itself has loaded, and it stops drawing whenever it is out of view.
const Scene: React.FC<Props> = ({ kind, className = '', children, onBellTap, onLive, handle }) => {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const [live, setLive] = useState(false);
  const drag = useRef<{ x: number; moved: number } | null>(null);

  useImperativeHandle(handle, () => ({ turn: a => stage.current?.turn(a), ring: () => stage.current?.ring(), live }), [live]);
  useEffect(() => onLive?.(live), [live, onLive]);

  useEffect(() => {
    if (calm() || saving()) return;
    const el = box.current!, cv = canvas.current!;
    let gone = false, started = false;
    const start = async () => {
      if (started) return;
      started = true;
      try {
        const { createStage } = await import('../three/stage');
        if (gone) return;
        stage.current = createStage(cv, { kind, onReady: () => !gone && setLive(true), onLost: () => setLive(false) });
        onScroll();
      } catch { /* No WebGL, or the file did not load: the still stays. */ }
    };
    const whenLoaded = () => (document.readyState === 'complete' ? start() : window.addEventListener('load', start, { once: true }));
    const near = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) whenLoaded();
      stage.current?.setVisible(e.isIntersecting);
    }, { rootMargin: '240px 0px' });
    const size = new ResizeObserver(() => stage.current?.resize());
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      stage.current?.setScroll(Math.max(0, Math.min(1, -r.top / r.height)));
    };
    near.observe(el); size.observe(el);
    if (kind === 'silk') window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      gone = true;
      near.disconnect(); size.disconnect();
      window.removeEventListener('load', start);
      window.removeEventListener('scroll', onScroll);
      stage.current?.dispose();
      stage.current = null;
    };
  }, [kind]);

  // Sideways drags turn the plate. Up and down still scrolls the page (touch-action: pan-y).
  const pointer = kind === 'brass' && live ? {
    onPointerDown: (e: React.PointerEvent) => { drag.current = { x: e.clientX, moved: 0 }; e.currentTarget.setPointerCapture(e.pointerId); },
    onPointerMove: (e: React.PointerEvent) => {
      if (!drag.current) return;
      const dx = e.clientX - drag.current.x;
      drag.current = { x: e.clientX, moved: drag.current.moved + Math.abs(dx) };
      stage.current?.turn(dx * 0.022);
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (drag.current && drag.current.moved < 6 && stage.current?.bellAt(e.clientX, e.clientY)) onBellTap?.();
      drag.current = null;
    },
    onPointerCancel: () => { drag.current = null; },
  } : {};

  return (
    <div ref={box} className={`scene scene-${kind} ${live ? 'is-live' : ''} ${className}`} {...pointer}>
      {children}
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
};
export default Scene;
