// Small helpers for words. No page, no clock, no storage in this folder: values in, values out.
export const NAME = 'The Zappa Mappa';
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export const count = (n) => NUMBERS[n] ?? String(n);
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const plural = (n, one, many = `${one}s`) => `${count(n)} ${n === 1 ? one : many}`;
export const curly = (s) => s.replace(/(^|[\s(\[/])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[/“])'(?=\w)(?!N\b|n\b)/g, '$1‘').replace(/'/g, '’');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const longDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
export const clamp = (lo, x, hi) => Math.min(hi, Math.max(lo, x));
export const chunk = (list, n) => (list.length ? [list.slice(0, n), ...chunk(list.slice(n), n)] : []);
export const range = (n) => Array.from({ length: n }, (_, i) => i);
// The first sentence of a text, and the next one too if the first is only a word or two. The dot after "Mr." or "Vol." does not end one
const SHORTENED = /(?:^|\s)(?:Mr|Mrs|Dr|St|Sgt|Jr|Vol|No|L\.A|U\.S)\.$/;
export const firstSentence = (s, least = 30) => [...s.matchAll(/[.!?]+[”’]?(?=\s|$)/g)].map((m) => s.slice(0, m.index + m[0].length)).find((part) => part.length >= least && !SHORTENED.test(part)) ?? s;
// How many letters have to change to turn one word into the other
export const distance = (a, b) => [...b].reduce((row, y, j) => [...a].reduce((next, x, i) => [...next, Math.min(next[i] + 1, row[i + 1] + 1, row[i] + (x === y ? 0 : 1))], [j + 1]), range(a.length + 1)).at(-1);
export const listen = (song, by = 'Frank Zappa') => `https://www.youtube.com/results?search_query=${encodeURIComponent(`${by} ${song.replace(/\s*\((FZ|Live)[^)]*\)/g, '')}`)}`;
