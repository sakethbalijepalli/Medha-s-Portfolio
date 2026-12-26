import type { PerformanceHighlight } from '../types';

export const PERFORMANCES: (PerformanceHighlight & { imageUrl: string; alt: string })[] = [
  { title: 'Kuchipudi Chamber Concert Series', date: 'June 2026', location: 'Dallas, TX', imageUrl: '/images/highlights/kuchipudi-chamber-jun-2026.jpg', alt: 'Medha seated on stage in a sea-green sari, fingers shaping a flower' },
  { title: 'MANH', date: 'March 2026', location: 'Hyderabad, India', imageUrl: '/images/highlights/manh-mar-2026.jpg', alt: 'Medha in a deep side lunge, one leg extended, on a blue-lit stage' },
  { title: 'Medai', date: 'September 2025', location: 'Bangalore, India', imageUrl: '/images/highlights/medai-sep-2025.jpg', alt: 'Medha mid-step in a pink sari under a blue spotlight' },
  { title: 'New York Kuchipudi Dance Festival', date: 'August 2025', location: 'New York, NY', imageUrl: '/images/highlights/ny-kuchipudi-aug-2025.jpg', alt: 'Medha smiling with hands behind her back in green stage light' },
  { title: '16th American Natya Festival', date: 'June 2025', location: 'St. Louis, MO', imageUrl: '/images/highlights/natya-festival-jun-2025.jpg', alt: 'Medha balanced on one leg beside tall brass lamps' },
];
