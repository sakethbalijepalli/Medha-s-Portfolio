import { useSyncExternalStore } from 'react';

// Rows of gallery photo ids, whole and uncropped. `face` is the photo and the point used for the small picture.
export const COSTUMES = [
  { id: 'violet', name: 'Purple and bronze', face: [7, '50% 14%'], rows: [[10, 24], [3, 7, 14]], her: 10 },
  { id: 'sea', name: 'Sea green', face: [21, '52% 10%'], rows: [[9, 13], [4, 21]], her: 9 },
  { id: 'red', name: 'Red and blue', face: [16, '49% 35%'], rows: [[16], [6]], her: 6 },
] as const;
export type CostumeId = (typeof COSTUMES)[number]['id'];

const KEY = 'medha-costume';
const read = (): CostumeId => {
  try { const v = localStorage.getItem(KEY); return COSTUMES.find(c => c.id === v)?.id ?? 'violet'; } catch { return 'violet'; }
};
let current = read();
const listeners = new Set<() => void>();
const wear = (id: CostumeId) => {
  current = id;
  try { localStorage.setItem(KEY, id); } catch { /* private window: the choice lasts until the page closes */ }
  listeners.forEach(l => l());
};
export const useCostume = () =>
  [useSyncExternalStore(l => { listeners.add(l); return () => listeners.delete(l); }, () => current), wear] as const;
