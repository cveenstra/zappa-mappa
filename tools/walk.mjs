// Walks through every view of the map at many window sizes and looks at every screen:
//   nothing scrolls, nothing is cut off, no text lies on or under something else, letters are large enough, fingers find their targets.
//   node tools/walk.mjs [--quick] [--only=bite]         all sizes, in four parts at once
//   node tools/walk.mjs --size=390x844 | --part=1/4      only some of them
//   node tools/walk.mjs --size=320x568 --pairs=7         instead: every 7th of all pairs of records
//   node tools/walk.mjs --wide                          letters a hair wider, as other systems draw them: is there room to spare?
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { house, SIZES, nameOf } from './browser.mjs';
import { ALBUMS } from '../site/js/data/albums.js';
import { IDEAS } from '../site/js/data/ideas.js';
import { TASTES } from '../site/js/data/tastes.js';
import { SONGS } from '../site/js/data/tracks.js';
import { BITES } from '../site/js/core/bites.js';

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}`))?.split('=')[1] ?? (process.argv.includes(`--${name}`) ? '' : null);
const [part, parts] = (arg('part') ?? '1/1').split('/').map(Number);
const every = (list, n) => list.filter((_, i) => i % n === 0);
const quick = arg('quick') !== null;
if (arg('part') === null && arg('size') === null) {
  const ends = await Promise.all([1, 2, 3, 4].map((n) => new Promise((done) => { spawn(process.execPath, [fileURLToPath(import.meta.url), `--part=${n}/4`, ...process.argv.slice(2)], { stdio: 'inherit' }).on('close', done); })));
  process.exit(ends.some(Boolean) ? 1 : 0);
}
const routes = [
  '#/', '#/map', '#/lines', '#/start', '#/find', '#/me', '#/me/over', '#/about', '#/bite/menu',
  ...TASTES.map((x) => `#/start/${x.id}`),
  ...IDEAS.map((i) => `#/line/${i.id}`),
  ...every(IDEAS.flatMap((i) => i.stops.map((s) => `#/line/${i.id}/${s.on}`)), quick ? 9 : 2),
  ...every(ALBUMS.map((a) => `#/stop/${a.id}`), quick ? 6 : 1),
  ...every(ALBUMS.map((a) => `#/stop/${a.id}/songs`), quick ? 12 : 3),
  ...every(Object.keys(SONGS).map((k) => `#/tune/${encodeURIComponent(k)}`), quick ? 60 : 12),
  '#/join/hot-rats', ...every(ALBUMS.map((a, i) => `#/join/${a.id}/${ALBUMS[(i * 7 + 13) % ALBUMS.length].id}`), quick ? 12 : 3),
  ...every(BITES.map((b) => `#/bite/${b.id}`), quick ? 8 : 1)
].filter((r) => !arg('only') || r.includes(arg('only')));
const pairs = Number(arg('pairs')) ? every(ALBUMS.flatMap((a) => ALBUMS.filter((b) => b !== a).map((b) => `#/join/${a.id}/${b.id}`)), Number(arg('pairs'))) : null;

// Runs inside the page: shows one address after the other and measures it
const inspect = ({ list, touch }) => {
  const zm = window.__zm;
  const found = [];
  const looks = { screens: 0, smallest: 99 };
  const see = (el) => el.checkVisibility({ visibilityProperty: true });
  const clips = (el) => { const all = []; for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflowX !== 'visible' || s.overflowY !== 'visible') all.push({ box: p.getBoundingClientRect(), dots: s.textOverflow === 'ellipsis' }); } return all; };
  const look = (where) => {
    looks.screens += 1;
    const bad = (what) => found.push(`${where}: ${what}`);
    const [W, H] = [innerWidth, innerHeight];
    const doc = document.scrollingElement;
    if (doc.scrollHeight > H + 1 || doc.scrollWidth > W + 1) bad(`the page scrolls (${doc.scrollWidth}x${doc.scrollHeight})`);
    const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, (n) => (n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT));
    const pieces = [];
    for (let n = words.nextNode(); n; n = words.nextNode()) {
      const el = n.parentElement;
      if (/^(STYLE|SCRIPT|NOSCRIPT)$/.test(el.tagName) || el.closest('svg[aria-hidden]') || !see(el)) continue;     // letters inside a sign are a drawing
      const text = n.nodeValue.trim().slice(0, 40);
      const size = parseFloat(getComputedStyle(el).fontSize);
      looks.smallest = Math.min(looks.smallest, size);
      if (size < 13) bad(`letters of ${size}px: "${text}"`);
      const range = document.createRange();
      range.selectNodeContents(n);
      const around = clips(el);
      const dotted = around.find((c) => c.dots)?.box ?? (getComputedStyle(el).textOverflow === 'ellipsis' ? el.getBoundingClientRect() : null);
      for (const r of range.getClientRects()) {
        if (r.width < 1.5 || r.height < 2) continue;
        const pad = r.height * 0.2;
        const box = { l: dotted ? Math.max(r.left, dotted.left) : r.left, r: dotted ? Math.min(r.right, dotted.right) : r.right, t: r.top + pad, b: r.bottom - pad };
        if (box.r - box.l < 2) continue;
        const out = [{ left: 0, top: 0, right: W, bottom: H }, ...around.map((c) => c.box)].some((c) => box.l < c.left - 1.5 || box.r > c.right + 1.5 || box.t < c.top - 1 || box.b > c.bottom + 1);
        if (out) { bad(`cut off: "${text}"`); break; }
        const [x, y] = [(box.l + box.r) / 2, (box.t + box.b) / 2];
        const top = document.elementFromPoint(x, y);
        const same = top && (top === el || el.contains(top) || top.contains(el) || (el.closest('a') && el.closest('a') === top.closest('a')) || (el.closest('svg') && top.closest('svg') === el.closest('svg')));
        if (!same) { bad(`covered: "${text}" by ${top?.tagName.toLowerCase()}.${top?.getAttribute('class') ?? ''}`); break; }
        pieces.push({ n, text, ...box });
      }
    }
    for (let i = 0; i < pieces.length; i += 1) for (let j = i + 1; j < pieces.length; j += 1) {
      const [a, b] = [pieces[i], pieces[j]];
      if (a.n !== b.n && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 1) bad(`"${a.text}" and "${b.text}" lie on each other`);
    }
    const body = document.querySelector('.cardbody'), blocks = body?.querySelector('.blocks');
    if (blocks && see(blocks)) {
      const box = body.getBoundingClientRect();
      for (const k of blocks.querySelectorAll('.blocks > div, .btn, .chip, .tile, .meter i')) { const r = k.getBoundingClientRect(); if (r.bottom > box.bottom + 1 || r.right > box.right - 10) bad(`leaves the card: "${k.textContent.trim().slice(0, 40)}"`); }
      if (!blocks.children.length) bad('an empty card');
    }
    const bite = document.querySelector('.bite');
    if (bite && see(bite)) {
      const fit = bite.querySelector('.fit').getBoundingClientRect(), steps = bite.querySelector('.steps').getBoundingClientRect(), whole = bite.getBoundingClientRect();
      if (fit.bottom > steps.top + 1 && steps.right > fit.left) bad(`the words run into the buttons by ${Math.round(fit.bottom - steps.top)}px`);
      if (fit.bottom > whole.bottom - 4) bad(`the words leave the card by ${Math.round(fit.bottom - whole.bottom)}px`);
      const elephant = document.querySelector('.elephant').getBoundingClientRect();
      if (elephant.height < 44 || elephant.width < 60) bad(`the elephant is only ${Math.round(elephant.width)}x${Math.round(elephant.height)}`);
    }
    const hello = document.querySelector('.words');
    if (hello && see(hello)) {
      const sofa = [...document.querySelectorAll('.scene .float a')].map((a) => a.getBoundingClientRect());
      for (const k of hello.querySelectorAll('h1, .btn')) { const r = k.getBoundingClientRect(); if (r.bottom > H - 2) bad(`button below the edge: "${k.textContent.trim()}"`); if (k.matches('.btn') && sofa.some((s) => s.left < r.right - 2 && s.right > r.left + 2 && s.top < r.bottom - 2 && s.bottom > r.top + 2)) bad(`the sofa sits on "${k.textContent.trim()}"`); }
    }
    for (const k of document.querySelectorAll('a[href], button')) {
      if (!see(k) || k.closest('svg') || k.closest('.src, p.quiet, h2, h3')) continue;
      const r = k.getBoundingClientRect();
      if (touch && (r.height < 35.5 || r.width < 28)) bad(`too small for a finger (${Math.round(r.width)}x${Math.round(r.height)}): "${(k.textContent.trim() || k.getAttribute('aria-label') || '').slice(0, 40)}"`);
      if (!(k.textContent.trim() || k.getAttribute('aria-label'))) bad('a button without a name');
    }
  };
  // Safari refuses more than 100 history changes in ten seconds; the other way has no such limit
  const go = (hash) => { try { history.replaceState(null, '', hash); } catch { location.replace(hash); } zm.render(); };
  const click = (sel) => { const b = [...document.querySelectorAll(sel)].find(see); if (b) b.click(); return Boolean(b); };
  for (const hash of list) {
    go(hash);
    look(hash);
    const turn = '.pager [data-do="cardpage"]:nth-of-type(2):not(:disabled)';
    for (let p = 2; click(turn) && p < 30; p += 1) look(`${hash} page ${p}`);
    if (click('.pager .tomap')) look(`${hash} on the map`);
    if (hash === '#/map') for (const n of [...document.querySelectorAll('.pages a')].keys()) { go(`#/map/${n + 1}`); look(`#/map/${n + 1}`); }
    if (hash === '#/find') for (const q of ['poodle', 'king kong', '1973', 'zzzz', 'the']) { const f = document.querySelector('#q'); f.value = q; f.dispatchEvent(new Event('input', { bubbles: true })); look(`find "${q}"`); }
  }
  return { found, looks };
};

const h = await house();
const sizes = SIZES.filter((s, i) => (arg('size') ? nameOf(s).startsWith(arg('size')) : i % parts === part - 1));
const results = [];
for (const [n, size] of sizes.entries()) {
  const dark = (n + part) % 2 === 0;
  const { page, context, faults } = await h.open(size, { dark });
  if (arg('wide') !== null) await page.addStyleTag({ content: `html { letter-spacing: ${arg('wide') || '.2'}px; } button, input { letter-spacing: inherit; }` });
  const { found, looks } = await page.evaluate(inspect, { list: pairs ?? routes, touch: Boolean(size[2]) });
  results.push({ size, bad: [...faults, ...found] });
  console.log(`${nameOf(size)}${dark ? ' dark' : ''}: ${looks.screens} screens, smallest letters ${looks.smallest.toFixed(1)}px, ${found.length + faults.length} problems`);
  await context.close();
}
await h.close();
const all = results.flatMap(({ size, bad }) => bad.map((b) => `${nameOf(size)} ${b}`));
all.slice(0, Number(arg('show') ?? 40)).forEach((b) => console.log(`  ${b}`));
if (all.length) { console.log(`${all.length} problems`); process.exit(1); }
console.log('every screen is fine');
