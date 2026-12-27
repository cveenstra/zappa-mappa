// The thin outside: reads the address, the window and the saved progress, asks for a view, measures it and puts it on the screen.
import { ALBUMS, onMap, yearOf } from './data/albums.js';
import { LANES, IDEA } from './data/ideas.js';
import { parseRoute, to, doorOf } from './core/route.js';
import { mapLayout, laneX, spot } from './core/layout.js';
import { paginate, tallest, isLead, inRows, cutChips } from './core/paging.js';
import { KEY, readState, writeState, arriveAt, eat, toggleHeard, setTheme, startOver, merge } from './core/state.js';
import { esc, clamp } from './core/text.js';
import { biteIndex } from './core/bites.js';
import { MENU } from './data/elephant.js';
import { viewOf } from './ui/views.js';
import { drawMap } from './ui/map.js';
import { icon, sign } from './ui/signs.js';
import { frame } from './ui/poster.js';

const $ = (sel, root = document) => root.querySelector(sel);
const el = { map: $('#map'), strip: $('#map .strip'), sheet: $('#map .sheet'), pages: $('#map .pages'), card: $('#card'), head: $('.cardhead'), body: $('.cardbody'), pager: $('.pager'), foot: $('.cardfoot'), full: $('#full'), doors: $('.doors'), side: $('.side') };
const DOORS = [['map', 'Map', to('map')], ['bite', 'Bites', to('bite')], ['start', 'Start', to('start')], ['lines', 'Lines', to('lines')], ['find', 'Find', to('find')]];
const SIDE = [['me', 'You', to('me')], ['about', 'About', to('about')]];

// Progress lives in this browser. If the browser keeps nothing, the map still works for the day.
const store = { get: () => { try { return localStorage.getItem(KEY); } catch { return null; } }, set: (s) => { try { localStorage.setItem(KEY, writeState(s)); } catch { /* private window */ } } };
let state = readState(store.get());
let ui = { cardPage: null, mapPage: null, flip: false, q: '', hash: null, origin: null };   // cardPage null: nobody has turned a page yet; origin: the bite this view was opened from
let flipNext = false;                                              // the next address shows its map first (phones)
let L = null;                                                      // the map's geometry for the window as it is now
const keep = (next) => { if (next !== state) { state = next; store.set(state); } };

const measure = (() => {
  const pen = document.createElement('canvas').getContext('2d');
  return (weight, words) => { pen.font = `${weight} 100px "Barlow Semi Condensed", "Avenir Next Condensed", "Roboto Condensed", "Arial Narrow", sans-serif`; return words.map((w) => pen.measureText(w).width / 100); };
})();
let widths = null;
const labels = () => (widths ??= { nameW: measure(700, ALBUMS.map((a) => onMap(a.id))), tagW: measure(500, ALBUMS.map((a) => `${yearOf(a.id)} · ${a.tag}`)), signW: measure(700, LANES.map((id) => IDEA[id].short)) });

// Three ways to lay out the page, the same as in style.css: wide (map and card), tall (one thing at a time) and low (one thing, its title on the left)
const low = () => innerHeight < 500;
const narrow = () => innerWidth < 900 || low();
const roomNow = () => ({ w: $('main').clientWidth, h: $('main').clientHeight, narrow: narrow() && !low() });
const touch = () => matchMedia('(pointer: coarse)').matches || narrow();
const show = (node, yes) => { node.hidden = !yes; };

const showMap = (view, small) => {
  const { nameW, tagW, signW } = labels();
  // On a phone the map is alone on the screen: a strip on top says what it shows, and leads to the words
  const guest = small && view.name !== 'map';
  show(el.strip, guest || (small && !low()));
  const key = LANES.map((id) => `<a href="${to('line', id)}" aria-label="Line: ${esc(IDEA[id].name)}">${sign(id)}</a>`).join('');
  // a low window has no room for the signs on top of the lines, nor for the strip: signs and map key stand beside the years
  const mapKey = small && low() && !guest ? '<button type="button" data-do="flip"><b>Map key</b></button>' : '';
  const signs = mapKey ? `<nav aria-label="The eight lines">${key}</nav>` : '';
  show(el.pages, Boolean(mapKey)); el.pages.innerHTML = signs + mapKey;
  const room = { w: el.sheet.clientWidth, h: el.sheet.clientHeight };
  const flat = mapLayout({ ...room, touch: touch(), nameW, tagW, signW });
  if (flat && flat.pages.length === 1) L = flat;
  else { show(el.pages, true); el.pages.innerHTML = `${signs}<a>1</a>${mapKey}`; L = mapLayout({ w: el.sheet.clientWidth, h: el.sheet.clientHeight, touch: touch(), nameW, tagW, signW }); }
  if (!L) { el.sheet.innerHTML = '<p class="quiet" style="padding:16px">This window is too small for the map. Turn it or make it bigger.</p>'; el.pages.innerHTML = ''; return; }
  const place = (id) => ALBUMS.findIndex((a) => a.id === id);
  const first = view.map.here ?? view.map.way?.[0]?.id ?? null;
  const page = Math.min(ui.mapPage ?? view.page ?? (first ? L.pageOf(place(first)) : 0), L.pages.length - 1);
  el.sheet.dataset.page = page;
  el.strip.innerHTML = guest && ui.origin ? `<a class="home" href="${ui.origin}" data-key="back">${icon.back}<span>${esc(view.card.title)}</span><b>Back to the bite</b></a>`
    : guest ? `<button type="button" data-do="flip">${icon.back}<span>${view.map.pick && !view.map.way ? 'Tap a second record' : esc(view.card.title)}</span><b>Read</b></button>`
    : `${L.pages[page].head ? '<span>Lines are ideas, rows are records</span>' : `<nav aria-label="The eight lines">${key}</nav>`}<button type="button" data-do="flip"><b>Map key</b></button>`;
  const before = $('.guard', el.sheet);
  el.sheet.innerHTML = drawMap(L, nameW, { ...view.map, heard: new Set(state.heard), page, tagW });
  // the little train goes to the open stop
  if (view.map.here && (view.map.line || view.map.way) && L.pageOf(place(view.map.here)) === page) {
    const { col, y } = spot(L, place(view.map.here));
    const x = view.map.line ? laneX(L, col, LANES.indexOf(view.map.line)) : col.x + L.trunk / 2;
    const guard = before ?? Object.assign(document.createElement('i'), { className: 'guard' });
    if (!before) guard.style.transform = `translate(${x}px, ${y}px)`;
    el.sheet.append(guard);
    guard.getBoundingClientRect();
    guard.style.transform = `translate(${x}px, ${y}px)`;
  }
  const span = (pg) => { const i = pg.cols.flatMap((c) => c.items); const [p, q] = [yearOf(ALBUMS[i[0]].id), yearOf(ALBUMS[i.at(-1)].id)]; return p === q ? `${p}` : small ? `${p}–${Math.floor(p / 100) === Math.floor(q / 100) ? String(q).slice(2) : q}` : `${p} to ${q}`; };
  const tab = (pg, words = span(pg)) => `<a href="#" data-do="mappage" data-id="${pg.p}"${pg.p === page ? ' aria-current="page"' : ''} aria-label="Page ${pg.p + 1}, from ${yearOf(ALBUMS[pg.cols[0].items[0]].id)}">${words}</a>`;
  // a few pages: all of them by name; many: only the one before and the one after
  const [prev, next] = [L.pages[page - 1], L.pages[page + 1]];
  const beside = mapKey ? 116 + LANES.length * clamp(30, innerWidth * 0.05, 40) : 0;
  el.pages.innerHTML = (L.pages[page].head ? '' : signs) + (L.pages.length < 2 ? '' : L.pages.length * 74 <= room.w - beside ? L.pages.map((pg) => tab(pg)).join('') : `${prev ? tab(prev, icon.back) : ''}<span>${span(L.pages[page])}</span>${next ? tab(next, icon.next) : ''}`) + mapKey;
};

// Blocks go on as many pages as they need. Slightly smaller letters are fine if they save a page, much smaller ones only if one block alone is too tall.
const SIZES = [1, 0.94, 0.88, 0.82, 0.77];
const showCard = (view, small) => {
  const c = view.card;
  const main = c.tone && LANES.includes(c.tone);
  el.card.className = c.tone ? 'toned' : '';
  el.card.style.setProperty('--field', main ? `var(--f-${c.tone})` : `var(--soft-${Math.max(0, MENU.indexOf(c.tone)) % 4})`);
  el.card.style.setProperty('--onfield', main ? `var(--o-${c.tone})` : 'var(--dark)');
  if (el.head.dataset.for !== c.head) { el.head.innerHTML = c.head; el.head.dataset.for = c.head; }
  const field = $('#q', el.head);
  if (field && field.value !== ui.q) field.value = ui.q;
  el.foot.innerHTML = c.foot;
  const base = small ? 1 : Math.min(1.3, Math.max(1, el.card.clientWidth / 430));
  el.card.style.setProperty('--k', base);
  const canFlip = small && !ui.origin && (view.name === 'map' || view.map.here || view.map.line || view.map.way);
  const extra = canFlip || Boolean(ui.origin);
  // the row with the arrows must have its full height before anything is measured
  const draw = (pager) => { show(el.pager, pager || extra); el.card.classList.toggle('paged', pager || extra); el.pager.innerHTML = '<button type="button"></button>'; };
  draw(false);
  // a long title in a low window: smaller letters until it fits
  for (const k of [1, 0.9, 0.8, 0.7]) { el.head.style.setProperty('--h', k); if (!low() || (el.head.scrollHeight <= el.head.clientHeight && el.head.scrollWidth <= el.head.clientWidth)) break; }
  const inside = getComputedStyle(el.body);
  const [across, down] = [['paddingLeft', 'paddingRight'], ['paddingTop', 'paddingBottom']].map((two) => two.reduce((sum, side) => sum + parseFloat(inside[side]), 0));
  const layout = (pager) => {
    draw(pager);
    const [width, room] = [el.body.clientWidth - across, el.body.clientHeight - down];
    const blocks = inRows(cutChips(c.blocks, width / base, room / base), width / base);
    const leads = new Set(blocks.flatMap((b, i) => (isLead(b, room / base) ? [i] : [])));
    el.body.innerHTML = `<div class="blocks probe">${blocks.map((b) => `<div>${b}</div>`).join('')}</div>`;
    const at = (k) => {
      el.body.style.setProperty('--k', k * base);
      const heights = [...el.body.firstChild.children].map((n) => n.getBoundingClientRect().height);
      return { k, fits: tallest(heights, 12 * k * base, leads) <= room, pages: paginate(heights, room, 12 * k * base, leads) };
    };
    const [full, less, ...rest] = SIZES;
    const [p, q] = [at(full), at(less)];
    const best = p.fits && p.pages.length <= q.pages.length ? p : q.fits ? q : rest.reduce((found, k) => (found.fits ? found : at(k)), q);
    el.body.style.setProperty('--k', best.k * base);
    return best.pages.map((list) => list.map((i) => `<div>${blocks[i]}</div>`).join(''));
  };
  const spot = (parts) => (c.spot ? Math.max(0, parts.findIndex((html) => html.includes(`data-spot="${c.spot}"`))) : 0);
  const once = layout(false);
  const parts = once.length > 1 ? layout(true) : once;
  const page = Math.min(ui.cardPage ?? spot(parts), Math.max(0, parts.length - 1));
  el.body.innerHTML = `<div class="blocks">${parts[page] ?? ''}</div>`;
  el.pager.innerHTML = (parts.length > 1 ? `<button type="button" data-do="cardpage" data-id="${page - 1}" aria-label="Page back"${page ? '' : ' disabled'}>${icon.back}</button><span>${page + 1} of ${parts.length}</span><button type="button" data-do="cardpage" data-id="${page + 1}" aria-label="Page on"${page < parts.length - 1 ? '' : ' disabled'}>${icon.next}</button>` : '')
    + (ui.origin ? `<a class="tomap" href="${ui.origin}">${icon.bite}<span>Back to the bite</span></a>` : canFlip ? `<button type="button" class="tomap" data-do="flip">${icon.map}<span>On the map</span></button>` : '');
};

const BIG = [1.5, 1.4, 1.3, 1.2, 1.1, 1, 0.94, 0.88, 0.82, 0.77, 0.73];
// The words come first, the picture takes what is left
const fitWelcome = () => {
  const words = $('.words', el.full);
  if (!words) return;
  const { w, h, narrow: tall } = roomNow();
  const { box, fit } = frame({ w, h, narrow: tall, words: words.getBoundingClientRect().bottom - el.full.getBoundingClientRect().top });
  const scene = $('.scene', el.full);
  scene.setAttribute('viewBox', box);
  scene.setAttribute('preserveAspectRatio', fit);
};
const showFull = (view) => {
  el.full.innerHTML = view.full.html;
  const [bite, fit, steps] = ['.bite', '.fit', '.steps'].map((s) => $(s, el.full));
  if (!bite) { fitWelcome(); return; }
  const { paddingTop, paddingBottom } = getComputedStyle(bite);
  const below = getComputedStyle(steps).position === 'absolute' ? 0 : steps.offsetHeight;      // in a low window the buttons stand under the elephant
  const fits = () => fit.getBoundingClientRect().height <= bite.clientHeight - parseFloat(paddingTop) - parseFloat(paddingBottom) - below;
  const shrink = (sizes) => sizes.some((k) => { bite.style.setProperty('--k', k); return fits(); });
  // a very small window: first the elephant steps aside, then the words over the songs go, then all but two songs, then all but one and the little line, at the very last the songs (the line's own card has all of it)
  if (!shrink(BIG)) ['tight', 'plain', 'few', 'bare', 'bone'].some((name) => { bite.parentNode.classList.add(name); return shrink(BIG.slice(4)); });
};

const isBite = ({ kind, a, b }) => kind === 'bite' && biteIndex(`${a}/${b}`) >= 0;
const nav = (list, now) => list.map(([id, name, href]) => `<a class="door" href="${href}"${id === now ? ' aria-current="page"' : ''}>${icon[id]}<span>${name}</span></a>`).join('');
const render = () => {
  const route = parseRoute(location.hash);
  if (ui.hash !== location.hash) {
    const from = isBite(parseRoute(ui.hash ?? '')) && !['bite', 'home'].includes(route.kind) ? ui.hash : null;
    ui = { ...ui, hash: location.hash, cardPage: null, mapPage: null, flip: flipNext && route.kind !== 'map', origin: from };
    flipNext = false;
  }
  const small = narrow();
  const size = roomNow();
  const held = document.activeElement?.closest?.('[data-key], [data-do]')?.dataset;        // the keyboard's place, to be found again
  const first = viewOf(route, state, { q: ui.q, size });
  if (first.go) { location.replace(first.go); return; }
  if (first.bite) keep(eat(arriveAt(state, first.bite), first.bite));
  const view = { ...(first.bite ? viewOf(route, state, { size }) : first), name: route.kind };
  const title = (view.card ?? view.full).title;
  document.title = title ? `${title} · The Zappa Map` : 'The Zappa Map';
  document.documentElement.dataset.theme = state.theme;
  document.body.dataset.view = route.kind;
  el.doors.innerHTML = nav(DOORS, doorOf(route));
  el.side.innerHTML = nav(SIDE, route.kind);
  const onlyMap = small && !view.full && (route.kind === 'map') !== ui.flip;
  show(el.full, view.full); show(el.map, !view.full && (!small || onlyMap)); show(el.card, !view.full && !onlyMap);
  if (view.full) showFull(view);
  if (!el.map.hidden) showMap(view, small);
  if (!el.card.hidden) showCard(view, small);
  if (held && !document.activeElement?.closest?.('main, header')) [...document.querySelectorAll(held.key ? `[data-key="${held.key}"]` : `[data-do="${held.do}"]`)].find((n) => n.offsetParent && (held.key || n.dataset.id === held.id))?.focus({ preventScroll: true });
};

// To another address, and draw it at once: somebody who holds the arrow key down is faster than the browser's own message
const go = (hash) => { location.hash = hash; render(); };
const deeds = {
  heard: (id) => { keep(toggleHeard(state, id)); render(); },
  theme: (id) => { keep(setTheme(state, id)); render(); },
  over: () => go(to('me', 'over')),
  reset: () => { keep(startOver(state)); go(to('me')); },
  ask: (id) => { ui = { ...ui, q: id, cardPage: 0 }; render(); },
  flip: () => { ui = { ...ui, flip: !ui.flip }; render(); },
  mappage: (id) => { ui = { ...ui, mapPage: Number(id) }; render(); },
  cardpage: (id) => { ui = { ...ui, cardPage: Math.max(0, Number(id)) }; render(); }
};
const press = (key) => { const a = [...document.querySelectorAll(`[data-key="${key}"]`)].find((n) => n.offsetParent && n.getAttribute('href')); if (a) go(a.getAttribute('href')); return Boolean(a); };
const turnCard = (by) => { const b = [...el.pager.querySelectorAll('[data-do="cardpage"]')][by > 0 ? 1 : 0]; if (b && !b.disabled && !el.card.hidden) b.click(); };

document.addEventListener('click', (e) => {
  const doer = e.target.closest('[data-do]');
  if (doer) { e.preventDefault(); deeds[doer.dataset.do](doer.dataset.id); return; }
  flipNext = narrow() && Boolean(e.target.closest('[data-flip]'));
  if (e.target.closest('a, button, input, label')) return;
  const bite = e.target.closest('.bite');                          // a tap anywhere on the card is the next bite
  if (bite?.dataset.next && !String(getSelection())) go(bite.dataset.next);
});
document.addEventListener('input', (e) => {
  if (e.target.id !== 'q') return;
  ui = { ...ui, q: e.target.value, cardPage: 0 };
  render();
});
document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const typing = e.target.closest?.('input');
  if (e.key === 'Escape') { go(ui.origin ?? (parseRoute(location.hash).kind === 'map' ? to() : to('map'))); return; }
  if (typing) return;
  if (e.key === 'ArrowRight' || (e.key === ' ' && !e.target.closest?.('a, button'))) { if (press('next')) e.preventDefault(); }
  if (e.key === 'ArrowLeft' && press('back')) e.preventDefault();
  if (e.key === 'ArrowDown' || e.key === 'PageDown') turnCard(1);
  if (e.key === 'ArrowUp' || e.key === 'PageUp') turnCard(-1);
});
// A swipe to the side is the same as the arrow keys; on the map it turns the page
let from = null;
document.addEventListener('pointerdown', (e) => { from = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }; });
document.addEventListener('pointerup', (e) => {
  if (!from) return;
  const [dx, dy] = [e.clientX - from.x, e.clientY - from.y];
  from = null;
  if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
  if (!el.map.hidden && el.map.contains(e.target) && L?.pages.length > 1) {
    const now = Number(el.sheet.dataset.page ?? 0);
    ui = { ...ui, mapPage: Math.min(L.pages.length - 1, Math.max(0, now + (dx < 0 ? 1 : -1))) };
    render();
  } else press(dx < 0 ? 'next' : 'back');
});
addEventListener('hashchange', () => { if (ui.hash !== location.hash) render(); });
addEventListener('resize', () => { requestAnimationFrame(render); });
// Another window may have saved something: right now, or while this one was asleep
const catchUp = () => {
  const kept = store.get();
  if (!kept || kept === writeState(state)) return;
  state = merge(state, readState(kept));
  // started over in the other window: this one goes back to the start too, or it would eat the bite on its screen again
  if (!state.had.length && isBite(parseRoute(location.hash))) go(to()); else render();
};
addEventListener('storage', (e) => { if (e.key === KEY) catchUp(); });
addEventListener('pageshow', (e) => { if (e.persisted) catchUp(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) catchUp(); });

const fonts = ['700 20px "Barlow Semi Condensed"', '500 20px "Barlow Semi Condensed"', '400 20px Barlow', '600 20px Barlow', '400 20px Shrikhand'];
const ready = Promise.race([Promise.all(fonts.map((f) => document.fonts.load(f))).catch(() => {}), new Promise((done) => setTimeout(done, 2500))]);
await ready;
render();
document.fonts.ready.then(() => { widths = null; render(); });
if ('serviceWorker' in navigator && !location.search.includes('nosw')) navigator.serviceWorker.register('sw.js').catch(() => {});
if (state.had.length >= 5 && navigator.storage?.persist && !navigator.userAgent.includes('Firefox')) navigator.storage.persist().catch(() => {});
window.__zm = { go, shown: () => ui.hash, state: () => state, layout: () => L, render, esc: esc('') };
