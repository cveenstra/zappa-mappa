// Looks through records, ideas, songs, people and the texts of the stops.
import { ALBUMS } from '../data/albums.js';
import { IDEAS } from '../data/ideas.js';
import { SONGS } from '../data/tracks.js';
import { TASTES } from '../data/tastes.js';
import { PLAYERS } from '../data/players.js';
import { ALSO } from '../data/also.js';
import { songAt } from './graph.js';
import { distance } from './text.js';

// The way people type: no accents, no signs, and dancing is the same as dancin'
export const plainly = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'‘"“”.,!?()…]/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/\b(\w{3,})ing\b/g, '$1in').trim();
const tight = (s) => s.replaceAll(' ', '');
const LITTLE = new Set(['a', 'an', 'and', 'at', 'for', 'in', 'of', 'on', 'the', 'to']);

const songs = Object.entries(SONGS).map(([key, name]) => ({ key, name, words: plainly(name) }));
const stops = IDEAS.flatMap((i) => i.stops.map((s) => ({ idea: i, on: s.on, words: plainly(`${s.text} ${s.songs.join(' ')}`) })));
const albums = ALBUMS.map((a) => ({ a, names: [plainly(a.title), plainly(a.name)], words: plainly(`${a.title} ${a.name}`), also: plainly(`${a.sort} ${ALSO.records[a.id] ?? ''}`), more: plainly(`${a.tag} ${a.text} ${a.date.slice(0, 4)} ${a.by}`) }));
const ideas = IDEAS.map((i) => ({ i, words: plainly(`${i.name} ${i.short}`), also: plainly(ALSO.lines[i.id] ?? ''), more: plainly(`${i.ask} ${i.intro} ${i.close}`) }));
const people = Object.entries(PLAYERS).map(([name, on]) => ({ name, on, words: plainly(`${name} ${ALSO.players[name] ?? ''}`) }));
const doors = [
  ...ALSO.doors.map((d) => ({ ...d, words: plainly(`${d.name} ${d.words}`) })),
  ...TASTES.map((x) => ({ go: ['start', x.id], name: x.name, what: 'three records to start with', words: plainly(`${x.name} ${ALSO.tastes[x.id] ?? ''}`) }))
];

// 3: starts with it · 2: a word starts with it · 1: somewhere inside
const score = (words, q) => (words.startsWith(q) ? 3 : ` ${words}`.includes(` ${q}`) ? 2 : q.length > 2 && words.includes(q) ? 1 : 0);
const lookFor = (q) => {
  const typed = q.split(' ');
  const big = typed.filter((w) => !LITTLE.has(w));
  const every = big.length ? big : typed;
  const best = (words) => score(words, q) || (typed.length > 1 && every.every((w) => score(words, w)) ? 1 : 0);
  const named = (words) => best(words) || (tight(q).length > 4 && tight(words).includes(tight(q)) ? 1 : 0);      // doowop, stinkfoot, creamcheese
  // the words nobody sees: a whole word counts more than the beginning of one
  const hinted = (words, full, part) => (q.length < 3 ? 0 : every.every((w) => ` ${words} `.includes(` ${w} `)) ? full : every.every((w) => ` ${words}`.includes(` ${w}`)) ? part : 0);
  const rows = [
    ...doors.map((d) => ({ kind: 'door', id: d.go.join('/'), name: d.name, what: d.what, go: d.go, points: hinted(d.words, 17, 0) })),
    ...ideas.map(({ i, words, also, more }) => ({ kind: 'line', id: i.id, name: i.name, points: named(words) * 10 + hinted(also, 15, 8) + (best(more) ? 3 : 0) + (named(words) && i.main ? 2 : 0) })),
    ...albums.map(({ a, names, also, more }) => ({ kind: 'stop', id: a.id, name: a.name, points: Math.max(...names.map(named)) * 10 + hinted(also, 9, 5) + (best(more) ? 2 : 0) })),
    ...songs.map((s) => ({ kind: 'tune', id: s.key, name: s.name, points: named(s.words) * 10 - 4 + Math.min(3, songAt(s.key).length / 4) })).filter((r) => r.points > 3),
    ...people.filter((p) => q.length > 2 && hinted(p.words, 1, q.length > 3 ? 1 : 0)).flatMap((p) => p.on.map((id, n) => ({ kind: 'with', id, name: p.name, points: 14 - n / 100 }))),
    ...stops.map((s) => ({ kind: 'place', id: s.idea.id, on: s.on, name: s.idea.name, points: best(s.words) ? 1 + best(s.words) / 4 : 0 }))
  ];
  // one row for a record with several people of that name on it
  const once = new Map(rows.filter((r) => r.points > 0).map((r) => [`${r.kind}/${r.id}/${r.on ?? ''}`, r]).reverse());
  return [...once.values()].sort((p, r) => r.points - p.points || (p.name < r.name ? -1 : p.name > r.name ? 1 : 0));
};

// Nothing found? Then the words are changed into similar ones that stand on the map: cosmic debris, zombie woof
// They are compared by their sound, and a word from a name may be further off than one from a text.
const sound = (w) => w.replace(/ph/g, 'f').replace(/ck|k/g, 'c').replace(/z/g, 's').replace(/ie\b|y\b/g, 'i').replace(/(.)\1/g, '$1');
const swapped = (a, b) => a.length === b.length && [...a].sort().join('') === [...b].sort().join('');
const listed = (list, name) => list.flatMap((words) => words.split(' ')).filter((w) => w.length > 2).map((w) => [w, { w, s: sound(w), name }]);
const known = [...new Map([...listed([...albums, ...ideas].map((x) => `${x.also} ${x.more}`), false), ...listed([...songs, ...people, ...albums, ...ideas].map((x) => x.words), true)]).values()];
const similar = (w) => {
  const s = sound(w);
  const long = Math.min(w.length, s.length);
  const most = (name) => (long < 4 ? -1 : long > (name ? 4 : 6) ? 2 : 1);
  const others = known.filter((k) => k.w !== w && Math.abs(k.s.length - s.length) <= most(k.name)).map((k) => ({ k: k.w, name: k.name, d: swapped(k.s, s) ? Math.min(1, distance(k.s, s)) : distance(k.s, s) })).filter((x) => x.d <= most(x.name));
  return [{ k: w, d: 0, own: true }, ...others.sort((p, q) => p.d - q.d || Number(q.name) - Number(p.name)).slice(0, 5)];
};
// What was probably meant, or null when the words were fine or mean nothing here
export const meant = (text) => {
  const q = plainly(text);
  if (q.length < 4 || q.length > 40 || lookFor(q).length) return null;
  const ways = q.split(' ').slice(0, 4).map(similar).reduce((all, list) => all.flatMap((a) => list.map((x) => ({ words: [...a.words, x.k], d: a.d + x.d, own: a.own && Boolean(x.own) }))), [{ words: [], d: 0, own: true }]);
  return ways.filter((x) => !x.own).sort((p, r) => p.d - r.d).slice(0, 40).map((x) => x.words.join(' ')).find((x) => lookFor(x).length) ?? null;
};
export const search = (text) => {
  const q = plainly(text);
  return q.length < 2 ? [] : lookFor(meant(text) ?? q);
};
