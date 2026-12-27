import { ORDER } from './albums.js';
import { LINES } from './lines.js';
import { LINES_B } from './lines-b.js';
import { EXTRAS } from './extras.js';

// Stops in the order of the map, whatever order they are told in here
const withKind = (list, main) => list.map((i) => ({ ...i, main, stops: [...i.stops].sort((p, q) => ORDER[p.on] - ORDER[q.on]) }));
export const IDEAS = [...withKind([...LINES, ...LINES_B], true), ...withKind(EXTRAS, false)];
export const IDEA = Object.freeze(Object.fromEntries(IDEAS.map((i) => [i.id, i])));
export const MAIN = IDEAS.filter((i) => i.main);
export const SMALL = IDEAS.filter((i) => !i.main);
// The eight lines side by side, from left to right. Colors belong to the line (style.css: --l-<id>) and were ordered with a color checker.
export const LANES = ['doowop', 'dogs', 'composer', 'control', 'tunes', 'sofas', 'preachers', 'monsters'];
