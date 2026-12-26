import React from 'react';

// A muggu: the line drawing made around a grid of dots on doorsteps in Andhra.
// The line crosses itself between two dots and turns back at the edge of the shape.
// Points are in half-cell units, so dots sit on odd coordinates.
export type Shape = (col: number, row: number) => boolean;

const build = (size: number, inside: Shape) => {
  const has = (c: number, r: number) => c >= 0 && r >= 0 && c < size && r < size && inside(c, r);
  // An edge midpoint has one even coordinate: the grid line it sits on.
  const isWall = (x: number, y: number) =>
    x % 2 === 0
      ? has(x / 2 - 1, (y - 1) / 2) !== has(x / 2, (y - 1) / 2)
      : has((x - 1) / 2, y / 2 - 1) !== has((x - 1) / 2, y / 2);

  const dots: [number, number][] = [];
  const loops: string[] = [];
  const seen = new Set<string>();
  const K = 0.62;

  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
    if (!has(c, r)) continue;
    dots.push([2 * c + 1, 2 * r + 1]);
    // The four sides of this cell, each walked in one diagonal direction.
    for (const [sx, sy, sdx, sdy] of [[2 * c, 2 * r + 1, 1, 1], [2 * c, 2 * r + 1, 1, -1], [2 * c + 2, 2 * r + 1, -1, 1], [2 * c + 2, 2 * r + 1, -1, -1]]) {
      let [x, y, dx, dy] = [sx, sy, sdx, sdy];
      const segment = () => [`${x},${y}`, `${x + dx},${y + dy}`].sort().join('|');
      if (seen.has(segment())) continue;
      const tangent = (): [number, number] =>
        !isWall(x, y) ? [dx * Math.SQRT1_2, dy * Math.SQRT1_2] : x % 2 === 0 ? [0, dy] : [dx, 0];
      let d = `M${x} ${y}`;
      while (!seen.has(segment())) {
        seen.add(segment());
        const [ax, ay] = tangent();
        const from = [x, y];
        x += dx; y += dy;
        const [bx, by] = tangent();
        const n = (v: number) => +v.toFixed(2);
        d += `C${n(from[0] + ax * K)} ${n(from[1] + ay * K)} ${n(x - bx * K)} ${n(y - by * K)} ${x} ${y}`;
        if (isWall(x, y)) { if (x % 2 === 0) dx = -dx; else dy = -dy; }
      }
      loops.push(d);
    }
  }
  return { dots, loops };
};

export const diamond = (size: number): Shape => {
  const m = (size - 1) / 2;
  return (c, r) => Math.abs(c - m) + Math.abs(r - m) <= m;
};
// A round pattern with an open middle for the brass plate.
export const ring = (size: number, hole: number): Shape => {
  const m = (size - 1) / 2;
  return (c, r) => { const d = Math.hypot(c - m, r - m); return d <= m + 0.25 && d >= hole; };
};

const Muggu: React.FC<{ size: number; shape: Shape; className?: string }> = ({ size, shape, className = '' }) => {
  const { dots, loops } = React.useMemo(() => build(size, shape), [size, shape]);
  return (
    <svg className={`muggu ${className}`} viewBox={`-.5 -.5 ${2 * size + 1} ${2 * size + 1}`} aria-hidden="true">
      {loops.map(d => <path key={d.slice(0, 40)} d={d} pathLength={1} />)}
      {dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={0.13} />)}
    </svg>
  );
};
export default Muggu;
