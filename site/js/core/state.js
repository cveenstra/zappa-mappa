// What is kept on this device, and how it changes. Every function returns a new state.
import { ALBUM } from '../data/albums.js';
import { isBite, BITES } from './bites.js';

export const KEY = 'zappa-map.v1';        // from before the map had its name: with another word here everybody would lose the bites they have eaten
export const FRESH = Object.freeze({ v: 1, at: null, had: [], heard: [], theme: 'auto' });
const list = (x) => (Array.isArray(x) ? [...new Set(x.filter((s) => typeof s === 'string'))] : []);

// Whatever is found in the storage: keep what is still valid, drop the rest
export const readState = (text) => {
  try {
    const raw = JSON.parse(text);
    if (!raw || typeof raw !== 'object') return FRESH;
    return {
      v: 1,
      at: isBite(raw.at) ? raw.at : null,
      had: list(raw.had).filter(isBite),
      heard: list(raw.heard).filter((id) => Object.hasOwn(ALBUM, id)),
      theme: ['auto', 'light', 'dark'].includes(raw.theme) ? raw.theme : 'auto'
    };
  } catch { return FRESH; }
};
export const writeState = (s) => JSON.stringify(s);

export const arriveAt = (s, id) => (isBite(id) && s.at !== id ? { ...s, at: id } : s);
export const eat = (s, id) => (isBite(id) && !s.had.includes(id) ? { ...s, had: [...s.had, id] } : s);
export const toggleHeard = (s, id) => (!Object.hasOwn(ALBUM, id) ? s : { ...s, heard: s.heard.includes(id) ? s.heard.filter((x) => x !== id) : [...s.heard, id] });
export const setTheme = (s, theme) => ({ ...s, theme });
export const startOver = (s) => ({ ...FRESH, theme: s.theme });
// Two windows open at once: what the other one saved is the truth, but bites add up and each window keeps its own place.
// No bites at all means that somebody started over there.
export const merge = (mine, theirs) => ({ ...theirs, at: theirs.had.length ? mine.at : null, had: theirs.had.length ? [...new Set([...theirs.had, ...mine.had])] : [] });
export const share = (s) => s.had.length / BITES.length;
