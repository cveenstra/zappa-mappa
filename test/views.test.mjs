// Opens every address of the map without a browser: every link inside leads somewhere, no text is broken, nothing outside is loaded.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { viewOf } from '../site/js/ui/views.js';
import { parseRoute } from '../site/js/core/route.js';
import { cutChips } from '../site/js/core/paging.js';
import { BITES, nextOf } from '../site/js/core/bites.js';
import { shared, wayBetween } from '../site/js/core/graph.js';
import { FRESH, eat, toggleHeard } from '../site/js/core/state.js';
import { ALBUMS, ALBUM } from '../site/js/data/albums.js';
import { IDEAS, IDEA, LANES } from '../site/js/data/ideas.js';
import { MENU } from '../site/js/data/elephant.js';
import { TASTES } from '../site/js/data/tastes.js';
import { SONGS } from '../site/js/data/tracks.js';
import { GUIDES } from '../site/js/data/guides.js';
import { drawMap } from '../site/js/ui/map.js';
import { mapLayout } from '../site/js/core/layout.js';

const none = (list, what = 'should be empty') => assert.deepEqual(list, [], what);
const half = BITES.slice(0, 200).reduce((s, b) => eat(s, b.id), ['roxy', 'hot-rats'].reduce(toggleHeard, FRESH));
const done = BITES.reduce((s, b) => eat(s, b.id), FRESH);
const STATES = [FRESH, { ...half, at: BITES[199].id }, done];

// The whole text of a view, as it would go into the page
const all = (view) => (view.full ? view.full.html : [view.card.head, ...cutChips(view.card.blocks, 400, 500).map((b) => (typeof b === 'string' ? b : b.html)), view.card.foot].join('\n'));
const links = (html) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'"));
const places = [
  '#/', '#/map', '#/map/2', '#/lines', '#/start', '#/find', '#/me', '#/me/over', '#/about', '#/bite/menu',
  ...TASTES.map((x) => `#/start/${x.id}`),
  ...IDEAS.flatMap((i) => [`#/line/${i.id}`, ...i.stops.map((s) => `#/line/${i.id}/${s.on}`)]),
  ...ALBUMS.flatMap((a) => [`#/stop/${a.id}`, `#/stop/${a.id}/songs`, `#/join/${a.id}`]),
  ...ALBUMS.map((a, i) => `#/join/${a.id}/${ALBUMS[(i * 17 + 5) % ALBUMS.length].id}`),
  ...Object.keys(SONGS).map((k) => `#/tune/${encodeURIComponent(k)}`),
  ...BITES.map((b) => `#/bite/${b.id}`)
];
const pages = places.flatMap((p) => STATES.slice(0, /me|bite|^#\/$/.test(p) ? 3 : 1).map((s, n) => ({ p, n, view: viewOf(parseRoute(p), s, { q: '' }) })));

test('every address gives a view with a title', () => {
  none(pages.filter(({ view }) => view.go || !(view.card ?? view.full)).map(({ p }) => p), 'leads elsewhere');
  none(pages.filter(({ p, view }) => p !== '#/' && !(view.card ?? view.full).title).map(({ p }) => p), 'no title');
  assert.ok(pages.length > 1900, `${pages.length} pages`);
});

test('no broken words anywhere', () => {
  none(pages.filter(({ view }) => /undefined|NaN|\[object|Infinity|null"/.test(all(view)) || /\b(null|false)\b/.test(all(view).replace(/<[^>]*>/g, ' '))).map(({ p }) => p).slice(0, 5));
  none(pages.filter(({ view }) => { const h = all(view); return ['div', 'span', 'a', 'button', 'p', 'h2', 'h3', 'small', 'b', 'strong', 'svg', 'g'].some((tag) => (h.match(new RegExp(`<${tag}[ >]`, 'g')) ?? []).length !== (h.match(new RegExp(`</${tag}>`, 'g')) ?? []).length); }).map(({ p }) => p).slice(0, 5), 'a tag is left open');
  none(pages.filter(({ view }) => /[\w]'[\w]| "|" /.test(all(view).replace(/<[^>]*>/g, ' '))).map(({ p }) => p).slice(0, 5), 'typewriter quotes');
});

test('every link inside leads to a real view, every link outside is https and opens beside the map', () => {
  const inside = new Set(pages.flatMap(({ view }) => links(all(view)).filter((h) => h.startsWith('#'))));
  none([...inside].filter((h) => { const v = viewOf(parseRoute(h), FRESH, {}); return parseRoute(h).kind === 'home' ? h !== '#/' : v.go && h !== '#/bite'; }));
  const outside = [...new Set(pages.flatMap(({ view }) => links(all(view)).filter((h) => !h.startsWith('#'))))];
  none(outside.filter((h) => !/^https:\/\/(www\.donlope\.net|wiki\.killuglyradio\.com|en\.wikipedia\.org|www\.youtube\.com|piko\.com\.au|github\.com\/cveenstra\/zappa-mappa)/.test(h) && !GUIDES.some((g) => g.url === h)));
  none(outside.filter((h) => !URL.canParse(h) || /\s/.test(h)));
  none(pages.flatMap(({ p, view }) => (all(view).match(/<a [^>]*href="https:[^>]*>/g) ?? []).filter((a) => !a.includes('target="_blank"') || !a.includes('rel="noopener"')).map(() => p)));
  none(pages.filter(({ view }) => /<(img|script|iframe|link|style)\b|\bon\w+="|javascript:/i.test(all(view))).map(({ p }) => p));
});

test('everything can be reached by tapping, from the first screen', () => {
  const grow = (seen, next) => {
    const found = [...new Set(next.flatMap((h) => { const v = viewOf(parseRoute(h), FRESH, {}); return v.go ? [v.go] : links(all(v)).filter((x) => x.startsWith('#')); }))].filter((h) => !seen.has(h));
    return found.length ? grow(new Set([...seen, ...found]), found) : seen;
  };
  const doors = ['#/', '#/map', '#/bite', '#/start', '#/lines', '#/find', '#/me', '#/about'];
  const seen = grow(new Set(doors), doors);
  const need = places.filter((p) => !/^#\/(join\/.+\/|map\/|me\/over|tune)/.test(p));
  none(need.filter((p) => !seen.has(p)));
  none(Object.keys(SONGS).filter((k) => !seen.has(`#/tune/${encodeURIComponent(k)}`)), 'songs without a way to them');
});

test('nonsense in the address leads to the nearest real place', () => {
  const go = (h) => viewOf(parseRoute(h), FRESH, {}).go;
  assert.deepEqual(['#/line/nope', '#/line/dogs/nope', '#/stop/nope', '#/stop/roxy/nope', '#/tune/nope', '#/start/nope', '#/join/nope', '#/join/roxy/nope', '#/bite/nope', '#/bite/dogs/nope', '#/stop/constructor', '#/line/__proto__'].map(go),
    ['#/lines', '#/line/dogs', '#/map', '#/stop/roxy', '#/find', '#/start', '#/map', '#/join/roxy', '#/bite/menu', '#/bite/menu', '#/map', '#/lines']);
  assert.equal(go('#/bite'), `#/bite/${BITES[0].id}`);
  assert.equal(viewOf(parseRoute('#/bite'), STATES[1], {}).go, `#/bite/${BITES[199].id}`);
});

test('what somebody types into Find is only text', () => {
  const evil = '<img src=x onerror=alert(1)>"\'';
  const html = all(viewOf(parseRoute('#/find'), FRESH, { q: evil }));
  assert.ok(!html.includes('<img') && html.includes('&lt;img'));
  ['poodle', 'king kong', 'strav', '1973', 'zz top', '%', '\\', '(', 'ö'].forEach((q) => assert.ok(all(viewOf(parseRoute('#/find'), FRESH, { q })).length > 50, q));
});

test('one bite at a time: the first screen, going on, and the end', () => {
  const html = (h, s) => all(viewOf(parseRoute(h), s, {}));
  const next = (h, s) => /data-key="next"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*data-key="next"/.exec(html(h, s))?.slice(1).find(Boolean);
  const trip = BITES.slice(0, -1).filter((b, i) => next(`#/bite/${b.id}`, FRESH) !== `#/bite/${BITES[i + 1].id}`);
  none(trip.map((b) => b.id), 'the next bite is another one');
  assert.notEqual(html('#/', FRESH), html('#/', STATES[1]), 'the welcome knows that somebody has been here');
  assert.match(html('#/me', STATES[1]), /200/);
  assert.ok(html(`#/bite/${BITES.at(-1).id}`, done).length > 100);
});

test('the welcome says where you are, and the menu opens every line where you left it', () => {
  const html = (h, s) => all(viewOf(parseRoute(h), s, {}));
  assert.match(html('#/', FRESH), /One bite at a time/);
  assert.doesNotMatch(html('#/', FRESH), /bites eaten/);
  const at = BITES.findIndex((b) => b.id === 'sofas/one-size');
  const there = { ...BITES.slice(0, 3).reduce((s, b) => eat(s, b.id), FRESH), at: BITES[at].id };
  assert.match(html('#/', there), new RegExp(`Go on: ${IDEA.sofas.name}`));
  assert.match(html('#/', there), new RegExp(`3 of ${BITES.length} bites eaten`), 'bites eaten, not the number of the bite');
  assert.match(html('#/', { ...there, at: BITES[1].id }), /Go on eating/, 'the opening has no line');
  const menu = (s) => links(html('#/bite/menu', s)).filter((h) => h.startsWith('#/bite/'));
  assert.deepEqual(menu(FRESH), [BITES[0].id, ...MENU.map((id) => `idea/${id}`)].map((id) => `#/bite/${id}`));
  const some = [...BITES.filter((b) => b.idea === 'dogs').slice(0, 5), ...BITES.filter((b) => b.idea === 'gas')].reduce((s, b) => eat(s, b.id), FRESH);
  assert.deepEqual(menu(some), [null, ...MENU].map((id) => `#/bite/${nextOf(new Set(some.had), id).id}`));
  assert.ok(menu(some).includes(`#/bite/${BITES.filter((b) => b.idea === 'dogs')[5].id}`) && menu(some).includes('#/bite/idea/gas'));
});

test('songs: as many as the text speaks of, up to four, and the label says that YouTube opens', () => {
  const html = (h) => all(viewOf(parseRoute(h), FRESH, {}));
  const plays = (h) => (html(h).match(/<a class="play"/g) ?? []).length;
  none(BITES.filter((b) => plays(`#/bite/${b.id}`) !== Math.min(4, b.songs?.length ?? 0)).map((b) => b.id));
  none(IDEAS.flatMap((i) => i.stops.filter((s) => plays(`#/line/${i.id}/${s.on}`) !== Math.min(4, s.songs.length)).map((s) => `${i.id}/${s.on}`)));
  none(places.filter((p) => plays(p) && !/YouTube\)?\.?<\/(small|p)>/.test(html(p))).slice(0, 5), 'nobody says where the song opens');
});

test('two records: every link says what each of them does with the shared idea', () => {
  const html = (a, b) => all(viewOf(parseRoute(`#/join/${a}/${b}`), FRESH, {}));
  const pairs = ALBUMS.flatMap((a, i) => ALBUMS.slice(i + 1).filter((_, k) => (i + k) % 7 === 0).map((b) => [a.id, b.id]));
  assert.ok(pairs.length > 200);
  none(pairs.filter(([a, b]) => { const h = html(a, b); const steps = wayBetween(a, b).length - 1; return (h.match(/in common/g) ?? []).length !== steps; }).map((x) => x.join(' ')), 'a step without its reason');
  const direct = pairs.filter(([a, b]) => wayBetween(a, b).length === 2 && shared(a, b).ideas.length);
  none(direct.filter(([a, b]) => { const why = html(a, b).split('class="tie why"').slice(1); return why.length !== Math.min(3, shared(a, b).ideas.length) || why.some((w) => (w.match(/<p><b>/g) ?? []).length !== 2); }).map((x) => x.join(' ')), 'two records, two sentences');
  // the rarest idea comes first: it says more than "tunes that come back"
  none(direct.filter(([a, b]) => { const { ideas } = shared(a, b); const first = html(a, b).split('class="tie why"')[1]; const least = Math.min(...ideas.map((i) => i.stops.length)); return !ideas.filter((i) => i.stops.length === least).some((i) => first.includes(`#/line/${i.id}/`)); }).map((x) => x.join(' ')));
});

test('how sure it is: the tag leads to its explanation, and Find says when it guessed', () => {
  const tag = all(viewOf(parseRoute(`#/line/dogs/${IDEA.dogs.stops[0].on}`), FRESH, {})).match(/<a class="sure[^>]*>/)[0];
  assert.match(tag, /href="#\/about\/sure"/);
  const about = viewOf(parseRoute('#/about/sure'), FRESH, {});
  assert.equal(about.card.spot, 'sure');
  assert.equal(all(about).split('data-spot="sure"').length, 2, 'one place to open');
  const find = (q) => all(viewOf(parseRoute('#/find'), FRESH, { q }));
  assert.match(find('cosmic debris'), /Not quite what you typed/);
  assert.doesNotMatch(find('cosmik debris'), /Not quite what you typed/);
  assert.match(find('steve vai'), /record, with Steve Vai/);
  assert.match(find('best album'), /#\/start"/);
  none(ALBUMS.filter((a) => !find(a.name).includes(`#/stop/${a.id}"`)).map((a) => ALBUM[a.id].name));
});

test('the map draws every record as a link and every lane as a line', () => {
  const nameW = ALBUMS.map((a) => a.name.length * 0.44), tagW = ALBUMS.map((a) => a.tag.length * 0.44 + 3), signW = LANES.map(() => 4);
  const L = mapLayout({ w: 1300, h: 800, nameW, tagW, signW });
  const html = L.pages.map((_, page) => drawMap(L, nameW, { line: null, way: null, here: null, pick: null, heard: new Set(['roxy']), page, tagW })).join('');
  none(ALBUMS.filter((a) => !html.includes(`#/stop/${a.id}"`)).map((a) => a.id));
  none(LANES.filter((id) => !html.includes(`#/line/${id}"`) || !html.includes(`--l-${id}`)));
  none(html.match(/undefined|NaN|\[object/g) ?? []);
});
