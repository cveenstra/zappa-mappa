// The rules of the map, with nothing but numbers and words: pages, geometry, ways, bites, progress.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALBUMS, ALBUM, onMap, yearOf } from '../site/js/data/albums.js';
import { IDEA, IDEAS, LANES } from '../site/js/data/ideas.js';
import { MENU } from '../site/js/data/elephant.js';
import { SONGS } from '../site/js/data/tracks.js';
import * as T from '../site/js/core/text.js';
import { parseRoute, to, doorOf } from '../site/js/core/route.js';
import { paginate, tallest, isLead, columnsFor, inRows, chips, pair, cutChips } from '../site/js/core/paging.js';
import { mapLayout, lanePath, laneX, spot, LANE_COUNT } from '../site/js/core/layout.js';
import * as G from '../site/js/core/graph.js';
import { BITES, TOTAL, biteIndex, isBite, chapterOf, nextOf, nextOpen, later, meeting } from '../site/js/core/bites.js';
import * as S from '../site/js/core/state.js';
import { search, meant, plainly } from '../site/js/core/search.js';

// The same "random" numbers in every run
const dice = (seed) => { let x = seed; return () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; };
const none = (list, what = 'should be empty') => assert.deepEqual(list, [], what);

test('words: safe in a page, curly quotes, dates, counts', () => {
  assert.equal(T.esc(`<a href="x">Tom & 'Jerry'</a>`), '&lt;a href=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/a&gt;');
  assert.equal(T.curly(`He said "no", and it's "yes" ('maybe')`), 'He said “no”, and it’s “yes” (‘maybe’)');
  assert.equal(T.curly("Shut Up 'N Play Yer Guitar"), 'Shut Up ’N Play Yer Guitar');
  assert.equal(T.longDate('1974-07-22'), 'July 22, 1974');
  assert.deepEqual([T.count(0), T.count(12), T.count(13), T.plural(1, 'record'), T.plural(2, 'record'), T.plural(3, 'story', 'stories')], ['no', 'twelve', '13', 'one record', 'two records', 'three stories']);
  assert.deepEqual(T.chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.ok(T.listen("G-Spot Tornado (Live)").startsWith('https://www.youtube.com/results?search_query=Frank%20Zappa%20G-Spot%20Tornado'));
});

test('the first sentence of a text: a whole one, and more than a word or two', () => {
  const cases = [
    ['One long first sentence stands here. Then a second.', 'One long first sentence stands here.'],
    ['Late 1964. The first Mothers play in a bar. More.', 'Late 1964. The first Mothers play in a bar.'],
    ['On this evening he calls Mr. Green to the stage. More.', 'On this evening he calls Mr. Green to the stage.'],
    ['The dog of the old song comes back on Vol. 2 and barks. More.', 'The dog of the old song comes back on Vol. 2 and barks.'],
    ['Who are the brain police, he asks here? Nobody knows.', 'Who are the brain police, he asks here?'],
    ['A text without a dot', 'A text without a dot']
  ];
  assert.deepEqual(cases.map(([text]) => T.firstSentence(text)), cases.map(([, want]) => want));
  const all = IDEAS.flatMap((i) => i.stops.map((s) => [`${i.id}/${s.on}`, s.text, T.firstSentence(s.text, 60)]));
  none(all.filter(([, text, first]) => !text.startsWith(first) || !/[.!?][”’]?$/.test(first) || (first !== text && first.length < 60) || /\b(Mr|Mrs|Dr|St|Sgt|Jr|Vol|No)\.$/.test(first)).map(([id]) => id));
});

test('addresses: there and back again, and nonsense leads home', () => {
  [['line', 'dogs', 'roxy'], ['stop', 'hot-rats', null], ['tune', "Dog_Breath's/2", null], ['bite', 'idea', 'dogs'], ['find', null, null]].forEach(([kind, a, b]) => assert.deepEqual(parseRoute(to(kind, a, b)), { kind, a, b }));
  ['', '#', '#/', '#/nowhere', '#/%E0%A4%A', 'constructor', '#/__proto__/x'].forEach((h) => assert.equal(parseRoute(h).kind, 'home', h));
  assert.equal(parseRoute('#/stop/%E0%A4%A').a, '%E0%A4%A');
  assert.deepEqual(['map', 'stop', 'line', 'bite', 'me', 'home'].map((kind) => doorOf({ kind })), ['map', 'map', 'lines', 'bite', null, null]);
});

test('pages: every block once, in order, none too full, no heading left behind', () => {
  assert.deepEqual(paginate([30, 30, 30, 30], 100, 10), [[0, 1], [2, 3]]);
  assert.deepEqual(paginate([30, 30, 20, 60], 100, 0, new Set([2])), [[0, 1], [2, 3]]);
  assert.deepEqual(paginate([20, 60], 50, 0, new Set([0])), [[0], [1]], 'a block that fills a page alone');
  assert.deepEqual(paginate([], 100), []);
  const roll = dice(7);
  const bad = T.range(4000).flatMap((n) => {
    const heights = T.range(1 + Math.floor(roll() * 14)).map(() => 10 + Math.floor(roll() * 90));
    const leads = new Set(heights.flatMap((_, i) => (roll() < 0.25 && i < heights.length - 1 ? [i] : [])));
    const [room, gap] = [100 + Math.floor(roll() * 200), Math.floor(roll() * 14)];
    const pages = paginate(heights, room, gap, leads);
    const full = (p) => p.reduce((sum, i) => sum + heights[i], 0) + gap * (p.length - 1);
    const leadsOnly = (p) => p.slice(0, -1).every((i) => leads.has(i));
    return [
      ...(pages.flat().join() === heights.map((_, i) => i).join() ? [] : [`${n}: blocks lost or moved`]),
      ...pages.filter((p) => full(p) > room && !leadsOnly(p)).map((p) => `${n}: too full ${p}`),
      ...pages.slice(0, -1).filter((p) => leads.has(p.at(-1)) && !p.every((i) => leads.has(i))).map((p) => `${n}: heading last ${p}`)
    ];
  });
  none(bad.slice(0, 5));
  assert.deepEqual(['<h3 class="x">', '<p class="label">', '<p class="label tie">', '<p class="quiet">', '<h2>', '<p class="labels">'].map((h) => isLead(h)), [true, true, true, false, false, false]);
  assert.deepEqual(['<h3>', '<p class="label">', '<p class="label tie">'].map((h) => isLead(h, 200)), [true, true, false], 'in a low card the thing in common may start the next page');
});

test('chips: a long list is cut, nothing is lost, later pieces say so', () => {
  const list = T.range(40).map((i) => `<a>${i}</a>`);
  const cut = cutChips(['<p>x</p>', chips('Songs', list, { wide: 100 })], 300, 200);
  assert.equal(cut[0], '<p>x</p>');
  assert.deepEqual(cut.slice(1).flatMap((h) => h.match(/<a>\d+<\/a>/g)), list);
  none(cut.slice(1).filter((h) => h.match(/<a>/g).length > 9));
  assert.deepEqual(cut.slice(1).map((h) => h.includes('Songs (more)')), cut.slice(1).map((_, n) => n > 0));
  assert.equal(cutChips([chips('Songs', list)], 1200, 900).length, 1);
});

test('what must stay together: a block with its headings, and two texts only while there is room', () => {
  assert.equal(tallest([30, 50, 40]), 50);
  assert.equal(tallest([30, 50, 40], 10, new Set([1])), 100, 'heading, gap and block');
  assert.equal(tallest([20, 20, 60, 90], 5, new Set([0, 1])), 110, 'two headings in a row');
  assert.equal(tallest([]), 0);
  const roll = dice(11);
  // if the tallest thing fits, then no page is too full
  none(T.range(3000).flatMap((n) => {
    const heights = T.range(1 + Math.floor(roll() * 12)).map(() => 10 + Math.floor(roll() * 90));
    const leads = new Set(heights.flatMap((_, i) => (roll() < 0.3 && i < heights.length - 1 ? [i] : [])));
    const gap = Math.floor(roll() * 14), room = tallest(heights, gap, leads) + Math.floor(roll() * 60);
    return paginate(heights, room, gap, leads).filter((p) => p.reduce((sum, i) => sum + heights[i], 0) + gap * (p.length - 1) > room).map((p) => `${n}: ${p}`);
  }).slice(0, 5));
  const two = pair('<p>a</p>', '<p>b</p>', 'tie');
  assert.deepEqual(cutChips([two], 300, 600), ['<div class="tie"><p>a</p><p>b</p></div>']);
  assert.deepEqual(cutChips([two], 300, 300), ['<div class="tie"><p>a</p></div>', '<div class="tie"><p>b</p></div>']);
});

test('small blocks stand side by side when there is room, and only next to their own kind', () => {
  assert.deepEqual([columnsFor('small', 200), columnsFor('small', 400), columnsFor('small', 950), columnsFor('nothing', 950)], [1, 2, 4, 1]);
  const s = (html) => ({ kind: 'small', html });
  assert.deepEqual(inRows(['<p>', s('a'), s('b'), s('c'), '<h3>', s('d')], 400), ['<p>', '<div class="row of-small side2">ab</div>', '<div class="row of-small side2">c</div>', '<h3>', '<div class="row of-small side2">d</div>']);
  assert.deepEqual(inRows([s('a'), s('b')], 200), ['a', 'b']);
});

// Widths of the labels for 1px letters, roughly as wide as the real ones
const rough = (s) => s.length * 0.44;
const labels = { nameW: ALBUMS.map((a) => rough(onMap(a.id))), tagW: ALBUMS.map((a) => rough(`${yearOf(a.id)} · ${a.tag}`)), signW: LANES.map((id) => rough(IDEA[id].short)) };
const windows = [[360, 480, true], [320, 440, true], [390, 700, true], [430, 780, true], [768, 900, true], [820, 1060, true], [1024, 700, false], [880, 600, false], [1280, 640, false], [1440, 820, false], [1920, 1000, false], [2560, 1220, false], [700, 260, true], [844, 330, true]];

test('the map: every record has one place, inside the window, and no row is too thin', () => {
  windows.forEach(([w, h, touch]) => {
    const name = `${w}x${h}`;
    const L = mapLayout({ w, h, touch, ...labels });
    assert.ok(L, `${name}: no map`);
    assert.deepEqual(L.pages.flatMap((p) => p.cols.flatMap((c) => c.items)), ALBUMS.map((_, i) => i), name);
    ALBUMS.forEach((a, i) => {
      const { page, col, y } = spot(L, i);
      assert.equal(page, L.pageOf(i), `${name} ${a.id}`);
      assert.ok(y > 0 && y < h && col.x >= 0 && col.x + L.trunk + 20 + labels.nameW[i] * L.type <= w + 0.5, `${name} ${a.id} leaves the window`);
    });
    none(L.pages.filter((p) => p.rowH < (touch ? 36 : 25) - 0.01).map((p) => `${name} page ${p.p}: rows of ${p.rowH}`));
    assert.ok(L.type >= 14 && L.typeTag >= 13, `${name}: letters`);
  });
});

test('the eight signs are named, on the first page, and no name touches another one', () => {
  windows.filter(([, h]) => h > 400).forEach(([w, h, touch]) => {
    const name = `${w}x${h}`;
    const { pages } = mapLayout({ w, h, touch, ...labels });
    const { head } = pages[0];
    assert.ok(head, `${name}: no signs`);
    none(pages.slice(1).filter((p) => p.head).map((p) => p.p), 'signs on later pages');
    assert.equal(head.signs.length, LANE_COUNT);
    if (head.beside) return;
    head.signs.forEach((s, k) => head.signs.slice(k + 1).filter((t) => t.row === s.row).forEach((t) => assert.ok(t.nameX - t.half - s.nameX - s.half >= 3.9, `${name}: names touch at ${LANES[k]}`)));
    assert.ok(head.signs.every((s) => s.nameX + s.half <= w), `${name}: a name leaves the window`);
  });
});

test('a line is drawn down to its last stop and no further', () => {
  const L = mapLayout({ w: 1440, h: 820, ...labels });
  const last = G.at(IDEA.sofas.stops.at(-1).on);
  const k = LANES.indexOf('sofas');
  const drawn = L.pages.map((p) => lanePath(L, p, k, last)).join('');
  const { y, col } = spot(L, last);
  assert.ok(drawn.endsWith(`V${Math.round(y * 100) / 100}`));
  none(drawn.match(/NaN|undefined|Infinity/g) ?? []);
  assert.ok(laneX(L, col, k) > col.x && laneX(L, col, k) < col.x + L.trunk);
  assert.equal(lanePath(L, { ...L.pages[0], cols: L.pages[0].cols.slice(-1), head: null }, k, 0), '', 'a column after the end stays empty');
});

test('songs and ideas find each other across the records', () => {
  assert.ok(G.songAt('King_Kong').length >= 5);
  assert.equal(new Set(G.songAt('King_Kong').map((s) => s.on)).size, G.songAt('King_Kong').length);
  assert.ok(G.ideasAt('roxy').map((i) => i.id).includes('dogs'));
  assert.deepEqual(G.ideasAt('roxy').filter((i) => i.main).map((i) => i.id), LANES.filter((id) => G.stopOf(id, 'roxy')));
  assert.equal(G.stopOf('dogs', 'nowhere'), null);
  none(G.families.filter((k) => G.songAt(k).length < 2));
  const { ideas, songs } = G.shared('uncle-meat', 'just-another');
  assert.ok(ideas.length && songs.map(G.songName).some((x) => x.startsWith('Dog Breath')));
  assert.deepEqual(G.shared('just-another', 'uncle-meat').songs, songs, 'the same from both ends');
});

test('another name is more than another spelling', () => {
  const names = [['The Torture Never Stops', 'Rat Tomago', true], ['While You Were Out', 'While You Were Art II', true], ['Torture Never Stops', "The 'Torchum' Never Stops", true], ['Lonesome Cowboy Burt', 'Lonesome Cowboy Nando', true],
    ['City Of Tiny Lites', 'City Of Tiny Lights', false], ['Moggio', 'Mōggio', false], ['Cruising For Burgers', "Cruisin' For Burgers", false], ['The Black Page', 'Black Page #2', false], ['King Kong', 'King Kong (Live)', false]];
  const keyed = Object.fromEntries(Object.entries(SONGS).map(([k, v]) => [v, k]));
  none(names.filter(([song, title, other]) => G.isDisguised(keyed[song] ?? song, title) !== other).map((x) => x.join(' / ')));
  assert.deepEqual([T.distance('', 'abc'), T.distance('kitten', 'sitting'), T.distance('same', 'same')], [3, 3, 0]);
});

test('a song knows the lines that stop at it', () => {
  assert.deepEqual(G.ideasOf('King_Kong').map((x) => x.idea.id).includes('tunes'), true);
  none(Object.keys(SONGS).flatMap((k) => G.ideasOf(k).filter(({ idea, on }) => !G.stopOf(idea.id, on) || !G.songAt(k).some((s) => s.on === on)).map(({ idea }) => `${k} ${idea.id}`)));
  none(Object.keys(SONGS).filter((k) => new Set(G.ideasOf(k).map((x) => x.idea.id)).size !== G.ideasOf(k).length), 'a line twice');
});

test('from every record there is a way to every other one, and each step has a reason', () => {
  const ids = ALBUMS.map((a) => a.id);
  const ways = ids.flatMap((a) => ids.map((b) => [a, b, G.wayBetween(a, b)]));
  none(ways.filter(([a, b, w]) => !w || w[0] !== a || w.at(-1) !== b || new Set(w).size !== w.length).map(([a, b]) => `${a} to ${b}`));
  none(ways.flatMap(([, , w]) => w.slice(1).filter((id, n) => { const s = G.shared(w[n], id); return !s.ideas.length && !s.songs.length; })));
  assert.equal(G.wayBetween('roxy', 'nowhere'), null);
  // never longer than needed: a neighbour is one step away
  none(ids.flatMap((a) => G.neighbours(a).filter((b) => G.wayBetween(a, b).length !== 2)));
});

test('what to hear next: only new records, and nothing before the first one', () => {
  assert.deepEqual(G.nextFor([], () => 0), []);
  const next = G.nextFor(['hot-rats', 'roxy'], () => 0);
  assert.equal(next.length, 3);
  none(next.filter((id) => ['hot-rats', 'roxy'].includes(id) || !ALBUM[id]));
  assert.deepEqual(G.nextFor(ALBUMS.map((a) => a.id), () => 0), []);
});

test('bites: one after the other, each chapter from its question to its end, changing at a shared record', () => {
  assert.equal(TOTAL, BITES.length);
  none(BITES.filter((b, i) => biteIndex(b.id) !== i || !b.title || !b.text).map((b) => b.id));
  assert.deepEqual([...new Set(BITES.map(chapterOf))], T.range(MENU.length + 1));
  MENU.forEach((id) => {
    const own = BITES.filter((b) => b.idea === id);
    assert.deepEqual(own.map((b) => b.kind), ['intro', ...IDEA[id].stops.map(() => 'stop'), 'close'], id);
  });
  const closes = BITES.filter((b) => b.kind === 'close');
  none(closes.slice(0, -1).filter((b) => !b.change || !G.stopOf(b.idea, b.change) || !G.stopOf(b.next, b.change)).map((b) => b.id));
  assert.equal(closes.at(-1).next, null);
  // the change comes as late as possible on the first line, so the way back is short
  none(MENU.slice(1).filter((id, n) => { const both = IDEA[MENU[n]].stops.filter((s) => G.stopOf(id, s.on)); return meeting(MENU[n], id) !== both.at(-1).on; }), 'an earlier change than needed');
  assert.equal(meeting('dogs', 'dogs'), IDEA.dogs.stops.at(-1).on);
  none(BITES.filter((b) => b.text.length > 420).map((b) => `${b.id}: ${b.text.length} letters`), 'a bite is small');
});

test('how much later: the words between two stops', () => {
  assert.equal(later('freak-out', 'absolutely-free'), 'A year later');
  assert.equal(later('freak-out', 'roxy'), 'Eight years later');
  const same = ALBUMS.find((a, i) => ALBUMS[i + 1]?.date === a.date);
  if (same) assert.equal(later(same.id, ALBUMS[ALBUMS.indexOf(same) + 1].id), 'The same day');
  none(BITES.filter((b) => b.link && /minus|-\d|NaN|undefined/.test(b.link)).map((b) => b.id));
});

test('the next bite: the first one not had, from here on, then from the start', () => {
  const ids = BITES.map((b) => b.id);
  assert.equal(nextOpen(new Set()), 0);
  assert.equal(nextOpen(new Set(ids.slice(0, 3))), 3);
  assert.equal(nextOpen(new Set(ids.slice(5)), 5), 0);
  assert.equal(nextOpen(new Set(ids)), -1);
});

test('a chapter goes on at its first bite not had, and starts again when it is eaten', () => {
  const dogs = BITES.filter((b) => b.idea === 'dogs').map((b) => b.id);
  assert.equal(nextOf(new Set(), 'dogs').id, dogs[0]);
  assert.equal(nextOf(new Set(dogs.slice(0, 4)), 'dogs').id, dogs[4]);
  assert.equal(nextOf(new Set([dogs[0], dogs[2]]), 'dogs').id, dogs[1], 'a bite that was jumped over comes first');
  assert.equal(nextOf(new Set(dogs), 'dogs').id, dogs[0]);
  assert.equal(nextOf(new Set(), null).id, BITES[0].id, 'the opening is a chapter too');
});

test('progress: saved, read again, and whatever is broken in the storage is dropped', () => {
  const [a, b] = [BITES[0].id, BITES[7].id];
  const s = [(x) => S.eat(x, a), (x) => S.eat(S.arriveAt(x, b), b), (x) => S.toggleHeard(x, 'roxy'), (x) => S.setTheme(x, 'dark')].reduce((x, f) => f(x), S.FRESH);
  assert.deepEqual(S.readState(S.writeState(s)), s);
  assert.deepEqual(s, { v: 1, at: b, had: [a, b], heard: ['roxy'], theme: 'dark' });
  assert.deepEqual(S.FRESH, { v: 1, at: null, had: [], heard: [], theme: 'auto' }, 'the empty state is never touched');
  [null, undefined, '', 'null', '7', '"x"', '[]', '{', '{"had":7,"heard":{},"at":{},"theme":[]}', '{"had":["nope",3,null],"heard":["constructor","__proto__"],"at":"nope","theme":"pink"}'].forEach((junk) => assert.deepEqual(S.readState(junk), S.FRESH, String(junk)));
  assert.deepEqual(S.readState(JSON.stringify({ had: [a, a, 'gone/bite', b], at: b })).had, [a, b]);
  assert.equal(S.eat(s, a), s, 'nothing new, nothing written');
  assert.equal(S.eat(s, 'nope'), s);
  assert.equal(S.arriveAt(s, b), s);
  assert.deepEqual(S.toggleHeard(s, 'roxy').heard, []);
  assert.equal(S.toggleHeard(s, 'constructor'), s);
  assert.deepEqual(S.startOver(s), { ...S.FRESH, theme: 'dark' });
  assert.equal(S.share({ ...s, had: BITES.map((x) => x.id) }), 1);
});

test('two windows: bites add up, each keeps its place, and starting over in one starts over in both', () => {
  const [a, b, c] = BITES.map((x) => x.id);
  const mine = { ...S.FRESH, at: b, had: [a, b], heard: ['roxy'] };
  const theirs = { ...S.FRESH, at: c, had: [a, c], heard: ['money'], theme: 'dark' };
  assert.deepEqual(S.merge(mine, theirs), { v: 1, at: b, had: [a, c, b], heard: ['money'], theme: 'dark' });
  assert.deepEqual(S.merge(mine, S.startOver(theirs)), { ...S.FRESH, theme: 'dark' });
  assert.deepEqual(S.merge(theirs, theirs), theirs);
});

test('find: names first, accents and apostrophes do not matter, one letter is not a question', () => {
  const first = (q) => { const r = search(q)[0]; return r && `${r.kind}/${r.id}`; };
  assert.equal(first('hot rats'), 'stop/hot-rats');
  assert.equal(first('200 motels'), 'stop/motels', 'the short name is a name too');
  assert.equal(first('POODLE') !== undefined, true);
  assert.equal(first('dogs'), 'line/dogs');
  assert.equal(first('joes garage'), 'stop/joes-garage');
  assert.equal(first("joe’s garage"), 'stop/joes-garage');
  assert.equal(first('black page').startsWith('tune/'), true);
  assert.deepEqual(search('a'), []);
  assert.deepEqual(search('   '), []);
  assert.deepEqual(search('qqqqzzz'), []);
  assert.equal(plainly('Läther (1977): “Hey!”'), 'lather 1977 hey');
  none(ALBUMS.filter((a) => first(a.title) !== `stop/${a.id}` && !search(a.title).slice(0, 3).some((r) => r.id === a.id)).map((a) => a.id), 'records nobody can find');
  none(IDEAS.filter((i) => !search(i.name).slice(0, 3).some((r) => r.kind === 'line' && r.id === i.id)).map((i) => i.id), 'lines nobody can find');
});

// What people type who do not know the map yet, and what must be among the first five answers
const ASKED = {
  '200 motels': 'stop/motels', 'stage 2': 'stop/stage-2', 'roxy': 'stop/roxy', '1974': 'stop/roxy', 'lather': 'stop/lather', 'grand wazoo': 'stop/wazoo', 'over nite': 'stop/over-nite', 'tina turner': 'stop/over-nite',
  'yellow snow': 'tune/Don_t_Eat_The_Yellow_Snow', 'dancing fool': 'tune/Dancin_Fool', 'stinkfoot': 'tune/Stink-Foot', 'valley girl': 'tune/Valley_Girl', 'watermelon in easter hay': 'tune/Watermelon_In_Easter_Hay', 'king kong': 'tune/King_Kong',
  'poodle': 'line/dogs', 'puppy': 'line/dogs', 'couch': 'line/sofas', 'doowop': 'line/doowop', 'dental floss': 'line/tweezers', 'eskimo': 'line/snow', 'creamcheese': 'line/suzy', 'censorship': 'line/control', 'politics': 'line/presidents', 'religion': 'line/preachers', 'beatles': 'line/hippies', 'classical': 'line/composer', 'synclavier': 'line/computer', 'horror': 'line/monsters',
  'steve vai': 'with/tinsel', 'flo and eddie': 'with/fillmore', 'jean-luc ponty': 'with/hot-rats', 'george duke': 'with/chunga', 'moon unit': 'with/drowning-witch',
  'best album': 'door/start', 'where do i start': 'door/start', 'funny': 'door/start/laugh', 'kids': 'door/start/clean', 'guitar solo': 'door/start/guitar', 'jazz': 'door/start/jazz', 'conceptual continuity': 'door/bite/opening/name', 'sources': 'door/about',
  // with slips
  'cosmic debris': 'tune/Cosmik_Debris', 'zombie woof': 'tune/Zomby_Woof', 'peches en regalia': 'tune/Peaches_En_Regalia', 'inca rodes': 'tune/Inca_Roads', 'st alphonso': 'tune/St_Alfonzo_s_Pancake_Breakfast', 'weasles': 'stop/weasels', 'beefhart': 'line/beefheart', 'poodel': 'line/dogs'
};

test('find: what newcomers type, with their slips, leads to the right place', () => {
  const five = (q) => search(q).slice(0, 5).map((r) => `${r.kind}/${r.id}`);
  none(Object.entries(ASKED).filter(([q, want]) => !five(q).includes(want)).map(([q, want]) => `${q}: ${want} is not in ${five(q).join(' ')}`));
  none(Object.keys(ASKED).filter((q) => new Set(five(q)).size !== five(q).length && new Set(search(q).slice(0, 5).map((r) => `${r.kind}/${r.id}/${r.on ?? ''}`)).size !== five(q).length), 'the same answer twice');
});

test('find: words are only changed when nothing fits, and nonsense stays nonsense', () => {
  none(['poodle', 'king kong', 'steve vai', 'jazz', '1974', 'mud shark'].filter((q) => meant(q) !== null), 'changed without need');
  assert.deepEqual(['cosmic debris', 'zombie woof', 'weasles'].map(meant), ['cosmik debris', 'zomby woof', 'weasels']);
  none(['qqqqzzz', 'hilter', 'xylophone', 'aaaa bbbb', '1812', 'x'].filter((q) => search(q).length), 'an answer to nonsense');
  none(['constructor', '__proto__', '((((', '....', 'é'].filter((q) => !Array.isArray(search(q))));
  none([...ALBUMS.map((a) => a.title), ...IDEAS.map((i) => i.name), ...Object.values(SONGS)].filter((name) => meant(name) !== null), 'a name on the map counts as a slip');
});

test('find: one row for a record, however many people of that name are on it', () => {
  const rows = search('zappa').filter((r) => r.kind === 'with');
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
});
