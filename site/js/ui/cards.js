// The cards beside the map. Each function returns { title, tone, head, blocks, foot }: plain text in, plain text out.
// The shell measures the blocks and puts them on as many pages as the window needs.
import { ALBUMS, ALBUM, LATER, yearOf } from '../data/albums.js';
import { IDEAS, IDEA, MAIN, SMALL, LANES } from '../data/ideas.js';
import { GUIDES, GREEN_FROM, guideCount, namedBy, warnedBy } from '../data/guides.js';
import { TASTES, TASTE } from '../data/tastes.js';
import { SOURCES, SURE, RUDE, siteOf } from '../data/sources.js';
import { LINKS, LOOKED } from '../data/evidence.js';
import { TRACKS, PAGES } from '../data/tracks.js';
import { IDS, at, ideasAt, ideasOf, stopOf, songAt, songName, isDisguised, travellers, shared, wayBetween, nextFor } from '../core/graph.js';
import { later, TOTAL, biteIndex } from '../core/bites.js';
import { esc, curly, count, cap, plural, longDate, listen, firstSentence } from '../core/text.js';
import { to } from '../core/route.js';
import { search, meant } from '../core/search.js';
import { chips, pair } from '../core/paging.js';
import { sign, lamp, icon } from './signs.js';
import { lampOf } from './map.js';

const t = (s) => esc(curly(s));
const row = (kind, html) => ({ kind, html });                       // may stand side by side with its neighbours of the same kind
const years = (stops) => { const [a, b] = [yearOf(stops[0].on), yearOf(stops.at(-1).on)]; return a === b ? `${a}` : `${a} to ${b}`; };
// flip: on a phone the map comes first, not the words
const button = (href, words, { ic = '', after = '', cls = '', flip = false } = {}) => `<a class="btn ${cls}" href="${href}"${flip ? ' data-flip' : ''}>${ic}<span>${words}</span>${after}</a>`;
const two = (small, name) => `<small>${small}</small><b>${name}</b>`;
const step = (href, words, dir) => (href ? `<a class="btn step ${dir}" href="${href}" data-key="${dir}">${dir === 'back' ? icon.back : ''}<span>${words}</span>${dir === 'next' ? icon.next : ''}</a>` : `<span class="btn step ${dir} none" aria-hidden="true"></span>`);
export const outside = (words) => `<span class="label">${words} <small>(opens YouTube)</small></span>`;
const play = (song, by) => `<a class="play" href="${esc(listen(song, by))}" target="_blank" rel="noopener" aria-label="Look for ${t(song)} on YouTube">${icon.play}<span>${t(song)}</span></a>`;
export const ideaChip = (i, albumId = null, name = i.short) => `<a class="chip" href="${to('line', i.id, albumId)}">${sign(i.id)}<span>${t(name)}</span></a>`;
const albumRow = (id, more = '', href = to('stop', id)) => `<a class="line" href="${href}"><b class="yr">${yearOf(id)}</b><span class="what"><strong>${t(ALBUM[id].name)}</strong>${more ? `<small>${more}</small>` : ''}</span></a>`;
export const lookedUp = (claim) => {
  const links = [...new Map((LOOKED[claim] ?? []).map((n) => [LINKS[n], LINKS[n]])).values()];
  if (!links.length) return '';
  const names = links.map(siteOf);
  const label = (n) => (names.filter((x) => x === names[n]).length > 1 ? `${names[n]} ${names.slice(0, n + 1).filter((x) => x === names[n]).length}` : names[n]);
  return `<span class="src">Looked up: ${links.map((u, n) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(label(n))}</a>`).join(', ')}</span>`;
};
// The page of a record or of a song on donlope.net: everything known about it
const more = (words, path) => `<p class="proof"><span class="src">${words} <a href="https://www.donlope.net/fz/${path}.html" target="_blank" rel="noopener">donlope.net</a></span></p>`;
export const sureTag = (sure) => `<a class="sure ${sure}" href="${to('about', 'sure')}" title="${esc(SURE[sure].long)}">${esc(SURE[sure].name)}</a>`;
const songChip = (k, mark = songAt(k).length) => `<a class="chip song" href="${to('tune', k)}"><span>${t(songName(k))}</span><b>${mark}</b></a>`;
const actions = (...list) => `<div class="actions">${list.filter(Boolean).join('')}</div>`;

// How to read the map: the marks themselves, each with one sentence
export const legend = [
  [`<svg viewBox="0 0 46 40" aria-hidden="true"><path d="M7 0v40M15 0v40M23 0v40" stroke-width="7" fill="none" stroke="var(--l-doowop)"/><path d="M15 0v40" stroke-width="7" stroke="var(--l-dogs)"/><path d="M23 0v40" stroke-width="7" stroke="var(--l-composer)"/><path d="M31 0v40" stroke-width="7" stroke="var(--l-control)"/></svg>`,
    'Every colored line is something he kept coming back to: dogs, sofas, monsters, brain police. The sign in the same color says which.'],
  [`<svg viewBox="0 0 46 40" aria-hidden="true"><path d="M15 0v40" stroke-width="7" stroke="var(--l-dogs)"/><path d="M23 0v40" stroke-width="7" stroke="var(--l-composer)"/><path d="M31 0v40" stroke-width="7" stroke="var(--l-control)"/><path d="M15 20h16" stroke="var(--ink)" stroke-width="2.500"/><g fill="#fff" stroke="var(--ink)" stroke-width="1.800"><circle cx="15" cy="20" r="4.500"/><circle cx="31" cy="20" r="4.500"/></g></svg>`,
    `Every stop is a record, ${ALBUMS.length} in all, oldest first: down the column, then on to the next. A white dot means the idea turns up there.`],
  [`<span class="lamps">${lamp('green')}${lamp('red')}</span>`,
    `Green lamp: a good place to get on, say at least ${count(GREEN_FROM)} of ${count(GUIDES.length)} guides for beginners. Red lamp: leave it for later.`],
  [`<svg viewBox="0 0 46 40" aria-hidden="true"><path d="M11 0v34" stroke-width="7" stroke="var(--l-dogs)"/><path d="M19 0v34" stroke-width="7" stroke="var(--l-composer)"/><path d="M27 0v34" stroke-width="7" stroke="var(--l-control)"/><path d="M35 0v18" stroke-width="7" stroke="var(--l-doowop)"/><rect x="29.500" y="17" width="11" height="4" rx="1" fill="var(--ink)"/><rect x="4" y="32" width="30" height="8" rx="2.500" fill="var(--ink)"/></svg>`,
    'Wide black end: the lines go on at the top of the next column. Small black bar: this line ends here.']
];
const legendBlock = ([pic, words]) => `<div class="legend"><div class="pic">${pic}</div><p>${words}</p></div>`;

export const mapCard = () => ({
  title: 'The map', tone: null,
  head: '<h2>How to read this map</h2>',
  blocks: [...legend.map(legendBlock), chips('Tap anything. Good first taps:', [ideaChip(IDEA.dogs), ideaChip(IDEA.sofas), `<a class="chip song" href="${to('stop', 'hot-rats')}"><span>Hot Rats</span></a>`, songChip('King_Kong')])],
  foot: actions(button(to('bite'), 'One bite at a time', { ic: icon.bite, cls: 'main' }), button(to('start'), 'Where do I start?', { ic: icon.start }))
});

export const lineCard = (id) => {
  const i = IDEA[id];
  return {
    title: i.name, tone: id,
    head: `<p class="over">${sign(id)}<span>${t(i.name)}</span></p><h2>${t(i.ask)}</h2>`,
    blocks: [
      `<p class="big">${t(i.intro)}</p>`,
      `<p class="quiet">${cap(plural(i.stops.length, 'stop'))}, ${years(i.stops)}.</p>`,
      ...i.stops.map((s) => row('stop', albumRow(s.on, s.songs.length ? t(s.songs.slice(0, 2).join(' · ')) : '', to('line', id, s.on))))
    ],
    foot: actions(button(to('line', id, i.stops[0].on), 'Ride the line', { after: icon.next, cls: 'main' }), button(to('bite', 'idea', id), 'In bites', { ic: icon.bite }))
  };
};

export const stopCard = (id, on) => {
  const i = IDEA[id], s = stopOf(id, on), n = i.stops.indexOf(s);
  const [prev, next] = [i.stops[n - 1], i.stops[n + 1]];
  const others = ideasAt(on).filter((o) => o.id !== id);
  return {
    title: `${i.name}: ${ALBUM[on].name}`, tone: id,
    head: `<p class="over"><a href="${to('line', id)}">${sign(id)}<span>${t(i.name)}</span></a><span class="pos">stop ${n + 1} of ${i.stops.length}</span></p>${ribbon(i, n)}<h2><a href="${to('stop', on)}">${t(ALBUM[on].name)}</a> <small>${yearOf(on)}</small></h2>`,
    blocks: [
      `<p class="big">${t(s.text)}</p>`,
      ...(s.songs.length ? [`<div class="songs">${outside('Listen for')}${s.songs.slice(0, 4).map((x) => play(x)).join('')}</div>`] : []),
      `<p class="proof">${sureTag(s.sure)}${lookedUp(`${id}/${on}`)}</p>`,
      ...(n === i.stops.length - 1 ? [`<p class="closing">${t(i.close)}</p>`] : []),
      ...(others.length ? [chips('Change here for', others.map((o) => ideaChip(o, on)))] : [])
    ],
    foot: `<div class="steps">${step(prev ? to('line', id, prev.on) : to('line', id), prev ? two(yearOf(prev.on), t(ALBUM[prev.on].name)) : two('Back to', 'the start'), 'back')}${next ? step(to('line', id, next.on), two(later(on, next.on), t(ALBUM[next.on].name)), 'next') : step(to('lines'), two('The end. Take', 'another line'), 'next')}</div>`
  };
};
// The stops of one line as a row of dots, the open one filled
export const ribbon = (i, n) => `<div class="ribbon" style="--c:${LANES.includes(i.id) ? `var(--l-${i.id})` : 'var(--ink)'};--n:${i.stops.length}" aria-hidden="true">${i.stops.map((_, k) => `<i class="${k === n ? 'now' : k < n ? 'past' : ''}"></i>`).join('')}</div>`;

export const albumCard = (id, state) => {
  const a = ALBUM[id], n = at(id), kind = lampOf(id), good = guideCount(id), bad = warnedBy(id).length;
  const heard = state.heard.includes(id);
  const ideas = ideasAt(id), songs = travellers(id);
  const lampLine = kind === 'green' ? `<p class="lampline">${lamp('green')}<span>${cap(count(good))} of ${count(GUIDES.length)} guides send beginners here.</span></p>`
    : a.later || kind === 'red' ? `<p class="lampline">${kind === 'red' ? lamp('red') : ''}<span>${t(a.later ?? 'Leave it for later.')}</span></p>`
      : good ? `<p class="lampline"><span>${cap(count(good))} of ${count(GUIDES.length)} guides ${good === 1 ? 'sends' : 'send'} beginners here.</span></p>` : '';
  return {
    title: a.name, tone: null,
    head: `<p class="over"><span>${longDate(a.date)}</span><span class="pos">record ${n + 1} of ${ALBUMS.length}</span></p><h2>${t(a.title)}</h2>`,
    blocks: [
      `<p class="big">${t(a.text)}</p>`,
      `${lampLine}<p class="facts">${[t(a.by), cap(a.sort), RUDE[a.rude]].join(' · ')}</p>`,
      `<div class="songs">${outside('Start with')}${play(a.first, a.by.startsWith('The Mothers') ? 'Mothers Of Invention' : 'Frank Zappa')}</div>`,
      ...(ideas.length ? [chips('What comes by here', ideas.map((i) => ideaChip(i, id)))] : []),
      ...(songs.length ? [chips('Songs you will meet again', songs.slice(0, 8).map((k) => songChip(k)), { wide: 200 })] : []),
      actions(`<button class="btn toggle${heard ? ' on' : ''}" type="button" data-do="heard" data-id="${id}" aria-pressed="${heard}">${icon.check}<span>${heard ? 'I know this one' : 'Mark as heard'}</span></button>`, button(to('stop', id, 'songs'), `All ${plural(TRACKS[id].length, 'track')}`, { ic: icon.lines }), button(to('join', id), 'Link it with…', { ic: icon.change, flip: true })),
      `<p class="proof">${lookedUp(`album/${id}`)}</p>`
    ],
    foot: `<div class="steps">${step(n ? to('stop', IDS[n - 1]) : null, n ? two(yearOf(IDS[n - 1]), t(ALBUM[IDS[n - 1]].name)) : '', 'back')}${step(n < IDS.length - 1 ? to('stop', IDS[n + 1]) : null, n < IDS.length - 1 ? two(later(id, IDS[n + 1]), t(ALBUM[IDS[n + 1]].name)) : '', 'next')}</div>`
  };
};

// Every track of a record. The number behind it: on how many records of this map the song lives
export const tracksCard = (id) => {
  const often = (key) => (key ? songAt(key).length : 1);
  const line = ([title, key]) => {
    const words = `<span>${t(title)}${key && isDisguised(key, title) ? ` <small>see “${t(songName(key))}”</small>` : ''}</span>${often(key) > 1 ? `<b>${often(key)}</b>` : ''}`;
    return key ? `<a class="smallline track" href="${to('tune', key)}">${words}</a>` : `<p class="smallline track">${words}</p>`;
  };
  const known = TRACKS[id].filter(([, key]) => often(key) > 1).length;
  return {
    title: `Tracks on ${ALBUM[id].name}`, tone: null,
    head: `<p class="over"><a href="${to('stop', id)}">${icon.back}<span>${t(ALBUM[id].name)}</span></a><span class="pos">${yearOf(id)}</span></p><h2>${cap(plural(TRACKS[id].length, 'track'))}</h2>`,
    blocks: [
      `<p class="quiet">${known ? 'The number says on how many of these records you meet the song.' : 'You find these only here.'}</p>`,
      ...TRACKS[id].map((x) => row('track', line(x))),
      more('Words and notes:', `lyrics/${PAGES.albums[id]}`)
    ],
    foot: ''
  };
};

export const tuneCard = (key) => {
  const on = songAt(key), hidden = on.filter((s) => isDisguised(key, s.title)), ideas = ideasOf(key);
  return {
    title: songName(key), tone: null,
    head: `<p class="over"><span>${on.length > 1 ? 'A tune that comes back' : 'A song'}</span></p><h2>${t(songName(key))}</h2>`,
    blocks: [
      `<p class="big">${on.length === 1 ? 'You find it on one of these records.' : `You find it on ${count(on.length)} of these ${ALBUMS.length} records.`}${hidden.length ? ` ${hidden.length === on.length ? 'Always' : hidden.length === 1 ? 'Once' : `${cap(count(hidden.length))} times`} it goes by another name.` : ''}</p>`,
      ...on.map((s) => row('stop', albumRow(s.on, isDisguised(key, s.title) ? `as “${t(s.title)}”` : ''))),
      ...(ideas.length ? [chips('Lines that stop at this song', ideas.map(({ idea, on: there }) => ideaChip(idea, there)))] : []),
      `<div class="songs">${outside('Hear it')}${play(songName(key))}</div>`,
      more('The whole story:', `songs/${PAGES.songs[key] ?? key}`)
    ],
    foot: actions(button(to('line', 'tunes'), 'More tunes that come back', { ic: icon.change }))
  };
};

export const startCard = () => ({
  title: 'Where do I start?', tone: null,
  head: '<h2>Where do I start?</h2><p class="lead">With what you already like. Pick one and get three records, the easiest first.</p>',
  blocks: [
    ...TASTES.map((x) => row('tile', `<a class="tile" href="${to('start', x.id)}"><strong>${t(x.name)}</strong></a>`)),
    `<h3 class="between">What ${count(GUIDES.length)} guides for beginners say</h3>`,
    ...[...IDS].filter((id) => guideCount(id) >= GREEN_FROM).sort((p, q) => guideCount(q) - guideCount(p) || at(p) - at(q)).map((id) => row('vote', `<a class="votes" href="${to('stop', id)}" aria-label="${t(ALBUM[id].name)}: ${guideCount(id)} of ${GUIDES.length} guides"><span>${t(ALBUM[id].name)}</span><i style="--share:${guideCount(id) / GUIDES.length}"></i><b>${guideCount(id)}</b></a>`))
  ],
  foot: actions(button(to('stop', 'hot-rats'), 'Just tell me one: Hot Rats', { ic: icon.start, cls: 'main' }))
});

export const tasteCard = (id) => {
  const x = TASTE[id];
  return {
    title: x.name, tone: null,
    head: `<p class="over"><a href="${to('start')}">${icon.back}<span>All ways in</span></a></p><h2>${t(x.name)}</h2><p class="lead">“${t(x.say)}”</p>`,
    blocks: [...x.trip.map(([on, why, song = ALBUM[on].first], n) => `<div class="pick"><b class="num">${n + 1}</b><div><h3><a href="${to('stop', on)}">${t(ALBUM[on].name)}</a> <small>${yearOf(on)}</small></h3><p>${t(why)}</p>${play(song)}</div></div>`), '<p class="quiet">The little triangles open YouTube.</p>'],
    foot: actions(button(to('stop', x.trip[0][0]), `Go to ${t(ALBUM[x.trip[0][0]].name)}`, { after: icon.next, cls: 'main' }))
  };
};

export const linesCard = () => ({
  title: 'All lines', tone: null,
  head: '<h2>All lines</h2><p class="lead">Eight big ones on the map, and many small ones that only run when you call them.</p>',
  blocks: [
    ...LANES.map((id) => MAIN.find((i) => i.id === id)).map((i) => row('main', `<a class="mainline" href="${to('line', i.id)}">${sign(i.id)}<span><strong>${t(i.name)}</strong><small>${plural(i.stops.length, 'stop')}, ${years(i.stops)}</small></span></a>`)),
    '<h3 class="between">The small lines</h3>',
    ...[...SMALL].sort((p, q) => (p.name < q.name ? -1 : 1)).map((i) => row('small', `<a class="smallline" href="${to('line', i.id)}">${sign(i.id)}<span>${t(i.name)}</span><b>${i.stops.length}</b></a>`))
  ],
  foot: ''
});

export const findCard = (q) => {
  const rows = search(q).slice(0, 40);
  const hit = (r) => (r.kind === 'line' ? `<a class="hitrow" href="${to('line', r.id)}">${sign(r.id)}<span><strong>${t(r.name)}</strong><small>line, ${plural(IDEA[r.id].stops.length, 'stop')}</small></span></a>`
    : r.kind === 'stop' ? `<a class="hitrow" href="${to('stop', r.id)}"><b class="yr">${yearOf(r.id)}</b><span><strong>${t(r.name)}</strong><small>record, ${t(ALBUM[r.id].tag)}</small></span></a>`
      : r.kind === 'tune' ? `<a class="hitrow" href="${to('tune', r.id)}"><b class="yr note">♪</b><span><strong>${t(r.name)}</strong><small>song, on ${plural(songAt(r.id).length, 'record')}</small></span></a>`
        : r.kind === 'door' ? `<a class="hitrow" href="${to(...r.go)}">${icon.start}<span><strong>${t(r.name)}</strong><small>${t(r.what)}</small></span></a>`
          : r.kind === 'with' ? `<a class="hitrow" href="${to('stop', r.id)}"><b class="yr">${yearOf(r.id)}</b><span><strong>${t(ALBUM[r.id].name)}</strong><small>record, with ${t(r.name)}</small></span></a>`
            : `<a class="hitrow" href="${to('line', r.id, r.on)}">${sign(r.id)}<span><strong>${t(ALBUM[r.on].name)}</strong><small>stop on “${t(r.name)}”</small></span></a>`);
  const ask = ['poodle', 'King Kong', 'jazz', '1973', 'censorship', 'George Duke'];
  const near = rows.length && meant(q) ? ['<p class="quiet">Not quite what you typed, but close:</p>'] : [];
  return {
    title: 'Find', tone: null,
    head: `<h2><label for="q">Find something</label></h2><div class="field">${icon.find}<input id="q" type="search" placeholder="A record, a song, a person…" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`,
    blocks: rows.length ? [...near, ...rows.map((r) => row('stop', hit(r)))] : q.trim().length > 1 ? [`<p class="big">Nothing here called “${esc(q.trim())}”. Try one word: dog, jazz, Senate.</p>`, `<p class="quiet">Not every record is on this map. <a class="out" href="${to('about')}">What is on it</a></p>`] : [chips('For example', ask.map((x) => `<button class="chip word" type="button" data-do="ask" data-id="${esc(x)}"><span>${esc(x)}</span></button>`))],
    foot: ''
  };
};

// Why two records belong together: the songs on both, then for a line on both what each of them does there. The rarest lines first
const tie = (a, b, most) => {
  const { ideas, songs } = shared(a, b);
  const lines = [...ideas].sort((p, q) => p.stops.length - q.stops.length).slice(0, songs.length && most === 1 ? 0 : most);
  const tunes = songs.slice(0, most === 1 ? 2 : 6);
  const all = ideas.length + songs.length;
  const says = `${cap(plural(all, 'thing'))} in common${all > lines.length + tunes.length ? ', for example' : ''}`;
  const part = (i, on) => `<p><b>${t(ALBUM[on].name)}</b> ${t(firstSentence(stopOf(i.id, on).text, 60))}</p>`;
  return [
    tunes.length ? chips(`${says}${lines.length ? '. On both' : ''}`, tunes.map((k) => songChip(k, '♪')), { wide: 150, cls: 'tie' }) : `<p class="label tie">${says}</p>`,
    ...lines.map((i) => pair(`${ideaChip(i, b, i.name)}${part(i, a)}`, part(i, b), 'tie why'))
  ];
};
export const joinCard = (a, b) => {
  if (!b) {
    return {
      title: 'Link two records', tone: null, head: `<p class="over"><a href="${to('stop', a)}">${icon.back}<span>${t(ALBUM[a].name)}</span></a></p><h2>And now a second one</h2>`,
      blocks: [`<p class="big">Tap a second record on the map. You will see what ties it to ${t(ALBUM[a].name)}.</p>`, chips('Or pick one here', ['hot-rats', 'uncle-meat', 'one-size', 'yellow-shark', 'joes-garage'].filter((x) => x !== a).slice(0, 4).map((x) => `<a class="chip word" href="${to('join', a, x)}"><span>${t(ALBUM[x].name)}</span></a>`))],
      foot: ''
    };
  }
  const way = wayBetween(a, b);
  return {
    title: `${ALBUM[a].name} and ${ALBUM[b].name}`, tone: null,
    head: `<p class="over"><span>What ties them together</span></p><h2>${t(ALBUM[a].name)} <small>and</small> ${t(ALBUM[b].name)}</h2>`,
    blocks: way.length === 1 ? ['<p class="big">That is the same record twice. It agrees with itself completely.</p>'] : [
      `<p class="big">${way.length === 2 ? 'Straight across, no change needed.' : `No direct link. You change ${way.length === 3 ? 'once' : `${count(way.length - 2)} times`}.`}</p>`,
      ...way.flatMap((id, n) => [albumRow(id), ...(n < way.length - 1 ? tie(id, way[n + 1], way.length === 2 ? 3 : 1) : [])])
    ],
    foot: actions(button(to('join', a), 'Try another', { ic: icon.change, flip: true }), button(to('join', b, a), 'Turn around', {}))
  };
};

export const meCard = (state) => {
  const had = state.had.length;
  const next = nextFor(state.heard, (id) => guideCount(id) / 4 - warnedBy(id).length);
  return {
    title: 'You', tone: null,
    head: '<h2>Your trip so far</h2>',
    blocks: [
      `<div class="meter"><i style="--share:${had / TOTAL}"></i><p><b>${had}</b> of ${TOTAL} bites eaten${had ? '' : '. The elephant is waiting'}.</p></div>`,
      state.heard.length ? `<p class="big">${cap(plural(state.heard.length, 'record'))} heard.</p>` : '<p class="quiet">On the card of a record you can mark it as heard. Then you will find ideas here for the next one.</p>',
      ...(next.length ? [`<p class="label">Good next stops</p>`, ...next.map((id) => albumRow(id, t(ALBUM[id].tag)))] : []),
      `<div class="themes" role="group" aria-label="Colors"><span class="label">Colors</span>${[['auto', 'Like my device'], ['light', 'Light'], ['dark', 'Dark']].map(([k, n]) => `<button type="button" class="chip word${state.theme === k ? ' on' : ''}" data-do="theme" data-id="${k}" aria-pressed="${state.theme === k}"><span>${n}</span></button>`).join('')}</div>`,
      '<p class="quiet">All this is kept on this device only. Nothing is sent anywhere.</p>',
      '<p class="quiet">On an iPhone, Safari may erase your progress after a week away. To keep it, tap Share, then Add to Home Screen, and open the map from there. It starts a new count, so do it early.</p>'
    ],
    foot: actions(button(to('bite'), had ? 'Go on eating' : 'First bite', { ic: icon.bite, cls: 'main' }), had || state.heard.length ? '<button class="btn" type="button" data-do="over"><span>Start over…</span></button>' : '')
  };
};
export const sureToReset = () => ({
  title: 'Start over?', tone: null, head: '<h2>Start over?</h2>',
  blocks: ['<p class="big">Your bites and the records you marked will be forgotten on this device. That cannot be undone.</p>'],
  foot: actions(`<a class="btn main" href="${to('me')}">Keep them</a>`, '<button class="btn" type="button" data-do="reset"><span>Forget everything</span></button>')
});

export const aboutCard = () => ({
  title: 'About this map', tone: null,
  head: '<h2>About this map</h2>',
  blocks: [
    ...legend.map(legendBlock),
    '<h3 class="between">What is on it</h3>',
    `<p>Every album from his lifetime, with a set like Joe’s Garage as one stop, and ${count(LATER.length)} later ones, most of them finished or planned by himself.</p>`,
    '<p class="quiet">Not here: one best-of, three boxes of old records, and more than sixty albums that others put together after he died.</p>',
    '<h3 class="between" data-spot="sure">How sure is it?</h3>',
    ...Object.entries(SURE).map(([k, v]) => `<p><span class="sure ${k}">${esc(v.name)}</span> ${esc(v.long)}</p>`),
    '<h3 class="between">Where it was looked up</h3>',
    ...SOURCES.map((x) => `<a class="source" href="${esc(x.url)}" target="_blank" rel="noopener"><strong>${t(x.name)}</strong>${x.by ? ` <small>${t(x.by)}</small>` : ''}<span>${t(x.what)}</span></a>`),
    `<p class="quiet">The green lamps count twelve guides for beginners: ${GUIDES.map((g) => `<a href="${esc(g.url)}" target="_blank" rel="noopener">${t(g.name)}</a>`).join(', ')}.</p>`,
    '<p class="quiet">An unofficial map, made for fun. It has nothing to do with the Zappa family or their companies. All words and drawings on this page are its own; no lyrics, covers or recordings are used.</p>'
  ],
  foot: ''
});
