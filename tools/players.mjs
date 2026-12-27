// players.mjs: writes site/js/data/players.js: who is listed as playing or singing on which stops (names only), for Find.
//   ZAPPA_SOURCES=<folder> node tools/players.mjs [--check]
import { readFileSync, writeFileSync } from 'node:fs';
import { sourcesAt, sourcesRoot } from './lib/sources.mjs';
import { ALBUMS } from '../site/js/data/albums.js';

const S = sourcesAt(sourcesRoot());
// "Ruth Underwood—percussion": two to four capitalized words, then the dash that stands before the instrument
const NAME = /(?:^|[/,:(;] ?|\band |\bwith )((?:["“]?[A-Z][\w.'’é-]+["”]? ){1,3}[A-Z][\w.'’é-]+)—/g;
const PLACES = new Set(['Fillmore East', 'Fillmore West', 'Frank Zappa', 'The Mothers', 'Ensemble Modern', 'Royal Albert Hall']);
// People with one record here that others will look for
const GUESTS = ['Ringo Starr', 'Jack Bruce', 'Eddie Jobson', 'Dale Bozzio'];
const found = ALBUMS.reduce((m, a) => {
  const names = new Set([...S.get.a(a.key).text.matchAll(NAME)].map(([, n]) => n.replace(/[“”]/g, '"').trim()).filter((n) => !PLACES.has(n)));
  return [...names].reduce((acc, n) => acc.set(n, [...(acc.get(n) ?? []), a.id]), m);
}, new Map());
const rows = [...found].filter(([n, on]) => on.length > 1 || GUESTS.includes(n)).sort(([p], [q]) => (p < q ? -1 : 1));

const text = `// Written by tools/players.mjs from the line-ups on donlope.net. Names only. Do not edit by hand.
// PLAYERS: name -> the stops where this name stands in front of an instrument or a voice
export const PLAYERS = {
${rows.map(([n, on]) => `  ${JSON.stringify(n)}: ${JSON.stringify(on)}`).join(',\n')}
};
`;
const out = new URL('../site/js/data/players.js', import.meta.url);
if (process.argv.includes('--check')) {
  const same = readFileSync(out, 'utf8') === text;
  console.log(same ? 'players.js is up to date' : 'players.js differs: run node tools/players.mjs');
  process.exitCode = same ? 0 : 1;
} else {
  writeFileSync(out, text);
  console.log(`${rows.length} people written`);
}
