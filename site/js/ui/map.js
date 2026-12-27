// Draws one page of the map as a piece of SVG text. Everything it needs comes in; it touches nothing.
import { ALBUMS, onMap, yearOf } from '../data/albums.js';
import { IDEA, LANES } from '../data/ideas.js';
import { guideCount, warnedBy, GREEN_FROM } from '../data/guides.js';
import { LANE_COUNT, laneX, lanePath } from '../core/layout.js';
import { esc } from '../core/text.js';
import { to } from '../core/route.js';
import { glyph } from './signs.js';

const place = Object.fromEntries(ALBUMS.map((a, i) => [a.id, i]));
const lastOf = Object.fromEntries(LANES.map((id) => [id, Math.max(...IDEA[id].stops.map((s) => place[s.on]))]));
const stopsOn = Object.fromEntries(LANES.map((id) => [id, new Set(IDEA[id].stops.map((s) => place[s.on]))]));
const r1 = (x) => Math.round(x * 10) / 10;
export const lampOf = (id) => (guideCount(id) >= GREEN_FROM ? 'green' : warnedBy(id).length >= 2 || (warnedBy(id).length && !guideCount(id)) ? 'red' : null);

// view: { line, way: [{ id, mark }] or null, here, pick, heard: Set, page, tagW }. With `pick` every record leads to its link with that one.
export const drawMap = (L, nameW, view) => {
  const pg = L.pages[view.page];
  const line = view.line && LANES.includes(view.line) ? view.line : null;
  const way = view.way ?? null;                                  // an extra line in ink, through the middle of the trunk
  const on = new Set(way ? way.map((x) => place[x.id]) : line ? stopsOn[line] : []);
  const quiet = Boolean(line || way);
  const middle = (col) => col.x + L.trunk / 2;

  const leaders = !pg.head || pg.head.rows < 2 ? '' : pg.head.signs.filter((s) => s.row < pg.head.rows - 1).map((s) => `<path class="leader" d="M${r1(s.x)} ${19 + 17 * s.row}V${r1(pg.head.signY - pg.head.r - 1)}"/>`).join('');
  const bands = LANES.map((id, k) => `<path class="band ${id}${line === id ? ' on' : ''}" d="${lanePath(L, pg, k, lastOf[id])}" stroke-width="${L.laneW - 1}" stroke="var(--l-${id})"/>`).join('');
  const buffers = LANES.map((id, k) => {
    const col = pg.cols.find((c) => c.items.includes(lastOf[id]));
    const y = col?.rows.find((r) => r.i === lastOf[id]).y;
    return col && !(quiet && line !== id) ? `<path class="buffer" d="M${r1(laneX(L, col, k) - L.laneW / 2)} ${r1(y + L.dot + 3)}h${L.laneW}"/>` : '';
  }).join('');

  const signs = !pg.head ? '' : LANES.map((id, k) => {
    const s = pg.head.signs[k], y = pg.head.signY, r = pg.head.r;
    const name = pg.head.beside
      ? `<text class="signname" x="${r1(s.nameX)}" y="${r1(y + 5)}" font-size="${pg.head.size}">${esc(IDEA[id].short)}</text>`
      : `<text class="signname" x="${r1(s.nameX)}" y="${15 + 17 * s.row}" font-size="${pg.head.size}" text-anchor="middle">${esc(IDEA[id].short)}</text>`;
    return `<a class="signlink${line === id ? ' on' : ''}" href="${to('line', id)}" aria-label="Line: ${esc(IDEA[id].name)}"><rect x="${r1(s.x - (pg.head.beside ? r + 2 : pg.head.step / 2))}" y="0" width="${r1(pg.head.step)}" height="${r1(y + r + 3)}" class="hit"/>${name}<circle class="disc" cx="${r1(s.x)}" cy="${r1(y)}" r="${r1(r)}" fill="var(--l-${id})"/><g fill="var(--onsign)" style="--sign:var(--l-${id})" transform="translate(${r1(s.x)} ${r1(y)}) scale(${r1(r / 16.2 * 100) / 100}) translate(-12 -12)">${glyph(id)}</g></a>`;
  }).join('');

  const tunnels = pg.cols.flatMap((col, c) => {
    const x = col.x - 3, w = L.trunk + 6;
    const alive = LANES.some((id) => lastOf[id] > col.items.at(-1)) || col.items.at(-1) < ALBUMS.length - 1;
    const down = alive ? `<g class="tunnel"><path d="M${r1(x)} ${r1(col.bottom + 22)}v-10a8 8 0 0 1 8-8h${r1(w - 16)}a8 8 0 0 1 8 8v10z"/><text x="${r1(x + w + 7)}" y="${r1(col.bottom + 18)}">on to ${yearOf(ALBUMS[col.items.at(-1) + 1].id)}</text></g>` : '';
    const up = c === 0 && pg.p === 0 ? '' : `<g class="tunnel"><path d="M${r1(x)} ${r1(col.top - 18)}v4a8 8 0 0 0 8 8h${r1(w - 16)}a8 8 0 0 0 8-8v-4z"/><text x="${r1(x + w + 7)}" y="${r1(col.top - 6)}">from ${yearOf(ALBUMS[col.items[0]].id)}</text></g>`;
    return [up, down];
  }).join('');

  const special = !way ? '' : pg.cols.map((col) => {
    const idx = way.map((x) => place[x.id]).sort((a, b) => a - b);
    const [lo, hi] = [idx[0], idx.at(-1)];
    if (hi < col.items[0] || lo > col.items.at(-1) || idx.length < 2) return '';
    const y1 = col.items.includes(lo) ? col.rows.find((r) => r.i === lo).y : col.top - 8;
    const y2 = col.items.includes(hi) ? col.rows.find((r) => r.i === hi).y : col.bottom + 6;
    return `<path class="special" d="M${r1(middle(col))} ${r1(y1)}V${r1(y2)}"/>`;
  }).join('');

  const rows = pg.cols.flatMap((col) => col.rows.map(({ i, y }) => {
    const a = ALBUMS[i];
    const lanes = LANES.map((id, k) => [id, k]).filter(([id]) => stopsOn[id].has(i));
    const shown = way ? [] : line ? lanes.filter(([id]) => id === line) : lanes;
    const xs = shown.map(([, k]) => laneX(L, col, k));
    const here = view.here === a.id;
    const mark = way?.find((x) => x.id === a.id)?.mark;
    const labelX = col.x + L.trunk + 9;
    const nameWide = nameW[i] * L.type;
    const lampKind = lampOf(a.id);
    const two = pg.two;
    const ny = two ? y - 1.5 : y + L.type * 0.34;
    // one line only: the year stands at the right edge, where a new year begins
    const newYear = !two && (i === col.items[0] || yearOf(ALBUMS[i - 1].id) !== yearOf(a.id)) && nameWide + (lampKind ? 18 : 0) + (view.heard.has(a.id) ? 14 : 0) + 44 <= L.colW - L.trunk - 20;
    const extras = [newYear ? `<text class="tag" x="${r1(col.x + L.colW - 13)}" y="${r1(ny)}" font-size="14" text-anchor="end">${yearOf(a.id)}</text>` : '', lampKind ? `<use href="#lamp-${lampKind}" x="${r1(labelX + nameWide + 5)}" y="${r1(ny - 13)}" width="11" height="15"/>` : '', view.heard.has(a.id) ? `<path class="tick" d="M${r1(labelX + nameWide + (lampKind ? 20 : 7))} ${r1(ny - 5)}l3 3.500 6-7.500"/>` : ''].join('');
    const wide = nameWide + (lampKind ? 18 : 0) + (view.heard.has(a.id) ? 14 : 0);
    const dots = mark !== undefined
      ? `<g class="stopmark"><circle cx="${r1(middle(col))}" cy="${r1(y)}" r="${here ? 11 : 9.500}"/>${mark ? `<text x="${r1(middle(col))}" y="${r1(y + 4.700)}" text-anchor="middle">${esc(mark)}</text>` : ''}</g>`
      : `${xs.length > 1 ? `<path class="across" d="M${r1(xs[0])} ${r1(y)}H${r1(xs.at(-1))}"/>` : ''}${shown.map(([id, k]) => `<a href="${to('line', id, a.id)}" tabindex="-1" aria-hidden="true"><circle class="dot${line ? ' big' : ''}" cx="${r1(laneX(L, col, k))}" cy="${r1(y)}" r="${line ? Math.min(7, L.dot + 2.600) : L.dot}"/></a>`).join('')}`;
    const cls = ['row', here ? 'here' : '', quiet && !on.has(i) ? 'off' : '', quiet && on.has(i) ? 'lit' : ''].filter(Boolean).join(' ');
    return `<g class="${cls}"><a class="album" href="${view.pick ? to('join', view.pick, a.id) : to('stop', a.id)}" aria-label="${esc(`${a.title}, ${yearOf(a.id)}`)}"><rect class="hit" x="${r1(col.x - 2)}" y="${r1(y - pg.rowH / 2)}" width="${r1(L.colW - 4)}" height="${r1(pg.rowH)}"/>${here ? `<rect class="plate" x="${r1(labelX - 6)}" y="${r1(y - Math.min(pg.rowH / 2, two ? 19 : 13))}" width="${r1(Math.max(wide, two ? (L.tagFits[i] ? view.tagW[i] * L.typeTag : 34) : 0) + 13)}" height="${r1(Math.min(pg.rowH, two ? 38 : 26))}" rx="4"/>` : ''}<text class="name" x="${r1(labelX)}" y="${r1(ny)}" font-size="${L.type}">${esc(onMap(a.id))}</text>${two ? `<text class="tag" x="${r1(labelX)}" y="${r1(y + L.typeTag)}" font-size="${L.typeTag}">${yearOf(a.id)}${L.tagFits[i] ? ` · ${esc(a.tag)}` : ''}</text>` : ''}${extras}</a>${dots}</g>`;
  })).join('');

  return `<svg class="mapsvg${quiet ? ' dimmed' : ''}" width="${L.w}" height="${L.h}" viewBox="0 0 ${L.w} ${L.h}" role="group" aria-label="Map of ${ALBUMS.length} albums and ${LANE_COUNT} lines">
<defs><symbol id="lamp-green" viewBox="0 0 16 22"><path d="M7 11h2v9h2.500v2h-7v-2H7z" fill="var(--ink)"/><circle cx="8" cy="7" r="6.300" fill="var(--lamp-green)" stroke="var(--ink)" stroke-width="1.400"/></symbol><symbol id="lamp-red" viewBox="0 0 16 22"><path d="M7 11h2v9h2.500v2h-7v-2H7z" fill="var(--ink)"/><circle cx="8" cy="7" r="6.300" fill="var(--lamp-red)" stroke="var(--ink)" stroke-width="1.400"/><path d="M4.500 6h7v2h-7z" fill="#fff"/></symbol></defs>
<g class="bands" fill="none">${bands}</g>${buffers}${special}${tunnels}${rows}${leaders}${signs}</svg>`;
};
