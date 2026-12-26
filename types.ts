export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface PerformanceHighlight {
  title: string;
  date: string;
  location: string;
  description?: string;
  imageUrl?: string;
}
