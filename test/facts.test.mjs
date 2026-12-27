// The facts hang together: every stop is on a record that has the song, every claim has a source, nothing is told twice.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALBUMS, ALBUM, ORDER, LATER, CHOICE, onMap } from '../site/js/data/albums.js';
import { IDEAS, IDEA, MAIN, SMALL, LANES } from '../site/js/data/ideas.js';
import { TRACKS, SONGS, PAGES } from '../site/js/data/tracks.js';
import { FACTS } from '../site/js/data/opening.js';
import { MENU } from '../site/js/data/elephant.js';
import { TASTES } from '../site/js/data/tastes.js';
import { GUIDES, GREEN_FROM, guideCount } from '../site/js/data/guides.js';
import { LINKS, LOOKED } from '../site/js/data/evidence.js';
import { TILES } from '../site/js/data/tiles.js';
import { PLAYERS } from '../site/js/data/players.js';
import { ALSO } from '../site/js/data/also.js';
import { BITES } from '../site/js/core/bites.js';

const evidence = JSON.parse(readFileSync(new URL('../docs/evidence.json', import.meta.url), 'utf8'));
const twice = (list) => list.filter((x, i) => list.indexOf(x) !== i);
const none = (list, what = 'should be empty') => assert.deepEqual(list, [], what);
const stops = IDEAS.flatMap((i) => i.stops.map((s) => ({ ...s, idea: i.id, id: `${i.id}/${s.on}` })));
const titles = (id) => (TRACKS[id] ?? []).map(([title]) => title);

test('every album from his lifetime is a stop, part of one, or named as left out', () => {
  const alive = ALBUMS.length - LATER.length;
  const parts = Object.entries(CHOICE.parts);
  none(parts.filter(([id]) => !ALBUM[id] || LATER.includes(id)));
  assert.equal(alive + parts.reduce((sum, [, n]) => sum + n - 1, 0) + CHOICE.out.length, CHOICE.lifetime);
  assert.equal(LATER.length, 8, 'the README says eight');
  assert.ok(CHOICE.after - LATER.length > 60, '"more than sixty" others');
  assert.equal(CHOICE.out.filter((x) => x.includes('Box')).length, 3, '"three boxes"');
});

test('62 records, each one once, in the order they came out', () => {
  assert.equal(ALBUMS.length, 62);
  none(twice(ALBUMS.map((a) => a.id)), 'ids');
  none(twice(ALBUMS.map((a) => onMap(a.id))), 'names on the map');
  none(ALBUMS.filter((a) => !/^\d{4}-\d\d-\d\d$/.test(a.date) || Number.isNaN(Date.parse(a.date))).map((a) => a.id), 'dates');
  assert.deepEqual(ALBUMS.map((a) => a.id), ALBUMS.map((a) => [a.date, ORDER[a.id], a.id]).sort(([d, n], [e, m]) => (d < e ? -1 : d > e ? 1 : n - m)).map((x) => x[2]));
  none(ALBUMS.filter((a) => ![0, 1, 2].includes(a.rude) || !a.text || !a.tag || !a.proof.length).map((a) => a.id), 'fields');
});

test('the song to try first is really on the record', () => {
  none(ALBUMS.filter((a) => a.id !== 'lumpy-gravy' && !titles(a.id).includes(a.first)).map((a) => `${a.id}: ${a.first}`));
});

test('eight big ideas and 39 smaller ones, each with a question, a beginning and an end', () => {
  assert.equal(MAIN.length, 8);
  assert.equal(SMALL.length, 39);
  assert.deepEqual([...LANES].sort(), MAIN.map((i) => i.id).sort());
  none(twice(IDEAS.map((i) => i.id)), 'ids');
  none(twice(IDEAS.map((i) => i.name)), 'names');
  none(IDEAS.filter((i) => !i.name || !i.short || !i.ask.endsWith('?') || !i.intro || !i.close || i.stops.length < 2).map((i) => i.id), 'fields');
});

test('every stop is a record on the map, once per idea, in the order of the map', () => {
  none(stops.filter((s) => !ALBUM[s.on]).map((s) => s.id), 'records');
  none(twice(stops.map((s) => s.id)), 'twice');
  none(IDEAS.filter((i) => i.stops.some((s, n) => n && ORDER[s.on] <= ORDER[i.stops[n - 1].on])).map((i) => i.id), 'order');
});

test('every song named at a stop is on that record, letter by letter', () => {
  none(stops.flatMap((s) => s.songs.filter((x) => !titles(s.on).includes(x)).map((x) => `${s.id}: ${x}`)));
});

test('a stop that is not the first says in which year, not how many years after something else', () => {
  // one bite may be read without the one before it, and "five years later" means nothing there
  const counts = /\b(?:a|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|twenty|thirty|\d+) years? (?:later|after|before|earlier|on|early|older)\b/i;
  const later = IDEAS.flatMap((i) => i.stops.slice(1).flatMap((s) => s.text.split(/(?<=[.!?]) /).filter((x) => counts.test(x) && !/\b(19|20)\d\d\b|his death/.test(x)).map((x) => `${i.id}/${s.on}: ${x}`)));
  none(later);
});

test('every claim names its source, and the source was found', () => {
  const rows = [...ALBUMS.map((a) => [`album/${a.id}`, a.proof]), ...stops.map((s) => [s.id, s.proof]), ...IDEAS.filter((i) => i.proof).map((i) => [`idea/${i.id}`, i.proof]), ...FACTS.filter((f) => !f.own).map((f) => [`opening/${f.id}`, f.proof])];
  none(rows.filter(([, proof]) => !proof?.length).map(([id]) => id), 'no source named');
  none(rows.filter(([id, proof]) => JSON.stringify(evidence[id]?.map(([claim]) => claim)) !== JSON.stringify(proof)).map(([id]) => id), 'looked up before the claim changed: node tools/proof.mjs');
  none(rows.filter(([id]) => evidence[id]?.some(([, url, hits]) => !url.startsWith('https://') || hits < 1)).map(([id]) => id), 'nothing found');
  none(rows.filter(([id]) => JSON.stringify([...new Set(evidence[id].map(([, url]) => url))]) !== JSON.stringify(LOOKED[id]?.map((n) => LINKS[n]))).map(([id]) => id), 'the page shows other links than the evidence');
  assert.deepEqual(Object.keys(evidence).sort(), [...new Set([...rows.map(([id]) => id), ...IDEAS.map((i) => `idea/${i.id}`)])].sort());
  none(stops.filter((s) => !['plain', 'notes', 'fans'].includes(s.sure)).map((s) => s.id), 'how sure');
});

test('the elephant: every idea once, and each one meets the next at a record', () => {
  assert.deepEqual([...MENU].sort(), IDEAS.map((i) => i.id).sort());
  none(MENU.slice(1).filter((id, n) => !IDEA[id].stops.some((s) => IDEA[MENU[n]].stops.some((t) => t.on === s.on))), 'no shared record');
  assert.equal(BITES.length, FACTS.length + 2 * IDEAS.length + stops.length);
  assert.equal(TILES.length, BITES.length);
  none(twice(BITES.map((b) => b.id)), 'bites');
});

test('twelve tastes with three records each; "Nothing rude" keeps its word', () => {
  assert.equal(TASTES.length, 12);
  none(TASTES.filter((t) => t.trip.length !== 3 || twice(t.trip.map(([id]) => id)).length || t.trip.some(([id, why]) => !ALBUM[id] || !why)).map((t) => t.id));
  none(TASTES.flatMap((t) => t.trip.filter(([id, , song]) => song && !titles(id).includes(song)).map(([id, , song]) => `${t.id}/${id}: ${song}`)), 'a song that is not on the record');
  none(TASTES.find((t) => t.id === 'clean').trip.filter(([id]) => ALBUM[id].rude > 0).map(([id]) => id), 'rude words');
});

test('twelve guides; the green lamps are the records that at least five of them name', () => {
  assert.equal(GUIDES.length, 12);
  none(GUIDES.flatMap((g) => [...g.picks, ...g.later].filter((id) => !ALBUM[id]).map((id) => `${g.id}: ${id}`)));
  none(GUIDES.filter((g) => twice([...g.picks, ...g.later]).length || !g.url.startsWith('https://')).map((g) => g.id));
  assert.deepEqual(ALBUMS.map((a) => a.id).filter((id) => guideCount(id) >= GREEN_FROM).sort(), ['apostrophe', 'freak-out', 'hot-rats', 'joes-garage', 'one-size', 'over-nite', 'roxy']);
});

test('songs: every track has a name for its family, or none', () => {
  none(ALBUMS.filter((a) => !TRACKS[a.id]?.length).map((a) => a.id), 'records without tracks');
  none(Object.entries(TRACKS).flatMap(([id, list]) => list.filter(([title, key]) => !title || (key && !SONGS[key])).map(([title]) => `${id}: ${title}`)));
  assert.equal(Object.keys(SONGS).length, 420);
  none(Object.keys(PAGES.songs).filter((k) => !SONGS[k]), 'pages without a song');
  none(ALBUMS.filter((a) => !PAGES.albums[a.id]).map((a) => a.id), 'records without a page to look things up');
});

test('the people in Find: each on records of this map, and every hidden word belongs to something', () => {
  const people = Object.entries(PLAYERS);
  assert.ok(people.length > 100, `${people.length} people`);
  none(people.filter(([, on]) => !on.length || twice(on).length || on.some((id) => !ALBUM[id])).map(([name]) => name));
  none(people.filter(([, on]) => on.some((id, n) => n && ORDER[id] <= ORDER[on[n - 1]])).map(([name]) => name), 'in the order of the map');
  assert.ok(['Ruth Underwood', 'George Duke', 'Steve Vai', 'Terry Bozzio', 'Captain Beefheart'].every((name) => PLAYERS[name]?.length));
  none(Object.keys(ALSO.lines).filter((id) => !IDEA[id]), 'lines');
  none(Object.keys(ALSO.records).filter((id) => !ALBUM[id]), 'records');
  none(Object.keys(ALSO.players).filter((name) => !PLAYERS[name]), 'players');
  assert.deepEqual(Object.keys(ALSO.tastes).sort(), TASTES.map((t) => t.id).sort());
});
