// The elephant, cut into bites: one small card after the other, and every card is tied to the one before.
import { FACTS } from '../data/opening.js';
import { IDEA } from '../data/ideas.js';
import { MENU } from '../data/elephant.js';
import { ALBUM, yearOf } from '../data/albums.js';
import { at } from './graph.js';
import { cap, count } from './text.js';

// "Three years later": from one stop of a line to the next
export const later = (from, to) => {
  const years = yearOf(to) - yearOf(from);
  if (ALBUM[from].date === ALBUM[to].date) return 'The same day';
  return years === 0 ? 'Later that year' : years === 1 ? 'A year later' : `${cap(count(years))} years later`;
};
// Where two lines meet: as late as possible on the first, so the ride is short
export const meeting = (a, b) => {
  const on = (id) => IDEA[id].stops.map((s) => s.on);
  return on(a).filter((x) => on(b).includes(x)).sort((p, q) => at(q) - at(p))[0] ?? null;
};

const opening = FACTS.map((f, i) => ({ id: `opening/${f.id}`, kind: 'opening', idea: null, n: i + 1, of: FACTS.length, title: f.title, text: f.text, proof: f.own ? null : `opening/${f.id}` }));
const chapter = (id, c) => {
  const idea = IDEA[id];
  const next = MENU[c + 1] ?? null;
  const change = next ? meeting(id, next) : null;
  const of = idea.stops.length;
  return [
    { id: `idea/${id}`, kind: 'intro', idea: id, n: 0, of, title: idea.ask, text: idea.intro, proof: `idea/${id}`, from: c ? { idea: MENU[c - 1], on: meeting(MENU[c - 1], id) } : null },
    ...idea.stops.map((s, i) => ({
      id: `${id}/${s.on}`, kind: 'stop', idea: id, on: s.on, n: i + 1, of, title: ALBUM[s.on].name, text: s.text, songs: s.songs, sure: s.sure, proof: `${id}/${s.on}`,
      link: i === 0 ? 'First stop' : i === of - 1 ? `Last stop, ${later(idea.stops[i - 1].on, s.on).toLowerCase()}` : later(idea.stops[i - 1].on, s.on)
    })),
    { id: `close/${id}`, kind: 'close', idea: id, n: of, of, title: 'End of the line', text: idea.close, next, change }
  ];
};
export const BITES = [...opening, ...MENU.flatMap(chapter)];
export const TOTAL = BITES.length;
const index = new Map(BITES.map((b, i) => [b.id, i]));
export const biteIndex = (id) => index.get(id) ?? -1;
export const isBite = (id) => index.has(id);
// Which chapter a bite belongs to: 0 is the opening
export const chapterOf = (b) => (b.idea ? MENU.indexOf(b.idea) + 1 : 0);
// Where a chapter goes on: its first bite not had yet, or its beginning when all are eaten
export const nextOf = (had, idea) => { const all = BITES.filter((b) => b.idea === idea); return all.find((b) => !had.has(b.id)) ?? all[0]; };
// The first bite not had yet, from here on, then from the start
export const nextOpen = (had, from = 0) => {
  const open = (i) => !had.has(BITES[i].id);
  const all = BITES.map((_, i) => i);
  return [...all.slice(from), ...all.slice(0, from)].find(open) ?? -1;
};
