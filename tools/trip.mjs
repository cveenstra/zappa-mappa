// Uses the map the way a person does: taps, keys, swipes, reload, a second window, no signal, a full or broken storage.
//   node tools/trip.mjs [--only=<words from a name>]        ENGINE=webkit for Safari's engine
import assert from 'node:assert/strict';
import { house } from './browser.mjs';
import { BITES } from '../site/js/core/bites.js';
import { KEY } from '../site/js/core/state.js';

const PHONE = [390, 844, true], SIDEWAYS = [844, 390, true], DESK = [1440, 900];
const bite = (n) => `#/bite/${BITES[n].id}`;
const hash = (p) => p.evaluate(() => location.hash);
const state = (p) => p.evaluate(() => window.__zm.state());
const saved = (p) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
const until = (p, test, what, arg) => p.waitForFunction(test, arg, { timeout: 4000 }).catch(() => { throw new Error(`never happened: ${what}`); });
const at = (p, h) => until(p, (x) => location.hash === x && window.__zm.shown() === x, `the address ${h}`, h);
const reads = (p, words) => until(p, (w) => [...document.querySelectorAll('main > section:not([hidden])')].some((s) => s.innerText.includes(w)), `the words "${words}"`, words);
const back = async (p) => { await p.waitForFunction(() => window.__zm); await p.evaluate(() => document.fonts.ready); };
// The first one that can be seen
const seen = (p, sel) => p.locator(sel).filter({ visible: true }).first();
const swipe = (p, by) => p.evaluate((dx) => {
  const [x, y] = [innerWidth / 2 - dx / 2, innerHeight * 0.4];
  const on = document.elementFromPoint(x, y);
  const send = (type, cx) => on.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', clientX: cx, clientY: y, bubbles: true }));
  send('pointerdown', x); send('pointerup', x + dx);
}, by);

const TRIPS = {
  'bites by tapping, then come back later': async (h) => {
    const { page: p, context, faults } = await h.open(PHONE);
    await seen(p, '.ways a.main').tap();
    await at(p, bite(0));
    await seen(p, '.bite .text').tap();                                          // anywhere on the card
    await at(p, bite(1));
    await seen(p, '[data-key="next"]').tap();
    await at(p, bite(2));
    await swipe(p, -160);
    await at(p, bite(3));
    await swipe(p, 160);
    await at(p, bite(2));
    assert.deepEqual((await state(p)).had, BITES.slice(0, 4).map((b) => b.id));
    assert.deepEqual(await saved(p), await state(p), 'saved on the device');
    await p.reload(); await back(p);
    assert.equal(await hash(p), bite(2));
    const later = await context.newPage();                                       // the browser was closed; the map is opened again
    await p.close();
    await later.goto(`${h.url}?nosw`); await back(later);
    await reads(later, `4 of ${BITES.length} bites eaten`);
    await seen(later, '.ways a.main').tap();
    await at(later, bite(2));
    assert.equal((await state(later)).had.length, 4);
    assert.equal(await later.locator('.elephant path[fill^="var(--soft"], .elephant path[fill^="var(--l-"]').count(), 4, 'four tiles are eaten');
    return faults;
  },
  'bites with the keys': async (h) => {
    const { page: p, faults } = await h.open(DESK, { hash: '#/bite' });
    await at(p, bite(0));
    await p.keyboard.press('ArrowRight'); await at(p, bite(1));
    await p.keyboard.press(' '); await at(p, bite(2));
    await p.keyboard.press('ArrowRight'); await at(p, bite(3));
    await p.keyboard.press('ArrowLeft'); await at(p, bite(2));
    await seen(p, '[data-key="next"]').focus();
    await p.keyboard.press('Enter'); await at(p, bite(3));
    assert.equal(await p.evaluate(() => document.activeElement?.dataset?.key), 'next', 'the keyboard keeps its place');
    await p.keyboard.press('Escape'); await at(p, '#/map');
    await p.goBack(); await at(p, bite(3));
    return faults;
  },
  'the arrow key held down': async (h) => {                                      // Safari counts changes of the address and stops some of them after a hundred
    const { page: p, faults } = await h.open(DESK, { hash: bite(0) });
    for (let i = 0; i < 130; i += 1) await p.keyboard.press('ArrowRight');
    await at(p, bite(130));
    assert.equal((await saved(p)).had.length, 131, 'every one of them is eaten and saved');
    return faults;
  },
  'from a bite to the map and back': async (h) => {
    const n = BITES.findIndex((b) => b.kind === 'stop');
    const { page: p, faults } = await h.open(PHONE, { hash: bite(n) });
    await seen(p, 'a.there').tap();
    await at(p, `#/line/${BITES[n].id}`);
    assert.ok(await seen(p, '#map svg').count(), 'the map itself, not the card');
    await seen(p, '#map .strip .home').tap(); await at(p, bite(n));
    await p.goBack(); await at(p, `#/line/${BITES[n].id}`);
    await p.evaluate(() => history.forward()); await at(p, bite(n));
    await seen(p, '.bite a.sure').tap(); await at(p, '#/about/sure');               // the tag opens the page that explains it, and there is a way back
    await reads(p, 'How sure is it?');
    await seen(p, '.pager .tomap').tap(); await at(p, bite(n));
    assert.equal((await state(p)).had.length, 1, 'a detour eats nothing');
    return faults;
  },
  'away from a bite with the keys, and back with Escape': async (h) => {
    const n = BITES.findIndex((b) => b.kind === 'stop');
    const { page: p, faults } = await h.open(DESK, { hash: bite(n) });
    await seen(p, '.bite a.sure').click(); await at(p, '#/about/sure');
    await p.keyboard.press('Escape'); await at(p, bite(n));
    await p.keyboard.press('Escape'); await at(p, '#/map');
    await p.keyboard.press('Escape'); await at(p, bite(n));                          // to and fro between the bite and the map
    await p.evaluate(() => window.__zm.go('#/lines'));
    await p.evaluate(() => window.__zm.go('#/map'));
    await p.keyboard.press('Escape'); await at(p, '#/');
    return faults;
  },
  'the menu opens a line where it was left': async (h) => {
    const { page: p, faults } = await h.open(PHONE, { hash: bite(0) });
    await seen(p, '.count a').tap(); await at(p, '#/bite/menu');
    await reads(p, 'What is on the plate');
    const dogs = BITES.filter((b) => b.idea === 'dogs').map((b) => `#/bite/${b.id}`);
    await seen(p, `a.part[href="${dogs[0]}"]`).tap(); await at(p, dogs[0]);
    await seen(p, '[data-key="next"]').tap(); await at(p, dogs[1]);
    await seen(p, '.count a').tap(); await at(p, '#/bite/menu');
    await seen(p, `a.part[href="${dogs[2]}"]`).tap(); await at(p, dogs[2]);
    return faults;
  },
  'the map on a phone held sideways': async (h) => {
    const { page: p, faults } = await h.open([667, 375, true], { hash: '#/map' });
    assert.equal(await p.locator('#map .pages nav a').filter({ visible: true }).count(), 8, 'the eight signs stand beside the years');
    await seen(p, '#map .pages [data-do="flip"]').tap(); await reads(p, 'How to read this map');
    await seen(p, '.pager .tomap').tap();
    await seen(p, '#map .pages nav a[href="#/line/sofas"]').tap(); await at(p, '#/line/sofas');
    return faults;
  },
  'find, with a slip and by a name': async (h) => {
    const { page: p, faults } = await h.open(PHONE, { hash: '#/find' });
    await seen(p, '#q').tap();
    await p.keyboard.type('cosmic debris', { delay: 10 });
    await reads(p, 'Not quite what you typed');
    await seen(p, '.hitrow').tap(); await at(p, '#/tune/Cosmik_Debris');
    await p.goBack(); await at(p, '#/find');
    await seen(p, '#q').fill('ruth underwood'); await reads(p, 'record, with Ruth Underwood');
    await seen(p, '.hitrow').tap();
    await until(p, () => window.__zm.shown().startsWith('#/stop/'), 'a record');
    return faults;
  },
  'a line, stop by stop': async (h) => {
    const { page: p, faults } = await h.open(DESK, { hash: '#/map' });
    await seen(p, '#map .signlink[href="#/line/sofas"]').click(); await at(p, '#/line/sofas');
    await seen(p, '.cardfoot .main').click();
    await until(p, () => /^#\/line\/sofas\/./.test(window.__zm.shown()), 'the first stop');
    const first = await hash(p);
    assert.ok(await p.locator('.guard').count(), 'the train stands at the stop');
    await p.keyboard.press('ArrowRight');
    await until(p, (x) => window.__zm.shown() !== x && /^#\/line\/sofas\/./.test(window.__zm.shown()), 'the second stop', first);
    await p.keyboard.press('ArrowLeft'); await at(p, first);
    const turns = await p.locator('.pager [data-do="cardpage"]').count();
    if (turns) { await p.keyboard.press('ArrowDown'); await reads(p, '2 of'); }
    return faults;
  },
  'records: what is on them, marked as heard, ideas for the next one': async (h) => {
    const { page: p, faults } = await h.open(DESK, { hash: '#/map' });
    await seen(p, '#map a[href="#/stop/hot-rats"]').click(); await at(p, '#/stop/hot-rats');
    const turnTo = async (sel) => { for (let i = 0; i < 6 && !(await seen(p, sel).count()); i += 1) await p.keyboard.press('PageDown'); };
    await turnTo('[data-do="heard"]');
    await seen(p, '[data-do="heard"]').click();
    await reads(p, 'I know this one');
    await seen(p, 'a[href="#/stop/hot-rats/songs"]').click(); await at(p, '#/stop/hot-rats/songs');
    await reads(p, 'Peaches En Regalia');
    await seen(p, 'a.track').click();
    await until(p, () => window.__zm.shown().startsWith('#/tune/'), 'the song');
    await reads(p, 'You find it on');
    await p.reload(); await back(p);
    assert.deepEqual((await state(p)).heard, ['hot-rats']);
    await seen(p, '.side a[href="#/me"]').click();
    await reads(p, 'Good next stops');
    assert.equal(await p.locator('.cardbody a[href^="#/stop/"]').count(), 3);
    return faults;
  },
  'find, letter by letter': async (h) => {
    const { page: p, faults } = await h.open(PHONE, { hash: '#/find' });
    await seen(p, '#q').tap();
    await p.keyboard.type('poodle', { delay: 15 });
    assert.equal(await p.evaluate(() => `${document.activeElement?.id}:${document.activeElement?.value}`), 'q:poodle', 'the field keeps the keyboard and the letters');
    const hit = seen(p, '.hitrow');
    const goes = await hit.getAttribute('href');
    await hit.tap(); await at(p, goes);
    await p.goBack(); await at(p, '#/find');
    assert.equal(await seen(p, '#q').inputValue(), 'poodle', 'the question is still there');
    await seen(p, '#q').fill('zzzz'); await reads(p, 'Nothing here called');
    await seen(p, '#q').fill('');
    await seen(p, '[data-do="ask"]').tap();
    await until(p, () => document.querySelectorAll('.hitrow').length > 0, 'answers for an example');
    return faults;
  },
  'the map on a phone': async (h) => {
    const { page: p, faults } = await h.open(PHONE, { hash: '#/map' });
    await seen(p, '[data-do="flip"]').tap(); await reads(p, 'How to read this map');
    await seen(p, '[data-do="flip"]').tap();
    const page = () => p.evaluate(() => document.querySelector('#map .sheet').dataset.page);
    assert.equal(await page(), '0');
    await swipe(p, -200); await until(p, () => document.querySelector('#map .sheet').dataset.page === '1', 'the second page');
    await swipe(p, 200); await until(p, () => document.querySelector('#map .sheet').dataset.page === '0', 'the first page again');
    await seen(p, '#map .pages a >> nth=-1').tap();
    await seen(p, '#map a[href="#/stop/yellow-shark"]').tap(); await at(p, '#/stop/yellow-shark');
    await reads(p, 'The Yellow Shark');
    await seen(p, '.tomap').tap();
    await until(p, () => !document.querySelector('#map').hidden && document.querySelector('#map .sheet').dataset.page !== '0', 'the map opens at the page with the record');
    return faults;
  },
  'link two records': async (h) => {
    const { page: p, faults } = await h.open(DESK, { hash: '#/join/hot-rats' });
    await reads(p, 'And now a second one');
    await seen(p, '#map a[href="#/join/hot-rats/roxy"]').click(); await at(p, '#/join/hot-rats/roxy');
    await reads(p, 'What ties them together');
    await seen(p, '.cardfoot a[href="#/join/roxy/hot-rats"]').click(); await at(p, '#/join/roxy/hot-rats');
    return faults;
  },
  'link two records on a phone': async (h) => {
    const { page: p, faults } = await h.open(PHONE, { hash: '#/stop/hot-rats' });
    for (let i = 0; i < 6 && !(await seen(p, 'a[href="#/join/hot-rats"]').count()); i += 1) await seen(p, '.pager [aria-label="Page on"]').tap();
    await seen(p, 'a[href="#/join/hot-rats"]').tap(); await at(p, '#/join/hot-rats');
    await reads(p, 'Tap a second record');                                       // the map comes first, ready for the second tap
    await seen(p, '#map a[href="#/join/hot-rats/uncle-meat"]').tap(); await at(p, '#/join/hot-rats/uncle-meat');
    await reads(p, 'in common');
    return faults;
  },
  'where do I start': async (h) => {
    const { page: p, faults } = await h.open(SIDEWAYS);
    await seen(p, '.ways a[href="#/start"]').tap(); await at(p, '#/start');
    await seen(p, 'a.tile').tap();
    await until(p, () => /^#\/start\/./.test(window.__zm.shown()), 'a taste');
    await seen(p, '.cardfoot .main').tap();
    await until(p, () => window.__zm.shown().startsWith('#/stop/'), 'the first record');
    return faults;
  },
  'two windows at once': async (h) => {
    const { page: a, context, faults } = await h.open(DESK, { hash: '#/bite' });
    const b = await context.newPage();
    await b.goto(`${h.url}?nosw${bite(9)}`); await back(b);
    await until(a, () => window.__zm.state().had.length === 2, 'the bite from the other window');
    await a.keyboard.press('ArrowRight'); await at(a, bite(1));
    await until(b, () => window.__zm.state().had.length === 3, 'the bite from the first window');
    assert.deepEqual([(await state(a)).at, (await state(b)).at], [BITES[1].id, BITES[9].id], 'each keeps its own place');
    await b.evaluate(() => window.__zm.go('#/me/over'));
    await seen(b, '[data-do="reset"]').click(); await at(b, '#/me');
    await at(a, '#/');
    await reads(a, 'One bite at a time');
    await reads(b, 'The elephant is waiting');
    return faults;
  },
  'start over, and keep the colors': async (h) => {
    const { page: p, faults } = await h.open(PHONE, { hash: bite(4) });
    await seen(p, '.side a[href="#/me"], a[href="#/me"]').tap(); await at(p, '#/me');
    const turnTo = async (sel) => { for (let i = 0; i < 6 && !(await seen(p, sel).count()); i += 1) await seen(p, '.pager [aria-label="Page on"]').tap(); };
    await turnTo('[data-do="theme"][data-id="dark"]');
    await seen(p, '[data-do="theme"][data-id="dark"]').tap();
    await until(p, () => document.documentElement.dataset.theme === 'dark', 'dark colors');
    await seen(p, '[data-do="over"]').tap(); await at(p, '#/me/over');
    await seen(p, '.cardfoot a.main').tap(); await at(p, '#/me');
    assert.equal((await state(p)).had.length, 1, '"Keep them" keeps them');
    await seen(p, '[data-do="over"]').tap(); await at(p, '#/me/over');
    await seen(p, '[data-do="reset"]').tap(); await at(p, '#/me');
    assert.deepEqual(await saved(p), { v: 1, at: null, had: [], heard: [], theme: 'dark' });
    await p.reload(); await back(p);
    assert.equal(await p.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'dark');
    return faults;
  },
  'without a signal': async (h) => {
    const { page: p, context, faults } = await h.open(PHONE, { worker: true });
    await p.evaluate(() => navigator.serviceWorker.ready);
    await until(p, () => navigator.serviceWorker.controller || caches.keys().then((k) => k.some((x) => x.startsWith('zm-'))), 'the offline copy');
    await context.setOffline(true);
    await p.goto(`${h.url}${bite(5)}`); await p.reload(); await back(p);
    await seen(p, '[data-key="next"]').tap(); await at(p, bite(6));
    const other = await context.newPage();
    await other.goto(`${h.url}?from=somewhere#/stop/roxy`); await back(other);
    await reads(other, 'Roxy & Elsewhere');
    assert.ok(await other.evaluate(() => document.fonts.check('20px Shrikhand')), 'its own letters');
    await context.setOffline(false);
    return faults;
  },
  'a browser that keeps nothing': async (h) => {
    const { page: p, context } = await h.open(PHONE);
    await context.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('no', 'SecurityError'); } }); });
    const q = await context.newPage();
    const errors = [];
    q.on('pageerror', (e) => errors.push(e.message));
    await p.close();
    await q.goto(`${h.url}?nosw${bite(0)}`); await back(q);
    await seen(q, '[data-key="next"]').tap(); await at(q, bite(1));
    assert.equal((await state(q)).had.length, 2, 'it still counts for the day');
    return errors;
  },
  'a broken storage': async (h) => {
    const { page: p, faults } = await h.open(PHONE);
    for (const junk of ['{', '[]', 'null', '{"had":[1,"nope"],"at":"nope","heard":7,"theme":"pink"}']) {
      await p.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, junk]);
      await p.reload(); await back(p);
      assert.equal((await state(p)).had.length, 0, junk);
      await reads(p, 'One bite at a time');
    }
    return faults;
  },
  'turning the phone': async (h) => {
    const { page: p, faults } = await h.open(PHONE, { hash: bite(20) });
    for (const [width, height] of [[844, 390], [390, 844], [320, 568], [1024, 768]]) {
      await p.setViewportSize({ width, height });
      await until(p, () => { const f = document.querySelector('.fit')?.getBoundingClientRect(), s = document.querySelector('.steps')?.getBoundingClientRect(); return f && f.bottom <= innerHeight && (f.bottom <= s.top + 1 || s.right <= f.left) && document.scrollingElement.scrollHeight <= innerHeight + 1; }, `everything fits at ${width}x${height}`);
    }
    assert.equal(await hash(p), bite(20));
    return faults;
  }
};

const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).toLowerCase();
const list = Object.entries(TRIPS).filter(([name]) => !only || name.toLowerCase().includes(only));
if (!list.length) { console.log(`no trip is called "${only}"`); process.exit(2); }
const h = await house();
// A trip that hangs must not take the others with it
const tooLong = () => new Promise((_, no) => { setTimeout(() => no(new Error('stuck for 30 seconds')), 30000).unref(); });
const run = async ([name, go]) => {
  try { const faults = await Promise.race([go(h), tooLong()]); return { name, bad: faults.length ? faults.join('; ') : '' }; } catch (e) { return { name, bad: e.message.split('\n').slice(0, 6).join(' ') }; }
};
// three at a time
const queue = [...list];
const done = [];
await Promise.all([1, 2, 3].map(async () => { while (queue.length) done.push(await run(queue.shift())); }));
await h.close();
done.sort((a, b) => list.findIndex(([n]) => n === a.name) - list.findIndex(([n]) => n === b.name)).forEach(({ name, bad }) => console.log(`${bad ? '✖' : '✔'} ${name}${bad ? `: ${bad}` : ''}`));
const bad = done.filter((d) => d.bad).length;
console.log(bad ? `${bad} of ${list.length} trips went wrong` : `all ${list.length} trips went well`);
process.exit(bad ? 1 : 0);
