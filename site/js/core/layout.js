// The geometry of the map: numbers in, numbers out.
//   w, h      the room for the map            touch    fingers need taller rows
//   nameW     width of every label at 1px type size     tagW   the same for the second line     signW   and for the eight signs
// Eight bands start at eight named signs across the top, run left side by side, turn down and become the trunk of the first column.
import { clamp, range } from './text.js';

export const LANE_COUNT = 8;
const tagType = (type) => Math.max(13, type - 3);
const PORTAL = 26;
const PAD = 6;

// The names over the signs: in one line if they fit, else staggered over two or three. No name may touch another one.
const NAME_GAP = 4;
const NAMES = [{ rows: 1, size: 15 }, { rows: 2, size: 14 }, { rows: 3, size: 14 }];
const placeNames = (xs, signW, w) => NAMES.map(({ rows, size }) => {
  const list = xs.map((x, k) => { const half = (signW[k] * size) / 2; return { x: Math.min(x, w - 3 - half), half, row: k % rows }; });
  return { rows, size, list };
}).find(({ rows, list }) => list.every((a, k) => k + rows >= list.length || list[k + rows].x - list[k + rows].half - a.x - a.half >= NAME_GAP)) ?? null;

const headOf = (w, touch, laneW, signW) => {
  const trunkRight = PAD + LANE_COUNT * laneW;
  const inner = 9;                                              // radius of the innermost bend
  const from = trunkRight + inner + 14;
  const step = (w - from - 12) / LANE_COUNT;
  const r = Math.min(touch ? 17 : 14, step / 2 - 1.5);
  const beside = signW.every((x) => x * 15 + 2 * r + 20 <= step);                        // name to the right of its sign
  const xs = range(LANE_COUNT).map((k) => (beside ? from + step * k + r : from + step * (k + 0.5)));
  const names = beside ? { rows: 0, size: 15, list: xs.map((x) => ({ x: x + r + 6, half: 0, row: 0 })) } : placeNames(xs, signW, w);
  if (!names || r < 9) return null;
  const { rows, size } = names;
  const signY = 4 + rows * 17 + r;
  const runY = signY + r + 7;
  return {
    r, beside, rows, size, signY, runY, inner, step,
    signs: xs.map((x, k) => ({ x, nameX: names.list[k].x, half: names.list[k].half, row: names.list[k].row })),
    height: runY + LANE_COUNT * laneW + inner + 15               // room for the tunnels of the other columns below the last band
  };
};

// How many rows fit, for a given number of columns
const plan = ({ w, h, touch, nameMax, count, signW }, n, laneW, withHead) => {
  const minRow = touch ? 36 : 25;
  const colW = (w - PAD) / n;
  const trunk = LANE_COUNT * laneW;
  const room = colW - trunk - 20;
  const type = clamp(14, Math.floor(Math.min(room / nameMax, 18)), 18);
  if (nameMax * 14 > room) return null;
  const head = withHead ? headOf(w, touch, laneW, signW) : null;
  if (withHead && !head) return null;
  const top = head ? head.height : PORTAL;
  const bottom = h - PORTAL;
  const total = Math.ceil(count / n);                           // rows, if all columns stood on top of each other
  const [high, highNext] = [bottom - top, bottom - PORTAL];
  if (high / total >= minRow) return { n, laneW, colW, room, type, head, pages: 1, perPage: [total], tops: [top], bottom, rowH: high / total };
  const first = Math.floor(high / minRow);
  const other = Math.floor(highNext / minRow);
  if (first < 3 || other < 3) return null;
  const more = Math.ceil((total - first) / other);
  const even = (high + more * highNext) / total;                // the same row height on every page, as nearly as possible
  const one = clamp(Math.max(1, total - more * other), Math.round(high / even), first);
  const each = Math.ceil((total - one) / more);
  return { n, laneW, colW, room, type, head, pages: 1 + more, perPage: [one, ...range(more).map(() => each)], tops: [top, ...range(more).map(() => PORTAL)], bottom, rowH: Math.min(high / one, highNext / each) };
};

export const mapLayout = ({ w, h, touch = false, nameW, tagW, signW }) => {
  const count = nameW.length;
  const nameMax = Math.max(...nameW);
  const input = { w, h, touch, nameMax, count, signW };
  const all = [true, false].flatMap((withHead) => range(8).flatMap((c) => [12, 11, 10, 9, 8, 7].map((laneW) => plan(input, c + 1, laneW, withHead)))).filter(Boolean);
  // Fewest pages first. Then airy rows, big letters, thick lines and room for the second line of text.
  // The named signs across the top say what the lines are: they stay, unless the window is too small for them.
  const fits = (p) => (p.rowH >= p.type + 17 ? tagW.filter((t) => t * tagType(p.type) <= p.room - 4).length / count : 0);
  const cost = (p) => p.pages * 10 - Math.min(p.rowH / 34, 1.4) * 4 - p.type * 0.35 - p.laneW * 0.35 - fits(p) * 1.5 - (p.head ? 60 - (p.head.height / h) * 20 - (p.head.rows > 2 ? 1.5 : 0) : 0);
  const best = all.sort((p, q) => cost(p) - cost(q))[0];
  if (!best) return null;
  const { n, laneW, colW, type, head } = best;
  const twoLines = (rowH) => rowH >= type + 17;
  const starts = best.perPage.reduce((acc, rows) => [...acc, acc.at(-1) + rows * n], [0]);
  const pages = best.perPage.map((rows, p) => {
    const top = best.tops[p];
    const rowH = (best.bottom - top) / rows;
    const cols = range(n).map((c) => {
      const from = starts[p] + c * rows;
      const items = range(rows).map((r) => from + r).filter((i) => i < count);
      return { c, x: PAD + c * colW, top, bottom: best.bottom, items, rows: items.map((i, r) => ({ i, y: top + rowH * (r + 0.5) })) };
    }).filter((col) => col.items.length);
    return { p, top, rowH, two: twoLines(rowH), cols, head: p === 0 ? head : null };
  });
  const typeTag = tagType(type);
  return {
    w, h, touch, n, laneW, colW, type, typeTag, trunk: laneW * LANE_COUNT, room: best.room, pages, dot: clamp(3.2, laneW * 0.42, 5),
    tagFits: tagW.map((t) => t * typeTag <= best.room - 4),
    pageOf: (i) => pages.findIndex((pg) => pg.cols.some((col) => col.items.includes(i)))
  };
};
export const laneX = (L, col, k) => col.x + L.laneW * (k + 0.5);
export const spot = (L, i) => { const pg = L.pages[L.pageOf(i)]; const col = pg.cols.find((c) => c.items.includes(i)); return { page: pg.p, col, y: col.rows.find((r) => r.i === i).y }; };

// The way of one lane on one page, as pieces of an SVG path. `last` = number of the last record where the line stops.
export const lanePath = (L, pg, k, last) => {
  const f = (x) => Math.round(x * 100) / 100;
  return pg.cols.flatMap((col, c) => {
    if (col.items[0] > last) return [];
    const x = laneX(L, col, k);
    const ends = col.items.includes(last);
    const y2 = ends ? col.rows.find((r) => r.i === last).y : col.bottom + 4;
    if (c === 0 && pg.head) {
      const { signs, signY, runY, inner } = pg.head;
      const y = runY + L.laneW * (k + 0.5);
      const r = inner + L.laneW * (LANE_COUNT - 1 - k + 0.5);
      const s = Math.min(9, L.laneW);
      return [`M${f(signs[k].x)} ${f(signY)}V${f(y - s)}Q${f(signs[k].x)} ${f(y)} ${f(signs[k].x - s)} ${f(y)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 0 ${f(x)} ${f(y + r)}V${f(y2)}`];
    }
    return [`M${f(x)} ${f(col.top - PORTAL + 4)}V${f(y2)}`];
  }).join('');
};
