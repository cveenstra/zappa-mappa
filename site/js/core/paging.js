// Fits blocks into pages: heights in, lists of block numbers out. Nothing ever has to scroll.
//   leads: the blocks that are only a heading for the next one, so they never stand last on a page
import { chunk } from './text.js';

export const paginate = (heights, room, gap = 0, leads = new Set()) =>
  heights.reduce((pages, h, i) => {
    const last = pages.at(-1);
    const used = last.reduce((sum, k) => sum + heights[k] + gap, 0);
    if (!last.length || used + h <= room) return [...pages.slice(0, -1), [...last, i]];
    const keep = last.findLastIndex((k) => !leads.has(k)) + 1;               // the headings at the end move on with their block
    return keep && keep < last.length ? [...pages.slice(0, -1), last.slice(0, keep), [...last.slice(keep), i]] : [...pages, [i]];
  }, [[]]).filter((p) => p.length);
// The tallest thing that must stay together: a block, with the headings right above it
export const tallest = (heights, gap = 0, leads = new Set()) => heights.reduce(({ most, above }, h, i) => ({ most: Math.max(most, above + h), above: leads.has(i) ? above + h + gap : 0 }), { most: 0, above: 0 }).most;
// In a low card "One thing in common" may close a page: the next one opens with the thing
export const isLead = (html, room = Infinity) => /^<(h3|p class="label[ "])/.test(html) && !(room < LOW && html.startsWith('<p class="label tie"'));
// Short blocks of one kind may stand side by side when the card is wide enough: how many, for each kind and width
const SIDE_BY_SIDE = { small: [[900, 4], [600, 3], [330, 2]], main: [[900, 3], [460, 2]], tile: [[900, 6], [560, 4], [0, 2]], stop: [[900, 3], [600, 2]], track: [[900, 3], [560, 2]], vote: [[700, 2]] };
export const columnsFor = (kind, width) => SIDE_BY_SIDE[kind]?.find(([from]) => width >= from)?.[1] ?? 1;
// A label with chips behind it. A long list is cut into pieces that fit a low card; each piece says what it is.
//   wide: how much room one chip takes, about
export const chips = (label, list, { wide = 120, cls = '' } = {}) => ({ kind: 'chips', label, list, wide, cls });
// Two texts that belong together. In a low card each one is a block of its own, so they may stand on two pages.
export const pair = (first, second, cls = '') => ({ kind: 'pair', list: [first, second], cls });
const LOW = 420;
const chipRow = (b, list, n) => `<div class="chips ${b.cls}"><span class="label">${b.label}${n ? ' (more)' : ''}</span>${list.join('')}</div>`;
export const cutChips = (blocks, width, room) => blocks.flatMap((b) => {
  if (b.kind === 'pair') return (room < LOW ? b.list : [b.list.join('')]).map((html) => `<div class="${b.cls}">${html}</div>`);
  if (b.kind !== 'chips') return [b];
  const most = Math.max(2, Math.floor((room - 24) / 48) * Math.max(1, Math.floor(width / b.wide)));
  return chunk(b.list, most).map((list, n) => chipRow(b, list, n));
});
// Blocks are pieces of text, or { kind, html } if they may share a row with their neighbours. Out come rows of text.
export const inRows = (blocks, width) => {
  const rows = blocks.reduce((acc, b) => {
    const { kind = null, html = b } = typeof b === 'string' ? {} : b;
    const last = acc.at(-1);
    const join = kind && last?.kind === kind && last.list.length < columnsFor(kind, width);
    return join ? [...acc.slice(0, -1), { kind, list: [...last.list, html] }] : [...acc, { kind, list: [html] }];
  }, []);
  return rows.map(({ kind, list }) => (kind && columnsFor(kind, width) > 1 ? `<div class="row of-${kind} side${columnsFor(kind, width)}">${list.join('')}</div>` : list[0]));
};
