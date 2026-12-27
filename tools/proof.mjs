// proof.mjs: looks up every claim on the map in the saved source pages.
//   ZAPPA_SOURCES=<folder> node tools/proof.mjs            writes docs/evidence.json (links and counts, never the texts)
//   ZAPPA_SOURCES=<folder> node tools/proof.mjs --check    only says what is missing
//   ZAPPA_SOURCES=<folder> node tools/proof.mjs --show dogs [--brief]   prints the places, for a person to compare
import { writeFileSync } from 'node:fs';
import { sourcesAt, sourcesRoot } from './lib/sources.mjs';
import { ALBUMS, ALBUM } from '../site/js/data/albums.js';
import { IDEAS } from '../site/js/data/ideas.js';
import { FACTS } from '../site/js/data/opening.js';

const root = sourcesRoot();
const S = sourcesAt(root);
const args = process.argv.slice(2);

// The text of the listed tracks, found by their exact titles in the record's track list
const tracksText = (key, songs) => {
  const ids = new Set(S.list(key).filter((t) => songs.includes(t.title)).map((t) => t.id));
  return S.parts(key).filter((p) => ids.has(p.id)).map((p) => p.text).join(' §§ ');
};

// 't|rx' the listed tracks on this album's page · 'a|rx' the whole album page · 'b|Key|rx' another album page
// 'n|Record|rx' the notes page of a record · 'g|Song|rx' a song page · 'w|Page|rx' the fan wiki · 'p|Page|rx' Wikipedia
const lookUp = (albumId, songs, claim) => {
  const [kind, ...rest] = claim.split('|');
  const key = albumId && ALBUM[albumId].key;
  const [page, rx] = kind === 't' || kind === 'a' ? [key, rest.join('|')] : [rest[0], rest.slice(1).join('|')];
  const src = kind === 't' ? { url: S.get.a(key).url, text: tracksText(key, songs) } : S.get[kind === 'b' ? 'a' : kind](page);
  const re = new RegExp(rx, 'gi');
  const hits = [...src.text.matchAll(re)];
  return { claim, url: src.url, hits: hits.length, first: hits.slice(0, 3).map((h) => src.text.slice(Math.max(0, h.index - 130), h.index + h[0].length + 130)) };
};

const rows = [
  ...ALBUMS.map((a) => ({ id: `album/${a.id}`, text: a.text, found: a.proof.map((c) => lookUp(a.id, [], c)) })),
  ...IDEAS.flatMap((i) => i.stops.map((s) => ({ id: `${i.id}/${s.on}`, text: s.text, found: s.proof.map((c) => lookUp(s.on, s.songs, c)) }))),
  ...IDEAS.filter((i) => i.proof).map((i) => ({ id: `idea/${i.id}`, text: i.intro, found: i.proof.map((c) => lookUp(null, [], c)) })),
  ...FACTS.filter((f) => !f.own).map((f) => ({ id: `opening/${f.id}`, text: f.text, found: (f.proof ?? []).map((c) => lookUp(null, [], c)) }))
];

const brief = args.includes('--brief');
const only = args[0] === '--show' ? args.slice(1).filter((x) => x !== '--brief') : null;
if (only) {
  rows.filter((r) => only.some((o) => r.id === o || r.id.startsWith(`${o}/`))).forEach((r) => {
    console.log(`\n■ ${r.id}\n  ${r.text}`);
    r.found.forEach((f) => { console.log(`  [${f.claim}] ${f.hits}`); f.first.slice(0, brief ? 1 : 3).forEach((x) => console.log(`     … ${brief ? x.slice(40, -30) : x}`)); });
  });
}
const bad = rows.flatMap((r) => (r.found.length ? r.found.filter((f) => !f.hits).map((f) => `${r.id}: nothing found for ${f.claim}`) : [`${r.id}: no source named`]));
if (!only) {
  bad.forEach((b) => console.log(b));
  console.log(`${rows.length} claims, ${rows.reduce((n, r) => n + r.found.length, 0)} look-ups, ${bad.length} not found`);
}
if (!args.length && !bad.length) {
  // An introduction without a look-up of its own only sums up its stops
  const rest = IDEAS.filter((i) => !i.proof).map((i) => [`idea/${i.id}`, 'its stops']);
  const out = Object.fromEntries([...rows.map((r) => [r.id, r.found.map((f) => [f.claim, f.url, f.hits])]), ...rest]);
  writeFileSync(new URL('../docs/evidence.json', import.meta.url), `{\n${Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
  // The same for the page: which addresses stand behind each card, without the search patterns
  const links = [...new Set(rows.flatMap((r) => r.found.map((f) => f.url)))].sort();
  const looked = rows.map((r) => [r.id, [...new Set(r.found.map((f) => links.indexOf(f.url)))]]);
  writeFileSync(new URL('../site/js/data/evidence.js', import.meta.url), `// Written by tools/proof.mjs. Do not edit by hand.\nexport const LINKS = ${JSON.stringify(links, null, 1)};\nexport const LOOKED = {\n${looked.map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n};\n`);
  console.log('docs/evidence.json and site/js/data/evidence.js written');
}
process.exitCode = bad.length ? 1 : 0;
