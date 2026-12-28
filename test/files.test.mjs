// The files around the map: what they say is true, what is generated is fresh, and nothing private is in them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { ALBUMS } from '../site/js/data/albums.js';
import { IDEAS, MAIN, SMALL, LANES } from '../site/js/data/ideas.js';
import { TASTES } from '../site/js/data/tastes.js';
import { GUIDES } from '../site/js/data/guides.js';
import { FACTS } from '../site/js/data/opening.js';
import { SONGS } from '../site/js/data/tracks.js';
import { BITES } from '../site/js/core/bites.js';
import { NAME, count, cap } from '../site/js/core/text.js';
import { stamped, files } from '../tools/stamp.mjs';
import { icon } from '../tools/icons.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const none = (list, what = 'should be empty') => assert.deepEqual(list, [], what);
const inGit = () => execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
const isText = (f) => /\.(m?js|css|html|json|md|svg|txt|yml|webmanifest|gitignore)$/.test(f);
const all = inGit().filter((f) => existsSync(new URL(f, root)));

test('the numbers in the page head and in the README are true', () => {
  const html = read('site/index.html');
  assert.ok(html.includes(`${ALBUMS.length} stops, ${count(MAIN.length)} big lines, ${SMALL.length} small ones`), 'index.html');
  assert.ok(html.includes(`${BITES.length} small bites`), 'index.html');
  const md = read('README.md');
  [`${ALBUMS.length} records as stops`, `${cap(count(MAIN.length))} colored lines`, `in ${BITES.length} small bites`, `eight big ideas and ${SMALL.length} smaller ones`, `${count(GUIDES.length)} published guides`].forEach((words) => assert.ok(md.includes(words), `README: ${words}`));
  const sizes = read('tools/browser.mjs').match(/SIZES = \[([\s\S]*?)\n\];/)[1].match(/\[\d+/g).length;
  assert.ok(md.includes(`${sizes} window sizes`), `README: ${sizes} window sizes`);
  [...md.matchAll(/`npm run ([\w:]+)`/g)].forEach(([, name]) => assert.ok(JSON.parse(read('package.json')).scripts[name], `npm run ${name}`));
});

test('the map has one name, the same everywhere, and the one before is gone', () => {
  const html = read('site/index.html'), app = JSON.parse(read('site/manifest.webmanifest'));
  const said = { 'the tab': /<title>([^<]*)</, 'a shared link': /og:title" content="([^"]*)"/, 'the header': /class="brand"[^>]*>([^<]*)</ };
  none(Object.entries(said).filter(([, re]) => html.match(re)?.[1] !== NAME).map(([where]) => where), `not called ${NAME}`);
  assert.deepEqual([app.name, `The ${app.short_name}`, read('README.md').split('\n')[0]], [NAME, NAME, `# ${NAME}`]);
  none(all.filter(isText).filter((f) => /^(site\/|README)/.test(f) && /zappa map(?!pa)/i.test(read(f))), 'the old name');
});

test('the map has one address, and only the saved progress keeps the old word', () => {
  const html = read('site/index.html'), home = `https://cveenstra.github.io/${JSON.parse(read('package.json')).name}/`;
  assert.deepEqual(['url', 'image'].map((what) => html.match(new RegExp(`og:${what}" content="([^"]*)"`))?.[1]), [home, `${home}icons/picture.png`]);
  assert.ok(read('README.md').includes(`**${home}**`), 'README');
  const old = all.filter(isText).flatMap((f) => read(f).split('\n').filter((line) => /zappa-map(?!pa)/.test(line)).map((line) => `${f}: ${line.trim()}`)).filter((x) => !/^(test|tools)\//.test(x));
  assert.deepEqual(old.map((x) => x.split(';')[0]), ["site/js/core/state.js: export const KEY = 'zappa-map.v1'"]);
});

test('the opening bites tell true numbers about the map', () => {
  const own = FACTS.filter((f) => f.own).map((f) => f.text).join(' ');
  const numbers = [...own.matchAll(/\b\d{2,}\b/g)].map((m) => Number(m[0])).filter((n) => n < 1900);
  none(numbers.filter((n) => ![ALBUMS.length, SMALL.length, IDEAS.length, BITES.length, Object.keys(SONGS).length].includes(n)));
});

test('what a program writes is what is on the disk', () => {
  assert.equal(stamped(read('site/sw.js')), read('site/sw.js'), 'sw.js is old: npm run stamp');
  assert.equal(icon(), read('site/icons/icon.svg'), 'icon.svg is old: npm run icons');
  const tiles = spawnSync(process.execPath, ['tools/elephant.mjs', '--check'], { cwd: root, encoding: 'utf8' });
  assert.equal(tiles.status, 0, tiles.stdout + tiles.stderr);
});

test('the lists that need the saved source pages are fresh', { skip: !process.env.ZAPPA_SOURCES && !existsSync(new URL('.sources-path', root)) && 'the source pages are not in the repository' }, () => {
  ['tools/tracks.mjs', 'tools/players.mjs', 'tools/proof.mjs'].forEach((tool) => { const run = spawnSync(process.execPath, [tool, '--check'], { cwd: root, encoding: 'utf8' }); assert.equal(run.status, 0, `${tool}: ${run.stdout}${run.stderr}`); });
});

test('the offline copy holds every file the page asks for', () => {
  const have = new Set(files());
  none(files().filter((f) => !existsSync(new URL(`site/${f}`, root))));
  const html = read('site/index.html');
  none([...html.matchAll(/(?:href|src)="([^"#:]+)"/g)].map((m) => m[1]).filter((f) => !have.has(f)), 'index.html');
  none([...read('site/style.css').matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]).filter((f) => !f.startsWith('data:') && !have.has(f)), 'style.css');
  const js = [...have].filter((f) => f.endsWith('.js'));
  none(js.flatMap((f) => [...read(`site/${f}`).matchAll(/from '(\.[^']+)'/g)].map((m) => new URL(m[1], `http://x/${f}`).pathname.slice(1)).filter((x) => !have.has(x)).map((x) => `${f}: ${x}`)), 'imports');
  none(JSON.parse(read('site/manifest.webmanifest')).icons.map((i) => i.src).filter((f) => !have.has(f)), 'manifest');
  // and nothing is served that nobody asks for
  const known = new Set([...have, 'sw.js', 'icons/picture.png', ...readdirSync(new URL('site/fonts/', root)).filter((f) => f.startsWith('LICENSE')).map((f) => `fonts/${f}`)]);
  none(all.filter((f) => f.startsWith('site/')).map((f) => f.slice(5)).filter((f) => !known.has(f)), 'extra files');
});

test('dark colors are the same whether the device or the reader asks for them', () => {
  const css = read('site/style.css');
  const block = (start) => { const from = css.indexOf('{', css.indexOf(start) + start.length) + 1; return css.slice(from, css.indexOf('}', from)).replace(/\s+/g, ' ').trim(); };
  const [auto, chosen] = [block('@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"])'), block(':root[data-theme="dark"]')];
  assert.equal(auto, chosen);
  const light = css.slice(0, css.indexOf('@media (prefers-color-scheme: dark)'));
  const names = (s) => [...s.matchAll(/(--[\w-]+):/g)].map((m) => m[1]);
  none(names(auto).filter((n) => !names(light).includes(n)), 'only in the dark');
  none(LANES.filter((id) => !names(auto).includes(`--l-${id}`)));
  none(css.match(/:has\(/g) ?? [], 'older iPhones do not know :has()');
});

test('American spelling, and no words of haste or filler in what people read', () => {
  const texts = [...ALBUMS.map((a) => [a.id, `${a.text} ${a.tag} ${a.later ?? ''}`]), ...IDEAS.flatMap((i) => [[i.id, `${i.name} ${i.short} ${i.ask} ${i.intro} ${i.close}`], ...i.stops.map((s) => [`${i.id}/${s.on}`, s.text])]), ...FACTS.map((f) => [f.id, `${f.title} ${f.text}`]), ...TASTES.map((x) => [x.id, `${x.name} ${x.say} ${x.trip.map(([, w]) => w).join(' ')}`])];
  const british = /\b(colou?r(?<!color)\w*|favourite\w*|theatre|humour|travell\w+|neighbour\w*|practise\w*|labelled|grey|programme|realis\w+|organis\w+|recognis\w+|cheque|tyre|queue\w*|whilst|centre|zip(?!per)|lorry|holiday(?! in Berlin)|shop window|trousers|moustache|mum|fortnight|catalogue|advert(?:s|ised)?|telephones?|lift|flat (?:above|below)|petrol|pub|jumper|cinema|towards|afterwards|whilst|learnt|spelt|dreamt|judgement|jewellery|storey|plough|sceptic\w*|cosy|aeroplane|maths|autumn|dressing gown|car park|motorway|(?:centi|milli|kilo)?metres?|litres?|ring(?:s|ing)? up|rang|kerb|ageing|quid|posh|cheeky|bloke|rubbish|biscuit tin|kitchen roll|loo|in hospital|at the weekend)\b/i;
  none(texts.filter(([, x]) => british.test(x)).map(([id, x]) => `${id}: ${british.exec(x)[0]}`));
  none(texts.filter(([, x]) => / {2}|\s[,.;!?]|\.\.\.|--|—/.test(x)).map(([id]) => id), 'typing slips');
});

test('every place that the break tool breaks is still there', () => {
  const run = spawnSync(process.execPath, ['tools/breaks.mjs', '--places'], { cwd: root, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stdout + run.stderr);
});

test('nothing private is in the repository', () => {
  const texts = all.filter(isText).filter((f) => f !== 'package-lock.json').map((f) => [f, read(f)]);
  assert.ok(texts.length > 40, `${texts.length} files`);
  none(texts.filter(([, x]) => /\/(Users|home|Volumes)\/\w/.test(x.replaceAll('/(Users|home|Volumes)', ''))).map(([f]) => f), 'paths of a computer');
  none(texts.filter(([f, x]) => !f.includes('LICENSE') && /[\w.+-]+@[\w-]+\.\w{2,}/.test(x)).map(([f]) => f), 'mail addresses');
  none(all.filter((f) => /^\.sources-path|\.env|\.pem|node_modules\//.test(f)));
  none(all.filter((f) => /\.(mp3|wav|m4a|ogg|jpe?g|gif|mp4|pdf)$/i.test(f)), 'recordings or covers');
});

test('GitHub runs the same checks as we do, and publishes only site/', () => {
  const yml = read('.github/workflows/pages.yml');
  const scripts = Object.keys(JSON.parse(read('package.json')).scripts).filter((s) => s.startsWith('check:'));
  none(scripts.filter((s) => !yml.includes(`npm run ${s}`)));
  assert.ok(yml.includes('npm test') && /path: site\n/.test(yml) && yml.includes('needs: check'));
});
