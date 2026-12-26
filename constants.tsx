import React from 'react';
import { YouTubeIcon, InstagramIcon, LinkedInIcon } from './components/icons/Icons';

export const NAV_ITEMS = [
  { href: '/shows', label: 'Upcoming shows' },
  { href: '/performances', label: 'Performances' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/press', label: 'Press' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const EMAIL = 'm3dh5.dance@gmail.com';

export const SOCIAL_LINKS = [
  { href: 'https://www.youtube.com/@m3dh5_dance', label: 'YouTube', icon: <YouTubeIcon /> },
  { href: 'https://www.instagram.com/m3dh5/', label: 'Instagram', icon: <InstagramIcon /> },
  { href: 'https://www.linkedin.com/in/medha-srigiri/', label: 'LinkedIn', icon: <LinkedInIcon /> },
];
