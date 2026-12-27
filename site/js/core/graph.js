// Who meets whom: albums, ideas and songs, and the ways between them.
import { ALBUMS, ALBUM } from '../data/albums.js';
import { IDEAS, IDEA, LANES } from '../data/ideas.js';
import { TRACKS, SONGS } from '../data/tracks.js';
import { distance } from './text.js';

const group = (pairs) => pairs.reduce((m, [k, v]) => m.set(k, [...(m.get(k) ?? []), v]), new Map());
export const IDS = ALBUMS.map((a) => a.id);
const place = Object.fromEntries(IDS.map((id, i) => [id, i]));
export const at = (id) => place[id];

// The ideas that stop at a record: the eight lines first, in the order of their lanes
const rank = (i) => (LANES.includes(i.id) ? LANES.indexOf(i.id) : 100 + IDEAS.indexOf(i));
const onAlbum = group(IDEAS.flatMap((i) => i.stops.map((s) => [s.on, i])));
export const ideasAt = (id) => [...(onAlbum.get(id) ?? [])].sort((p, q) => rank(p) - rank(q));
export const stopOf = (ideaId, albumId) => IDEA[ideaId]?.stops.find((s) => s.on === albumId) ?? null;

// The same song on several records. On one record it counts once, under its first title there.
const songPlaces = group(IDS.flatMap((id) => [...new Map((TRACKS[id] ?? []).filter(([, key]) => key).map(([title, key]) => [key, title]).reverse())].map(([key, title]) => [key, { on: id, title }])));
export const songAt = (key) => songPlaces.get(key) ?? [];
export const isSong = (key) => Object.hasOwn(SONGS, key);
export const songName = (key) => SONGS[key] ?? key;
export const families = Object.keys(SONGS).filter((k) => songAt(k).length > 1).sort((p, q) => songAt(q).length - songAt(p).length || (songName(p) < songName(q) ? -1 : 1));
// Songs of a record that also live elsewhere, the most travelled first
export const travellers = (id) => [...new Set((TRACKS[id] ?? []).map(([, key]) => key).filter((k) => k && songAt(k).length > 1))].sort((p, q) => songAt(q).length - songAt(p).length || (songName(p) < songName(q) ? -1 : 1));
// The ideas a song belongs to: every line with a stop that names it, as { idea, on }
const keyOf = (on, title) => (TRACKS[on] ?? []).find(([name]) => name === title)?.[1] || null;
const songIdeas = group(IDEAS.flatMap((idea) => idea.stops.flatMap((s) => s.songs.map((title) => keyOf(s.on, title)).filter(Boolean).map((key) => [key, { idea, on: s.on }]))));
export const ideasOf = (key) => [...new Map([...(songIdeas.get(key) ?? [])].reverse().map((x) => [x.idea.id, x])).values()].sort((p, q) => rank(p.idea) - rank(q.idea));
// Another name, or only another spelling?
const bare = (s) => s.normalize('NFD').toLowerCase().replace(/\(.*?\)|^the |[^a-z0-9]+/g, '');
export const isDisguised = (key, title) => { const [x, y] = [bare(songName(key)), bare(title)]; return !(x.includes(y) || y.includes(x)) && distance(x, y) > 0.19 * Math.max(x.length, y.length); };

// What two records have in common
export const shared = (a, b) => ({
  ideas: ideasAt(a).filter((i) => stopOf(i.id, b)),
  songs: travellers(a).filter((k) => songAt(k).some((s) => s.on === b))
});
const near = (() => {
  const memo = new Map();
  return (id) => {
    if (!memo.has(id)) memo.set(id, IDS.filter((o) => o !== id && (shared(id, o).ideas.length || shared(id, o).songs.length)));
    return memo.get(id);
  };
})();
export const neighbours = near;
// The shortest chain of records from a to b; among equals the one with the strongest links
const strength = (a, b) => { const { ideas, songs } = shared(a, b); return ideas.length * 2 + songs.length; };
export const wayBetween = (a, b) => {
  if (!ALBUM[a] || !ALBUM[b]) return null;
  if (a === b) return [a];
  const grow = (paths, seen) => {
    const done = paths.filter((p) => near(p.at(-1)).includes(b)).sort((p, q) => strength(q.at(-1), b) - strength(p.at(-1), b));
    if (done.length) return [...done[0], b];
    const next = new Map();
    paths.forEach((p) => near(p.at(-1)).filter((o) => !seen.has(o)).forEach((o) => {
      const s = strength(p.at(-1), o);
      if (!next.has(o) || next.get(o).s < s) next.set(o, { s, path: [...p, o] });
    }));
    return next.size ? grow([...next.values()].map((x) => x.path), new Set([...seen, ...next.keys()])) : null;
  };
  return grow([[a]], new Set([a]));
};

// After the records somebody knows: the ones with most to recognise, easy ones first
export const nextFor = (heard, easy, n = 3) => {
  const known = heard.filter((id) => ALBUM[id]);
  if (!known.length) return [];
  return IDS.filter((id) => !known.includes(id))
    .map((id) => ({ id, points: known.reduce((sum, k) => sum + Math.min(6, strength(k, id)), 0) / known.length + easy(id) }))
    .sort((p, q) => q.points - p.points || at(p.id) - at(q.id)).slice(0, n).map((x) => x.id);
};
export const albumCount = ALBUMS.length;
