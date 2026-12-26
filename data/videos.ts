export interface PerformanceVideo { id: string; title: string; poster: string }

export const YOUTUBE_CHANNEL = 'https://www.youtube.com/@m3dh5_dance';

// The first video is featured on Home. Every video appears on Performances.
// To add one: { id: '<the part after youtu.be/>', title, poster }.
export const VIDEOS: PerformanceVideo[] = [
  { id: '_HIS-RVewuE', title: 'A Navaratri Offering: Lakshmi Praveśam Shlokam', poster: '/images/tour/video-still.jpg' },
];
