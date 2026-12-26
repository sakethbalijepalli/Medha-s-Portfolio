import React, { useEffect, useRef, useState } from 'react';
import { XIcon } from '../components/icons/Icons';
import { PHOTOS, mediumSrc } from '../data/gallery';

const Gallery: React.FC = () => {
  const [idx, setIdx] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = idx === null ? null : PHOTOS[idx];
  const step = (d: number) => setIdx(i => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length));

  // The native dialog traps focus, closes on Esc and returns focus to the photo.
  useEffect(() => {
    if (photo && !dialog.current?.open) dialog.current?.showModal();
  }, [photo]);

  return (
    <div className="gallery-page">
      <section className="page-head"><h1>Gallery</h1><p className="lede">Outdoor photographs by Yamini Dalal.</p></section>
      <section className="photos" aria-label="Photographs">
        {PHOTOS.map((p, i) => (
          <button key={p.id} onClick={() => setIdx(i)} style={{ '--r': p.w / p.h } as React.CSSProperties}>
            <img src={mediumSrc(p.src)} alt={p.alt} width={p.w} height={p.h} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
          </button>
        ))}
      </section>
      <dialog
        ref={dialog} className="viewer" aria-label="Photo viewer"
        onClose={() => setIdx(null)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}
      >
        {photo && (
          <>
            <img key={photo.id} src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} style={{ backgroundImage: `url("${mediumSrc(photo.src)}")` }} />
            <div className="viewer-bar">
              <button onClick={() => step(-1)}>Previous</button>
              <span aria-live="polite">{idx! + 1} of {PHOTOS.length}</span>
              <button onClick={() => step(1)}>Next</button>
              <button className="viewer-close" onClick={() => dialog.current?.close()}><XIcon />Close</button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
};
export default Gallery;
