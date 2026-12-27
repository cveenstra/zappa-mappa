// From an address to what is on the screen. Pure: the same address and the same progress always give the same view.
import { ALBUM } from '../data/albums.js';
import { IDEA, LANES } from '../data/ideas.js';
import { TASTE } from '../data/tastes.js';
import { BITES, isBite } from '../core/bites.js';
import { stopOf, songAt, isSong, wayBetween } from '../core/graph.js';
import { to } from '../core/route.js';
import * as C from './cards.js';
import { welcome, biteScreen, menuCard, biteHref } from './full.js';

const has = (o, k) => k !== null && k !== undefined && Object.hasOwn(o, k);
const REST = Object.freeze({ line: null, way: null, here: null, pick: null });
const card = (made, map = {}) => ({ card: made, full: null, map: { ...REST, ...map } });
const full = (made) => ({ card: null, full: made, map: REST });
const lineOnMap = (id, here) => (LANES.includes(id) ? { line: id, here } : { way: IDEA[id].stops.map((s) => ({ id: s.on, mark: '' })), here });
const marks = (ids) => ids.map((id, n) => ({ id, mark: String(n + 1) }));

// Returns { card, full, map } or { go } when the address leads nowhere and should be another one.
export const viewOf = ({ kind, a, b }, state, { q = '', size = { w: 1200, h: 760, narrow: false } } = {}) => {
  switch (kind) {
    case 'home': return full(welcome(state, size));
    case 'map': return { ...card(C.mapCard()), page: Number(a) >= 1 ? Math.floor(Number(a)) - 1 : null };
    case 'line':
      if (!has(IDEA, a)) return { go: to('lines') };
      if (b && !stopOf(a, b)) return { go: to('line', a) };
      return card(b ? C.stopCard(a, b) : C.lineCard(a), lineOnMap(a, b ?? null));
    case 'stop':
      if (!has(ALBUM, a)) return { go: to('map') };
      if (b && b !== 'songs') return { go: to('stop', a) };
      return card(b ? C.tracksCard(a) : C.albumCard(a, state), { here: a });
    case 'tune': return isSong(a) ? card(C.tuneCard(a), { way: songAt(a).map((s) => ({ id: s.on, mark: '' })) }) : { go: to('find') };
    case 'start': return !a ? card(C.startCard()) : has(TASTE, a) ? card(C.tasteCard(a), { way: marks(TASTE[a].trip.map(([id]) => id)) }) : { go: to('start') };
    case 'lines': return card(C.linesCard());
    case 'find': return card(C.findCard(q));
    case 'join':
      if (!has(ALBUM, a)) return { go: to('map') };
      if (!b) return card(C.joinCard(a, null), { here: a, pick: a });
      return has(ALBUM, b) ? card(C.joinCard(a, b), { way: marks(wayBetween(a, b)), pick: a }) : { go: to('join', a) };
    case 'bite':
      if (a === 'menu') return card(menuCard(state));
      if (!a) return { go: biteHref(BITES.find((x) => x.id === state.at) ?? BITES[0]) };
      return isBite(`${a}/${b}`) ? { ...full(biteScreen(`${a}/${b}`, state)), bite: `${a}/${b}` } : { go: to('bite', 'menu') };
    case 'me': return card(a === 'over' ? C.sureToReset() : C.meCard(state));
    case 'about': return !a || a === 'sure' ? card({ ...C.aboutCard(), spot: a }) : { go: to('about') };
    default: return { go: to() };
  }
};
