// tracks.mjs: writes site/js/data/tracks.js, the track titles of every stop (titles only), and which titles are the same song.
//   ZAPPA_SOURCES=<folder> node tools/tracks.mjs [--check]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { plain, sourcesAt, sourcesRoot, unescape } from './lib/sources.mjs';
import { ALBUMS } from '../site/js/data/albums.js';

const root = sourcesRoot();
const S = sourcesAt(root);
// The saved files have every character that is not a letter, digit or - replaced by _ ; compare without the _
const bareKey = (k) => unescape(decodeURIComponent(k)).replace(/[^A-Za-z0-9-]/g, '');
const keys = Object.fromEntries(ALBUMS.map((a) => [bareKey(a.key), a.id]));

// A song page links to every place where the song appears: lyrics/<Album>.html#<track>
const songs = readdirSync(join(root, 'donlope')).filter((f) => f.includes('_songs_')).sort().map((f) => {
  const h = readFileSync(join(root, 'donlope', f), 'utf8');
  const title = plain((/<h1>([\s\S]*?)<\/h1>/.exec(h) ?? /<title>([\s\S]*?)<\/title>/.exec(h) ?? [, f])[1]);
  // only the list of albums at the top of the page, not links inside the comments
  const from = Math.max(0, h.indexOf('FZ album(s)'));
  const ends = ['Tour(s) on which', '>Comments<'].map((w) => h.indexOf(w, from)).filter((i) => i > 0);
  const top = h.slice(from, ends.length ? Math.min(...ends) : undefined);
  const at = [...top.matchAll(/href="\.\.\/lyrics\/([^"#]+)\.html#([^"]+)"/g)].map(([, k, id]) => `${keys[bareKey(k)]}#${id}`).filter((x) => !x.startsWith('undefined'));
  return { file: f.replace(/^.*_songs_|\.html$/g, ''), title, at: [...new Set(at)] };
});

// A medley is listed on several song pages: take the song whose name is closest to the title of the track
const words = (s) => s.toLowerCase().replace(/\(.*?\)|part (one|two)|[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
const tight = (s) => words(s).join('');
const near = (a, b) => {
  if (tight(a) === tight(b)) return 2;
  const [x, y] = [new Set(words(a)), new Set(words(b))];
  const both = [...x].filter((w) => y.has(w)).length;
  return both / Math.max(1, x.size + y.size - both);
};
const claims = songs.flatMap((s) => s.at.map((x) => [x, s])).reduce((m, [x, s]) => m.set(x, [...(m.get(x) ?? []), s]), new Map());
const songOf = (place, title) => {
  const best = (claims.get(place) ?? []).map((s) => [near(title, s.title), s.file]).sort((p, q) => q[0] - p[0] || (p[1] < q[1] ? -1 : 1))[0];
  return !best ? '' : best[0] > 0 || claims.get(place).length === 1 ? best[1] : '';
};
const lists = Object.fromEntries(ALBUMS.map((a) => [a.id, S.list(a.key).map((t) => [t.title, songOf(`${a.id}#${t.id}`, t.title)])]));
const used = new Set(Object.values(lists).flatMap((l) => l.map(([, s]) => s)).filter(Boolean));
const names = Object.fromEntries(songs.filter((s) => used.has(s.file)).map((s) => [s.file, s.title]));

const tail = (url) => url.replace(/^.*\/fz\/[a-z]+\//, '').replace(/\.html$/, '');
const pages = {
  albums: Object.fromEntries(ALBUMS.map((a) => [a.id, tail(S.get.a(a.key).url)])),
  songs: Object.fromEntries(Object.keys(names).map((k) => [k, tail(S.get.g(k).url)]).filter(([k, t]) => k !== t))
};

const text = `// Written by tools/tracks.mjs from the track lists on donlope.net. Titles only. Do not edit by hand.
// TRACKS: stop -> [title on that record, song key]; SONGS: song key -> usual title
export const TRACKS = {
${Object.entries(lists).map(([id, l]) => `  ${JSON.stringify(id)}: ${JSON.stringify(l)}`).join(',\n')}
};
export const SONGS = ${JSON.stringify(names, null, 1)};
// PAGES: the page of each record (lyrics/…) and of each song (songs/…, only where it is not simply the song key) on donlope.net/fz
export const PAGES = ${JSON.stringify(pages, null, 1)};
`;
const out = new URL('../site/js/data/tracks.js', import.meta.url);
if (process.argv.includes('--check')) {
  const same = readFileSync(out, 'utf8') === text;
  console.log(same ? 'tracks.js is up to date' : 'tracks.js differs: run tools/tracks.mjs');
  process.exitCode = same ? 0 : 1;
} else {
  writeFileSync(out, text);
  console.log(`${Object.values(lists).flat().length} tracks, ${used.size} songs known by name, ${Object.values(lists).flat().filter(([, s]) => !s).length} tracks without a song page`);
}
