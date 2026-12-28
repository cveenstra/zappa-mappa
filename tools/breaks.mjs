// Breaks the map on purpose, one place at a time, in a copy. Each time the named check must notice.
//   node tools/breaks.mjs [--only=<words>]
//   node tools/breaks.mjs --places          only looks whether every place to break is still there (a second)
import { cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { availableParallelism, tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const facts = ['--test', 'test/facts.test.mjs'], core = ['--test', 'test/core.test.mjs'], views = ['--test', 'test/views.test.mjs'], files = ['--test', 'test/files.test.mjs'];
const trip = (only) => ['tools/trip.mjs', `--only=${only}`];
const walk = (size, only) => ['tools/walk.mjs', '--quick', `--size=${size}`, ...(only ? [`--only=${only}`] : [])];

// what is broken, the file, the words there, the words instead, who has to notice
const BREAKS = [
  ['a song that is not on the record', 'site/js/data/lines.js', "'Cheepnis'", "'Cheepniss'", facts],
  ['a record in the wrong place', 'site/js/data/albums.js', "'1966-06-27'", "'1976-06-27'", facts],
  ['a claim that nobody looked up', 'site/js/data/lines.js', "'t|rhinestone'", "'t|rhinestones'", facts],
  ['a line left out of the bites', 'site/js/data/elephant.js', "'tweezers', ", '', facts],
  ['a change of line without a shared record', 'site/js/data/elephant.js', "'dogs', 'snow',", "'snow', 'dogs', 'computer',", facts],
  ['a rude record under "Nothing rude"', 'site/js/data/tastes.js', "['wazoo', 'Horns", "['joes-garage', 'Horns", facts],
  ['green lamps for everybody', 'site/js/data/guides.js', 'GREEN_FROM = 5', 'GREEN_FROM = 3', facts],
  ['a first song from another record', 'site/js/data/albums.js', "'Trouble Every Day'", "'Montana'", facts],
  ['pages that are too full', 'site/js/core/paging.js', 'used + h <= room', 'used + h <= room + 40', core],
  ['headings left behind', 'site/js/core/paging.js', 'return keep && keep < last.length', 'return keep > 99', core],
  ['lost chips', 'site/js/core/paging.js', 'chunk(b.list, most).map', 'chunk(b.list, most).slice(0, 1).map', core],
  ['pieces that do not say "(more)"', 'site/js/core/paging.js', "' (more)'", "''", core],
  ['names on the map that touch', 'site/js/core/layout.js', 'const NAME_GAP = 4', 'const NAME_GAP = -30', core],
  ['rows too thin for a finger', 'site/js/core/layout.js', 'touch ? 36 : 25', 'touch ? 24 : 25', core],
  ['lines that never end', 'site/js/core/layout.js', 'const ends = col.items.includes(last)', 'const ends = false', core],
  ['no named signs', 'site/js/core/layout.js', "p.head ? 60 -", "p.head ? -60 -", core],
  ['records that do not find each other', 'site/js/core/graph.js', 'shared(id, o).ideas.length || shared', 'shared(id, o).ideas.length && shared', core],
  ['every spelling is another name', 'site/js/core/graph.js', '> 0.19 *', '> 0 *', core],
  ['songs without their lines', 'site/js/core/graph.js', '.map((x) => [x.idea.id, x])', '.map((x) => [x.on, x])', core],
  ['a wrong "a year later"', 'site/js/core/bites.js', 'years === 1', 'years === 2', core],
  ['a change of line too early', 'site/js/core/bites.js', 'at(q) - at(p)', 'at(p) - at(q)', core],
  ['the next bite is one that was eaten', 'site/js/core/bites.js', '!had.has(BITES[i].id)', 'had.has(BITES[i].id)', core],
  ['bites of the other window are lost', 'site/js/core/state.js', '[...theirs.had, ...mine.had]', 'theirs.had', core],
  ['junk in the storage is believed', 'site/js/core/state.js', 'list(raw.had).filter(isBite)', 'list(raw.had)', core],
  ['starting over changes the colors', 'site/js/core/state.js', '({ ...FRESH, theme: s.theme })', '({ ...FRESH })', core],
  ['a bite counts twice', 'site/js/core/state.js', 'isBite(id) && !s.had.includes(id)', 'isBite(id)', core],
  ['Find stumbles over accents', 'site/js/core/search.js', "normalize('NFD')", "normalize('NFC')", core],
  ['Find answers to one letter', 'site/js/core/search.js', 'q.length < 2', 'q.length < 1', core],
  ['a broken address stops everything', 'site/js/core/route.js', 'try { return decodeURIComponent(x); } catch { return x; }', 'return decodeURIComponent(x);', core],
  ['quotes are not made safe', 'site/js/core/text.js', `'"': '&quot;', `, '', core],
  ['a taste with a song from another record', 'site/js/data/tastes.js', "'The Grand Wazoo']", "'Montana']", facts],
  ['"five years later", but after what?', 'site/js/data/lines.js', 'The tune that opens this show in 1974 will come back', 'The tune that opens this show will come back', facts],
  ['a player on a record that is not here', 'site/js/data/players.js', '"George Duke": ["', '"George Duke": ["nowhere", "', facts],
  ['a hidden word for a line that is not here', 'site/js/data/also.js', '    dogs: ', '    cats: ', facts],
  ['a first sentence of two words', 'site/js/core/text.js', 'part.length >= least && ', '', core],
  ['a sentence that ends at "Mr."', 'site/js/core/text.js', ' && !SHORTENED.test(part)', '', core],
  ['a heading that is too much for its page', 'site/js/core/paging.js', 'above: leads.has(i) ? above + h + gap : 0', 'above: 0', core],
  ['"in common" and the thing in one piece, however low the card', 'site/js/core/paging.js', '!(room < LOW && ', '!(room < 0 && ', core],
  ['two texts in one piece on a low card', 'site/js/core/paging.js', '(room < LOW ?', '(room < 0 ?', core],
  ['a heading that nobody knows as one', 'site/js/core/paging.js', 'class="label[ "]', 'class="label"', core],
  ['a chapter always starts at its beginning', 'site/js/core/bites.js', 'all.find((b) => !had.has(b.id)) ?? all[0]', 'all[0]', core],
  ['Find knows no people', 'site/js/core/search.js', '...people.filter(', '...[].filter(', core],
  ['Find knows no pages', 'site/js/core/search.js', '...doors.map((d) =>', '...[].map((d) =>', core],
  ['Find does not forgive a slip', 'site/js/core/search.js', 'lookFor(meant(text) ?? q)', 'lookFor(q)', core],
  ['Find changes words that were fine', 'site/js/core/search.js', ' || lookFor(q).length) return null', ') return null', core],
  ['Find is too generous', 'site/js/core/search.js', "long > (name ? 4 : 6) ? 2 : 1", "long > (name ? 4 : 6) ? 4 : 3", core],
  ['Find does not know the hidden words', 'site/js/core/search.js', 'hinted(also, 15, 8)', '0', core],
  ['a record twice for two people of one name', 'site/js/core/search.js', '`${r.kind}/${r.id}/${r.on ?? \'\'}`', '`${r.kind}/${r.id}/${r.on ?? r.name}`', core],
  ['a record is only found by its long name', 'site/js/core/search.js', 'Math.max(...names.map(named))', 'named(names[0])', core],
  ['the welcome forgets the line', 'site/js/ui/full.js', '`Go on: ${t(line)}`', "'Go on eating'", views],
  ['the welcome shows the number of the bite', 'site/js/ui/full.js', '<small>${had} of ${TOTAL} bites eaten', '<small>${i + 1} of ${TOTAL} bites eaten', views],
  ['the menu forgets where a line was left', 'site/js/ui/full.js', 'const open = (idea) => biteHref(nextOf(had, idea));', 'const open = (idea) => biteHref(nextOf(new Set(), idea));', views],
  ['three songs where the text says four', 'site/js/ui/full.js', 'b.songs.slice(0, 4)', 'b.songs.slice(0, 3)', views],
  ['nobody says that YouTube opens', 'site/js/ui/cards.js', ' <small>(opens YouTube)</small>', '', views],
  ['two records, one sentence', 'site/js/ui/cards.js', 'part(i, b), \'tie why\')', '\'\', \'tie why\')', views],
  ['the most common idea comes first', 'site/js/ui/cards.js', 'p.stops.length - q.stops.length)', 'q.stops.length - p.stops.length)', views],
  ['a step without its reason', 'site/js/ui/cards.js', "...(n < way.length - 1 ? tie(", "...(n < way.length - 2 ? tie(", views],
  ['the tag leads to the top of About', 'site/js/ui/cards.js', `href="\${to('about', 'sure')}"`, `href="\${to('about')}"`, views],
  ['Find does not say that it guessed', 'site/js/ui/cards.js', 'rows.length && meant(q) ?', 'false ?', views],
  ['a button into nowhere', 'site/js/ui/cards.js', "to('stop', id, 'songs')", "to('stop', id, 'tracks')", views],
  ['nonsense opens the track list', 'site/js/ui/views.js', "      if (b && b !== 'songs') return { go: to('stop', a) };\n", '', views],
  ['what is typed becomes part of the page', 'site/js/ui/cards.js', 'called “${esc(q.trim())}”', 'called “${q.trim()}”', views],
  ['links outside take the map away', 'site/js/ui/cards.js', `<a class="play" href="\${esc(listen(song, by))}" target="_blank"`, `<a class="play" href="\${esc(listen(song, by))}"`, views],
  ['the next bite skips one', 'site/js/ui/full.js', 'BITES[i + 1]', 'BITES[i + 2]', views],
  ['a song that nobody can reach', 'site/js/ui/cards.js', 'TRACKS[id].map((x) => row', 'TRACKS[id].slice(1).map((x) => row', views],
  ['an unknown word on a card', 'site/js/ui/cards.js', 'esc(SURE[sure].name)', 'esc(SURE[sure].nam)', views],
  ['the offline copy is old', 'site/style.css', '--paper: #fdf0f3', '--paper: #fdf0f4', files],
  ['two kinds of dark', 'site/style.css', ':root[data-theme="dark"] {\n    color-scheme: dark;', ':root[data-theme="dark"] {', files],
  ['a wrong number in the README', 'README.md', 'in 457 small bites', 'in 456 small bites', files],
  ['a wrong number in the page head', 'site/index.html', '62 stops', '61 stops', files],
  ['another name in the tab', 'site/index.html', '<title>The Zappa Mappa</title>', '<title>Zappa Mappa</title>', files],
  ['the old name on the start screen', 'site/js/ui/full.js', '<h1>${NAME}</h1>', `<h1>The ${'Zappa'} Map</h1>`, files],
  ['the old name under the icon', 'site/manifest.webmanifest', '"short_name": "Zappa Mappa"', '"short_name": "Zappa Map"', files],
  ['progress is looked for under a new word', 'site/js/core/state.js', "KEY = 'zappa-map.v1'", "KEY = 'zappa-mappa.v1'", files],
  ['shared links lead to the old address', 'site/index.html', 'og:url" content="https://cveenstra.github.io/zappa-mappa/', 'og:url" content="https://cveenstra.github.io/zappa-map/', files],
  ['an old icon', 'site/icons/icon.svg', '<svg', '<svg ', files],
  ['a path of this computer', 'README.md', 'Then open the address', `${'/Us'}${'ers'}/somebody/map. Then open the address`, files],
  ['British spelling', 'site/js/data/opening.js', 'color', 'colour', files],
  ['more than the map goes online', '.github/workflows/pages.yml', 'path: site\n', 'path: .\n', files],
  ['progress is not saved', 'site/js/app.js', 'state = next; store.set(state);', 'state = next;', trip('come back later')],
  ['a tap on the card does nothing', 'site/js/app.js', 'go(bite.dataset.next)', 'void 0', trip('come back later')],
  ['swipes go the wrong way', 'site/js/app.js', "press(dx < 0 ? 'next' : 'back')", "press(dx < 0 ? 'back' : 'next')", trip('come back later')],
  ['no way back with the keys', 'site/js/app.js', "if (e.key === 'ArrowLeft' && press('back'))", "if (e.key === 'Left' && press('back'))", trip('with the keys')],
  ['a fast key finds the old bite', 'site/js/app.js', 'const go = (hash) => { location.hash = hash; render(); };', 'const go = (hash) => { setTimeout(() => { location.hash = hash; }, 6000); };', trip('with the keys')],
  ['the other window hears nothing', 'site/js/app.js', "if (e.key === KEY) catchUp();", '', trip('two windows')],
  ['the other window eats again', 'site/js/app.js', 'if (!state.had.length && isBite(parseRoute(location.hash))) go(to()); else render();', 'render();', trip('two windows')],
  ['the offline copy forgets the drawing', 'site/sw.js', "'style.css', ", '', trip('without a signal')],
  ['a private window stops the map', 'site/js/app.js', 'try { return localStorage.getItem(KEY); } catch { return null; }', 'return localStorage.getItem(KEY);', trip('keeps nothing')],
  ['the map opens at the wrong page', 'site/js/app.js', '(first ? L.pageOf(place(first)) : 0)', '0', trip('map on a phone')],
  ['turning the phone changes nothing', 'site/js/app.js', "addEventListener('resize', () => { requestAnimationFrame(render); });", '', trip('turning the phone')],
  ['no way back to the bite', 'site/js/app.js', "!['bite', 'home'].includes(route.kind) ? ui.hash : null", 'false ? ui.hash : null', trip('map and back')],
  ['Escape forgets the bite', 'site/js/app.js', "go(ui.origin ?? (", "go(null ?? (", trip('back with escape')],
  ['About opens on its first page', 'site/js/app.js', 'ui.cardPage ?? spot(parts)', 'ui.cardPage ?? 0', trip('map and back')],
  ['a phone on its side has no signs', 'site/js/app.js', "const signs = mapKey ?", "const signs = false ?", trip('held sideways')],
  ['a phone on its side has no map key', 'site/js/app.js', "' : '';\n  const signs", "'.slice(99) : '';\n  const signs", trip('held sideways')],
  ['the second record is asked for on the card', 'site/js/ui/cards.js', "{ ic: icon.change, flip: true })),", "{ ic: icon.change })),", trip('records on a phone')],
  ['long bites drop their songs first', 'site/js/app.js', "['tight', 'plain', 'few', 'bare', 'bone']", "['few']", walk('320x568', 'bite')],
  ['cards longer than the window', 'site/js/app.js', 'paginate(heights, room, 12 * k * base, leads)', 'paginate(heights, room + 90, 12 * k * base, leads)', walk('390x844', 'stop')],
  ['letters too small', 'site/style.css', '.smallline small { font: 500 max(13.5px, calc(14.5 * var(--u)))', '.smallline small { font: 500 max(11px, calc(11 * var(--u)))', walk('390x844', 'songs')],
  ['rows too low for a finger', 'site/style.css', '@media (pointer: coarse)', '@media (pointer: none)', walk('390x844', 'songs')],
  ['no layout for a phone on its side', 'site/style.css', '@media (max-height: 499px)', '@media (max-height: 9px)', walk('667x375', 'line/dogs')],
  ['the title takes two lines in the smallest window', 'site/style.css', '.words h1 { font-size: clamp(24px, 4.1vw, 27px); white-space: nowrap; }', '.words h1 { font-size: 32px; }', walk('568x320', '#/')],
  ['long bites run into the buttons', 'site/js/app.js', 'if (!shrink(BIG))', 'if (false)', walk('320x568', 'bite')]
];

const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
const list = BREAKS.filter(([name]) => !only || name.includes(only));
if (process.argv.includes('--places')) {
  const gone = list.filter(([, file, from]) => !readFileSync(join(ROOT, file), 'utf8').includes(from));
  gone.forEach(([name, file]) => console.log(`✖ ${name}: the place in ${file} is gone`));
  console.log(gone.length ? `${gone.length} of ${list.length} places are gone` : `all ${list.length} places are there`);
  process.exit(gone.length ? 1 : 0);
}
const run = (dir, args) => new Promise((done) => {
  const child = spawn(process.execPath, args, { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'] });
  const out = [];
  [child.stdout, child.stderr].forEach((s) => s.on('data', (d) => out.push(d)));
  child.on('close', (code) => done({ code, out: Buffer.concat(out).toString() }));
});
const copies = [];
const copy = () => {
  const dir = mkdtempSync(join(tmpdir(), 'zappa-mappa-'));
  copies.push(dir);
  cpSync(ROOT, dir, { recursive: true, filter: (from) => !/\/(node_modules|\.git|\.sources-path)(\/|$)/.test(from.slice(ROOT.length - 1)) });
  symlinkSync(join(ROOT, 'node_modules'), join(dir, 'node_modules'));
  execFileSync('git', ['init', '-q'], { cwd: dir });
  return dir;
};
const inTurn = async (jobs, work) => {
  const queue = [...jobs], results = [];
  await Promise.all(Array.from({ length: Math.max(2, Math.min(4, availableParallelism() >> 1)) }, async () => { const dir = copy(); while (queue.length) results.push(await work(dir, queue.shift())); }));
  return results;
};
const wrong = [];
try {
  // First the map as it is: every check must be content, or a complaint below would mean nothing
  const checks = [...new Map(list.map(([, , , , c]) => [c.join(' '), c])).values()];
  (await inTurn(checks, async (dir, c) => ({ c, ...(await run(dir, c)) }))).filter((r) => r.code).forEach((r) => wrong.push(`not clean before the breaks: ${r.c.join(' ')}\n${r.out.split('\n').filter((l) => /✖|problem|not/.test(l)).slice(0, 6).join('\n')}`));
  if (!wrong.length) {
    const results = await inTurn(list, async (dir, [name, file, from, to, check]) => {
      const path = join(dir, file);
      const before = readFileSync(path, 'utf8');
      const after = before.replace(from, () => to);
      if (after === before) return `${name}: the place in ${file} is gone, so nothing was broken`;
      writeFileSync(path, after);
      const { code } = await run(dir, check);
      writeFileSync(path, before);
      return code ? null : `${name}: nobody noticed (${check.join(' ')})`;
    });
    wrong.push(...results.filter(Boolean));
  }
} finally { copies.forEach((dir) => rmSync(dir, { recursive: true, force: true })); }
wrong.forEach((w) => console.log(`✖ ${w}`));
console.log(wrong.length ? `${wrong.length} of ${list.length} went wrong` : `all ${list.length} breaks were noticed`);
process.exit(wrong.length ? 1 : 0);
