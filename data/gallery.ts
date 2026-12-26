import type { GalleryImage } from '../types';
import previews from './galleryPreviews.json';

// Grouped by shoot, so each group shares its colors. Each inner list is one row on a wide screen,
// and any mix of photos fills the row. w and h are the real pixel sizes.
// After adding a photo, run: python scripts/gallery-images.py
export const SHOOTS: GalleryImage[][][] = [
  // The purple and bronze silk, on stage
  [
    [
      { id: 10, src: '/images/gallery/_GMD5554.jpg', alt: 'Medha with arms crossed before her face, eyes wide', w: 1641, h: 2400 },
      { id: 24, src: '/images/gallery/_GMD5279.jpg', alt: 'Medha crouched and watchful in warm stage light', w: 2400, h: 1600 },
    ],
    [
      { id: 3, src: '/images/gallery/_GMD5568.jpg', alt: 'Medha looking up, both hands extended, against a deep blue backdrop', w: 1600, h: 2400 },
      { id: 7, src: '/images/gallery/_GMD5533.jpg', alt: 'Medha with hands on hips and a fierce expression', w: 1714, h: 2400 },
      { id: 14, src: '/images/gallery/_GMD5395.jpg', alt: 'Medha mid-story, hands out, on a violet-lit stage', w: 1625, h: 2400 },
    ],
    [
      { id: 25, src: '/images/gallery/_GMD5036.jpg', alt: 'Medha’s feet on the rim of a brass plate, ankle bells tied', w: 2400, h: 1600 },
      { id: 17, src: '/images/gallery/_GMD4784.jpg', alt: 'Medha standing with both hands drawn to one shoulder', w: 1729, h: 2400 },
    ],
    [
      { id: 12, src: '/images/gallery/_GMD3298.jpg', alt: 'Medha in a long side lunge in blue stage light', w: 1708, h: 2400 },
      { id: 20, src: '/images/gallery/_GMD2682.jpg', alt: 'Medha with one arm raised and one foot crossed on a blue-lit stage', w: 1600, h: 2400 },
      { id: 23, src: '/images/gallery/_GMD5427.jpg', alt: 'Medha bent forward, one hand raised, in violet light', w: 1635, h: 2400 },
    ],
  ],
  // The green kurta, outdoors
  [
    [
      { id: 19, src: '/images/gallery/medha-yamini-dalal-photography-42.jpg', alt: 'Medha seen from behind, dancing in a stone archway above a fountain', w: 2400, h: 1597 },
      { id: 22, src: '/images/gallery/medha-yamini-dalal-photography-50.jpg', alt: 'Medha balanced on one leg against a gray stone wall', w: 1597, h: 2400 },
    ],
    [
      { id: 2, src: '/images/gallery/medha-yamini-dalal-photography-29.jpg', alt: 'Medha stepping forward with one arm raised on a red brick terrace', w: 1597, h: 2400 },
      { id: 5, src: '/images/gallery/medha-yamini-dalal-photography-24.jpg', alt: 'Medha beside a carved stone wall, one hand in a mudra', w: 1597, h: 2400 },
      { id: 8, src: '/images/gallery/medha-yamini-dalal-photography-36.jpg', alt: 'Medha extending one leg and arm on a brick terrace', w: 1597, h: 2400 },
      { id: 11, src: '/images/gallery/medha-yamini-dalal-photography-38.jpg', alt: 'Medha with arms arched overhead before wide stone steps', w: 1597, h: 2400 },
      { id: 15, src: '/images/gallery/medha-yamini-dalal-photography-35.jpg', alt: 'Medha with arms wide and one leg lifted on a brick terrace', w: 1597, h: 2400 },
    ],
  ],
  // The sea-green sari, on stage
  [
    [
      { id: 4, src: '/images/gallery/4M1A1225.jpg', alt: 'Medha in a sea-green sari with one hand raised above her head', w: 2400, h: 1600 },
      { id: 9, src: '/images/gallery/4M1A1082.jpg', alt: 'Medha standing with hands on hips in a sea-green sari', w: 1600, h: 2400 },
    ],
    [
      { id: 13, src: '/images/gallery/4M1A1054.jpg', alt: 'Medha with one arm curved over her head in a sea-green sari', w: 2400, h: 1600 },
      { id: 18, src: '/images/gallery/4M1A1156.jpg', alt: 'Medha facing the audience with hands at her chest', w: 2400, h: 1600 },
      { id: 21, src: '/images/gallery/4M1A1004.jpg', alt: 'Medha glancing aside, hands folded at her waist', w: 2400, h: 1600 },
    ],
  ],
  // The red and blue costume, and the portrait
  [
    [
      { id: 6, src: '/images/gallery/DSC06621.jpg', alt: 'Medha balanced on one leg beside tall brass lamps', w: 2400, h: 1833 },
      { id: 1, src: '/images/gallery/Picsart_24-04-21_11-28-33-465.jpg', alt: 'Black and white portrait of Medha with both arms raised, hands in mudras', w: 1600, h: 2400 },
    ],
    [
      { id: 16, src: '/images/gallery/DSC06669.jpg', alt: 'Medha seated in a pool of light in a red and blue costume', w: 2400, h: 1406 },
    ],
  ],
];
export const PHOTOS = SHOOTS.flat(2);

export const mediumSrc = (src: string) => src.replace('/images/gallery/', '/images/gallery/medium/');

const stem = (src: string) => src.split('/').pop()!.replace(/\.jpg$/, '');
export const avif = (src: string, size: '480' | '800' | '1200' | 'full') => `/images/gallery/avif/${stem(src)}-${size}.avif`;
export const avifSet = (src: string) => (['480', '800', '1200'] as const).map(w => `${avif(src, w)} ${w}w`).join(', ');
export const preview = (src: string) => `url("${(previews as Record<string, string>)[stem(src)]}")`;
