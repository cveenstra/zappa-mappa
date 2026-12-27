// Reads the saved copies of the public source pages. The copies are NOT part of this repository
// (they hold other people's texts); point ZAPPA_SOURCES at a folder that has them:
//   albums/www.donlope.net_fz_lyrics_<Album>.html   songs/ (donlope) …songs_<Song>.html
//   jawaka/wiki.killuglyradio.com_wiki_<Page>.html  wp/<Page>.html   notes/…notes_<Album>.html
//   urls.txt: the web addresses of these pages, one per line
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', lsquo: "'", rsquo: "'", ldquo: '"', rdquo: '"', eacute: 'é', egrave: 'è', agrave: 'à', aacute: 'á', auml: 'ä', ouml: 'ö', uuml: 'ü', szlig: 'ß', ccedil: 'ç', ntilde: 'ñ', oacute: 'ó', iacute: 'í', uacute: 'ú', acirc: 'â', ecirc: 'ê', ocirc: 'ô', omacr: 'ō', oslash: 'ø', aring: 'å', copy: '©', reg: '®', trade: '™', deg: '°', times: '×', frac14: '¼', frac12: '½', bull: '•' };
export const unescape = (s) => s.replace(/&(#x?[0-9a-f]+|[a-z0-9]+);/gi, (all, e) => (e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : NAMED[e] ?? NAMED[e.toLowerCase()] ?? all));
export const straight = (s) => s.replace(/[‘’‛′]/g, "'").replace(/[“”„]/g, '"').replace(/\s+/g, ' ').trim();
export const plain = (html) => straight(unescape(html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<br ?\/?>|<\/(p|li|h\d|tr|div|dd|dt|td)>/gi, ' / ').replace(/<[^>]+>/g, '')));

const DONLOPE = 'https://www.donlope.net/fz';
const under = (s) => s.replace(/[/%]/g, '_');
// A saved file is named after its address: every run of other characters became one _
const fileName = (url) => url.split('://')[1].replace(/[^A-Za-z0-9._-]+/g, '_').replace(/(\.html)?$/, '.html');
const inLink = (url) => url.replace(/'/g, '%27').replace(/"/g, '%22').replace(/!/g, '%21');

// One record (Francesco Zappa) has no words and no song pages: its list is "OPUS I / No. 1 1st Movement ANDANTE 3:28 / 2nd Movement …"
const calm = (s) => s.toLowerCase().replace(/(^|[\s])(?!di |con )([a-z])/g, (_, a, b) => a + b.toUpperCase());
const movements = (text) => text.replace(/ (OPUS [IV]+)(?= )/g, ' / $1').split(/(?: \/)+ /).map((l) => l.trim()).reduce(({ opus, no, out }, line) => {
  const o = /^OPUS ([IV]+)$/.exec(line);
  const m = /^(?:No\. (\d)\+? )?(\d(?:st|nd) Movement) ([A-Z ]+) (\d+:\d\d)$/.exec(line);
  if (o) return { opus: o[1], no, out };
  if (!m || !opus) return { opus, no, out };
  const n = m[1] ?? no;
  return { opus, no: n, out: [...out, { id: `${opus}-${n}-${m[2][0]}`, title: `Opus ${opus}: No. ${n}, ${m[2]} ${calm(m[3])}`, time: m[4] }] };
}, { opus: '', no: '', out: [] }).out;

// The folder: from the environment, or from the first line of .sources-path (not in the repository)
export const sourcesRoot = () => {
  const note = new URL('../../.sources-path', import.meta.url);
  const root = process.env.ZAPPA_SOURCES ?? (existsSync(note) ? readFileSync(note, 'utf8').trim() : '');
  if (!root || !existsSync(root)) throw new Error('Set ZAPPA_SOURCES to the folder with the saved pages.');
  return root;
};

export const sourcesAt = (root) => {
  const cache = new Map();
  const read = (p) => {
    if (!cache.has(p)) cache.set(p, existsSync(p) ? readFileSync(p, 'utf8') : null);
    return cache.get(p);
  };
  const album = (key) => read(join(root, 'albums', `www.donlope.net_fz_lyrics_${key}.html`));
  const addresses = new Map((read(join(root, 'urls.txt')) ?? '').split('\n').filter(Boolean).map((u) => [fileName(u), inLink(u)]));
  const address = (file, otherwise) => addresses.get(file) ?? otherwise;

  // The parts of an album page: one per track, as { id, title, text }
  const parts = (key) => {
    const h = album(key);
    if (!h) return [];
    const p = h.split(/<div class="track" id="([^"]+)">/).slice(1);
    return p.filter((_, i) => i % 2 === 0).map((id, i) => ({ id, title: plain((/<h3>([\s\S]*?)<\/h3>/.exec(p[i * 2 + 1]) ?? [, ''])[1]), text: plain(p[i * 2 + 1]) }));
  };
  // The track list: title and time as printed on the page
  const list = (key) => {
    const h = album(key);
    if (!h) return [];
    const head = h.split('<div class="track"', 1)[0];
    const rows = [...head.matchAll(/<li><a href="#([^"]+)">([\s\S]*?)<\/a>(?: ?<span class="author">([\s\S]*?)<\/span>)?(?: ?<span class="time">([\s\S]*?)<\/span>)?/g)];
    if (rows.length) return rows.map(([, id, t, , time]) => ({ id, title: plain(t), time: plain(time ?? '') }));
    if (!parts(key).length) return movements(plain(h));
    return parts(key).map(({ id, title }) => ({ id, title: title.replace(/^\d+\. (\[\d\d:\d\d\] )?/, '').replace(/ \d+:\d\d$/, ''), time: (/(\d+:\d\d)$/.exec(title) ?? [, ''])[1] }));
  };
  const get = {
    a: (key) => ({ url: address(`www.donlope.net_fz_lyrics_${key}.html`, `${DONLOPE}/lyrics/${key}.html`), text: plain(album(key) ?? '') }),
    g: (name) => ({ url: address(`www.donlope.net_fz_songs_${name}.html`, `${DONLOPE}/songs/${name}.html`), text: plain(read(join(root, 'donlope', `www.donlope.net_fz_songs_${name}.html`)) ?? '') }),
    n: (name) => ({ url: address(`www.donlope.net_fz_notes_${name}.html`, `${DONLOPE}/notes/${name}.html`), text: plain(read(join(root, 'notes', `www.donlope.net_fz_notes_${name}.html`)) ?? '') }),
    w: (page) => ({ url: address(`wiki.killuglyradio.com_wiki_${page}.html`, `https://wiki.killuglyradio.com/wiki/${page}`), text: plain(read(join(root, 'jawaka', `wiki.killuglyradio.com_wiki_${page}.html`)) ?? '') }),
    p: (page) => ({ url: `https://en.wikipedia.org/wiki/${page}`, text: plain(read(join(root, 'wp', `${under(page)}.html`)) ?? read(join(root, 'wp', `en.wikipedia.org_wiki_${page.replace(/[^\w.-]/g, '_')}.html`)) ?? '') })
  };
  return { parts, list, get };
};
