import React, { useEffect, useRef, useState } from 'react';
import { XIcon } from '../components/icons/Icons';
import type { GalleryImage } from '../types';
import { PHOTOS, SHOOTS, avif, avifSet, mediumSrc, preview } from '../data/gallery';

const ratio = (p: GalleryImage) => p.w / p.h;
const isWide = (p: GalleryImage) => p.w > p.h;

const Gallery: React.FC = () => {
  const [idx, setIdx] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = idx === null ? null : PHOTOS[idx];
  const step = (d: number) => setIdx(i => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length));

  // The native dialog traps focus, closes on Esc and returns focus to the photo.
  useEffect(() => {
    if (photo && !dialog.current?.open) dialog.current?.showModal();
  }, [photo]);

  // Fetch the neighbors early so Next and Previous feel instant.
  useEffect(() => {
    if (idx === null) return;
    for (const d of [1, -1]) new Image().src = avif(PHOTOS[(idx + d + PHOTOS.length) % PHOTOS.length].src, 'full');
  }, [idx]);

  return (
    <div className="gallery-page">
      <section className="page-head"><h1>Gallery</h1></section>
      <section className="photos" aria-label="Photographs">
        {SHOOTS.map((rows, g) => {
          // Phones show upright photos in pairs, so an odd one gets the full width.
          const upright = rows.flat().filter(p => !isWide(p));
          const alone = upright.length % 2 ? upright.at(-1) : undefined;
          return (
            <div className="shoot" key={g}>
              {rows.map((row, r) => {
                const total = row.reduce((sum, p) => sum + ratio(p), 0);
                return (
                  <div className="photo-row" key={r}>
                    {row.map(p => {
                      const i = PHOTOS.indexOf(p);
                      const full = isWide(p) || p === alone;
                      return (
                        <button key={p.id} className={full ? 'is-full' : undefined} onClick={() => setIdx(i)} style={{ '--r': ratio(p), backgroundImage: preview(p.src) } as React.CSSProperties}>
                          <picture>
                            <source type="image/avif" srcSet={avifSet(p.src)} sizes={`(max-width: 860px) ${full ? 94 : 47}vw, ${Math.ceil(90 * ratio(p) / total)}vw`} />
                            <img src={mediumSrc(p.src)} alt={p.alt} width={p.w} height={p.h} loading={i < 2 ? 'eager' : 'lazy'} fetchPriority={i < 2 ? 'high' : 'auto'} decoding="async" />
                          </picture>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          );
        })}
      </section>
      <dialog
        ref={dialog} className="viewer" aria-label="Photo viewer"
        onClose={() => setIdx(null)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}
      >
        {photo && (
          <>
            <picture key={photo.id}>
              <source type="image/avif" srcSet={avif(photo.src, 'full')} />
              <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} style={{ backgroundImage: preview(photo.src) }} />
            </picture>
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
