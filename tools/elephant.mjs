// elephant.mjs: draws the elephant and cuts it into as many tiles as there are bites, in eating order: trunk first, tail last.
//   node tools/elephant.mjs           writes site/js/data/tiles.js
//   node tools/elephant.mjs --check   says whether the file is up to date
import { readFileSync, writeFileSync } from 'node:fs';
import { TOTAL } from '../site/js/core/bites.js';

const W = 420, H = 300;
// The body as soft shapes that melt into each other: distance to each shape, joined with a smooth minimum
const ball = (cx, cy, rx, ry) => (x, y) => { const k = Math.hypot((x - cx) / rx, (y - cy) / ry); return (k - 1) * Math.min(rx, ry); };
const bone = (ax, ay, ar, bx, by, br) => (x, y) => {
  const [dx, dy] = [bx - ax, by - ay];
  const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - dx * t, y - ay - dy * t) - (ar + (br - ar) * t);
};
const chain = (points) => points.slice(1).map((p, i) => bone(...points[i], ...p));
const melt = (k) => (a, b) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - (h * h * k) / 4; };
const PARTS = [
  [ball(247, 128, 112, 82), 26], [ball(300, 142, 62, 70), 26], [ball(190, 118, 60, 66), 26],                     // back, belly, shoulder
  [ball(122, 96, 50, 52), 26], [ball(104, 122, 30, 34), 22],                                                     // head, cheek
  ...chain([[92, 112, 30], [68, 146, 21], [54, 182, 16], [46, 214, 12.500], [32, 236, 10], [14, 238, 8.500], [6, 226, 7]]).map((f) => [f, 10]),   // trunk
  ...chain([[176, 170, 30], [170, 226, 21.500], [168, 272, 21.500]]).map((f) => [f, 14]),
  ...chain([[222, 178, 24], [224, 228, 18], [226, 266, 18]]).map((f) => [f, 10]),
  ...chain([[322, 170, 36], [326, 214, 23], [320, 272, 22]]).map((f) => [f, 14]),
  ...chain([[282, 178, 26], [276, 226, 17.500], [272, 266, 18]]).map((f) => [f, 10]),
  ...chain([[352, 98, 8], [376, 122, 4.200], [388, 158, 3.600], [392, 184, 4]]).map((f) => [f, 8]), [ball(393, 196, 7.500, 13), 6]                    // tail
];
const field = (x, y) => Math.max(PARTS.reduce((d, [f, k]) => melt(k)(d, f(x, y)), 1e3), y - 288);        // flat feet

// The outline: marching squares at half-unit steps, thinned out, drawn as a smooth curve
const S = 2, NX = W * S + 24 * S, NY = H * S, OX = -12;
const at = (i, j) => field(OX + i / S, j / S) + 1.234567e-5;          // never exactly zero on a grid point, or the outline would tear there
const outline = () => {
  const v = Array.from({ length: NY + 1 }, (_, j) => Array.from({ length: NX + 1 }, (_, i) => at(i, j)));
  const cut = (a, b) => a / (a - b);
  const next = new Map();
  const key = ([x, y]) => `${x},${y}`;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const [a, b, c, d] = [v[j][i], v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]];
    const [n, e, s, w] = [[i + cut(a, b), j], [i + 1, j + cut(b, c)], [i + cut(d, c), j + 1], [i, j + cut(a, d)]];
    const code = (a < 0) * 8 + (b < 0) * 4 + (c < 0) * 2 + (d < 0);
    const lines = { 1: [[w, s]], 2: [[s, e]], 3: [[w, e]], 4: [[e, n]], 5: [[w, n], [e, s]], 6: [[s, n]], 7: [[w, n]], 8: [[n, w]], 9: [[n, s]], 10: [[n, e], [s, w]], 11: [[n, e]], 12: [[e, w]], 13: [[e, s]], 14: [[s, w]] }[code] ?? [];
    lines.forEach(([p, q]) => next.set(key(p), q));
  }
  const loops = [];
  while (next.size) {
    const [first] = next.keys(); let k = first; const loop = [];
    while (next.has(k)) { const q = next.get(k); next.delete(k); loop.push([OX + q[0] / S, q[1] / S]); k = key(q); }
    loops.push(loop);
  }
  return loops.sort((p, q) => q.length - p.length);
};
const f1 = (x) => String(Math.round(x * 10) / 10);
const smooth = (points, every) => {
  const p = points.filter((_, i) => i % every === 0);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(p.at(-1), p[0]);
  return `M${start.map(f1).join(' ')}${p.map((q, i) => `Q${q.map(f1).join(' ')} ${mid(q, p[(i + 1) % p.length]).map(f1).join(' ')}`).join('')}Z`;
};

// Every point inside on a grid; the points of the tiles wander to the middle of their own share until all are about equal
const G = 1.500;
const cells = [];
for (let y = G / 2; y < H; y += G) for (let x = OX + G / 2; x < W; x += G) if (field(x, y) < -0.4) cells.push([x, y]);
let seed = 19401221;                                                    // a fixed start, so the same elephant comes out every time
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const nearest = (pts) => {
  const B = 24, bins = new Map(), id = (x, y) => `${Math.floor(x / B)},${Math.floor(y / B)}`;
  pts.forEach(([x, y], n) => { const k = id(x, y); bins.set(k, [...(bins.get(k) ?? []), n]); });
  return ([x, y]) => {
    for (let r = 1; ; r++) {
      let best = -1, d = Infinity;
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) for (const n of bins.get(id(x + i * B, y + j * B)) ?? []) { const e = (pts[n][0] - x) ** 2 + (pts[n][1] - y) ** 2; if (e < d) [best, d] = [n, e]; }
      if (best >= 0 && (Math.sqrt(d) <= (r - 0.5) * B || r > 6)) return best;
    }
  };
};
let pts = Array.from({ length: TOTAL }, () => cells[Math.floor(random() * cells.length)].map((v) => v + random() * 0.01));
for (let round = 0; round < 46; round++) {
  const find = nearest(pts), sum = pts.map(() => [0, 0, 0]);
  cells.forEach((c) => { const s = sum[find(c)]; s[0] += c[0]; s[1] += c[1]; s[2] += 1; });
  pts = pts.map((p, n) => (sum[n][2] ? [sum[n][0] / sum[n][2], sum[n][1] / sum[n][2]] : cells[Math.floor(random() * cells.length)]));
}
// The way through the body from the tip of the trunk
const walk = () => {
  const k = ([x, y]) => `${Math.round((x - OX) / G - 0.5)},${Math.round(y / G - 0.5)}`;
  const inside = new Map(cells.map((c) => [k(c), c]));
  const tip = cells.reduce((b, c) => (Math.hypot(c[0] - 5, c[1] - 222) < Math.hypot(b[0] - 5, b[1] - 222) ? c : b));
  const far = new Map([[k(tip), 0]]);
  let edge = [tip];
  while (edge.length) {
    const more = [];
    for (const c of edge) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const q = k([c[0] + dx * G, c[1] + dy * G]), d = far.get(k(c)) + Math.hypot(dx, dy);
      if (inside.has(q) && d < (far.get(q) ?? Infinity) - 1e-9) { far.set(q, d); more.push(inside.get(q)); }
    }
    edge = more;
  }
  return (p) => { const c = cells.reduce((b, x) => (Math.hypot(x[0] - p[0], x[1] - p[1]) < Math.hypot(b[0] - p[0], b[1] - p[1]) ? x : b)); return far.get(k(c)) ?? 1e6; };
};
const far = walk();
const order = pts.map((p) => [far(p), p]).sort((a, b) => a[0] - b[0]).map(([, p]) => p);
// Each tile: the piece of the plane that is nearest to its point, cut down from a square
const tile = (p, n) => order.reduce((poly, q, m) => {
  if (m === n || Math.hypot(p[0] - q[0], p[1] - q[1]) > 60) return poly;
  const [mx, my, dx, dy] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, q[0] - p[0], q[1] - p[1]];
  const side = ([x, y]) => (x - mx) * dx + (y - my) * dy;
  return poly.flatMap((a, i) => {
    const b = poly[(i + 1) % poly.length], [sa, sb] = [side(a), side(b)];
    const cross = sa * sb < 0 ? [[a[0] + (b[0] - a[0]) * (sa / (sa - sb)), a[1] + (b[1] - a[1]) * (sa / (sa - sb))]] : [];
    return [...(sa <= 0 ? [a] : []), ...cross];
  });
}, [[p[0] - 17, p[1] - 17], [p[0] + 17, p[1] - 17], [p[0] + 17, p[1] + 17], [p[0] - 17, p[1] + 17]]);
const tiles = order.map(tile).map((poly) => `M${poly.map((c) => c.map(f1).join(' ')).join('L')}Z`);
const loops = outline().filter((l) => l.length > 60);

const text = `// Written by tools/elephant.mjs. Do not edit by hand.
export const BOX = ${JSON.stringify([-8, 8, W - 8, H - 18])};
export const OUTLINE = ${JSON.stringify(loops.map((l) => smooth(l, 9)).join(''))};
export const TILES = [
${tiles.map((x) => `  ${JSON.stringify(x)}`).join(',\n')}
];
`;
const out = new URL('../site/js/data/tiles.js', import.meta.url);
if (process.argv.includes('--check')) {
  const same = readFileSync(out, 'utf8') === text;
  console.log(same ? 'tiles.js is up to date' : 'tiles.js differs: run node tools/elephant.mjs');
  process.exitCode = same ? 0 : 1;
} else { writeFileSync(out, text); console.log(`${tiles.length} tiles, ${loops.length} outline loop(s), ${text.length} characters`); }
