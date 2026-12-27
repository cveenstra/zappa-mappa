// The two screens that take the whole window: the welcome and the bites.
import { ALBUM, yearOf } from '../data/albums.js';
import { IDEAS, IDEA, LANES } from '../data/ideas.js';
import { BOX, OUTLINE, TILES } from '../data/tiles.js';
import { MENU } from '../data/elephant.js';
import { BITES, TOTAL, biteIndex, nextOf } from '../core/bites.js';
import { NAME, esc, curly, listen } from '../core/text.js';
import { to } from '../core/route.js';
import { sign, icon } from './signs.js';
import { sureTag, lookedUp, ribbon, outside } from './cards.js';
import { poster } from './poster.js';

const t = (s) => esc(curly(s));
export const biteHref = (b) => to('bite', ...b.id.split('/'));
// The color of a chapter: a line has its own, the small ones take turns with four soft ones
export const toneOf = (b) => (!b.idea ? 'var(--soft-0)' : LANES.includes(b.idea) ? `var(--l-${b.idea})` : `var(--soft-${MENU.indexOf(b.idea) % 4})`);
export const inkOf = (b) => (b.idea && LANES.includes(b.idea) ? `var(--o-${b.idea})` : 'var(--dark)');

const tones = BITES.map(toneOf);
export const elephant = (had, now = -1, label = '') => `<svg class="elephant" viewBox="${BOX.join(' ')}" role="img" aria-label="${esc(label)}"><clipPath id="hide"><path d="${OUTLINE}"/></clipPath><path d="${OUTLINE}" fill="var(--hide)"/>
<g clip-path="url(#hide)" stroke="var(--hide-line)" stroke-width=".9">${TILES.map((d, i) => `<path d="${d}" fill="${had.has(BITES[i].id) ? tones[i] : 'var(--hide)'}"${i === now ? ' class="now"' : ''}/>`).join('')}${now >= 0 ? `<path class="bitering" d="${TILES[now]}"/>` : ''}</g>
<path d="${OUTLINE}" fill="none" stroke="var(--dark)" stroke-width="3.200"/>
<path d="M136 66c22-16 52-8 60 18 8 28-4 60-26 72-10 5-18-2-20-12-4-22-30-20-34-44-2-14 6-26 20-34z" fill="none" stroke="var(--dark)" stroke-width="3" stroke-linejoin="round"/>
<circle cx="99" cy="94" r="4.200" fill="var(--dark)"/><path d="M89 84q8-7 18-3" fill="none" stroke="var(--dark)" stroke-width="2.600" stroke-linecap="round"/>
<path d="M97 138c-6 16-18 26-34 28 10-8 14-18 15-30z" fill="#fff" stroke="var(--dark)" stroke-width="2.600" stroke-linejoin="round"/></svg>`;

export const welcome = (state, size) => {
  const had = state.had.length, i = biteIndex(state.at);
  const line = i >= 0 && BITES[i].idea ? IDEA[BITES[i].idea].name : null;
  const go = had && i >= 0 ? `<span class="stack"><b>${line ? `Go on: ${t(line)}` : 'Go on eating'}</b><small>${had} of ${TOTAL} bites eaten</small></span>` : '<span>One bite at a time</span>';
  return {
    title: '', tone: null,
    html: `<div class="hello">${poster(size)}<div class="words"><h1>${NAME}</h1>
<p class="big">Frank Zappa’s records are full of things that come back: a dog, a sofa, a tune with a new hat on. <span class="more">He called it conceptual continuity. This map shows where they turn up.</span></p>
<p class="key">Every stop is a record. Every line is an idea he kept.</p>
<div class="ways"><a class="btn main" href="${i >= 0 && had ? biteHref(BITES[i]) : to('bite')}">${icon.bite}${go}</a><a class="btn" href="${to('start')}">${icon.start}<span>Where do I start?</span></a><a class="btn" href="${to('map')}">${icon.map}<span>Show me the map</span></a></div></div></div>`
  };
};

export const biteScreen = (id, state) => {
  const i = biteIndex(id), b = BITES[i], idea = b.idea ? IDEA[b.idea] : null;
  const had = new Set(state.had);
  const [prev, next] = [BITES[i - 1], BITES[i + 1]];
  const over = idea ? `${sign(b.idea)}<span>${t(idea.name)}</span>` : '<span>Before we start</span>';
  const pos = b.kind === 'stop' ? `stop ${b.n} of ${b.of}` : b.kind === 'intro' ? `new line, ${b.of} stops` : b.kind === 'opening' ? `${b.n} of ${b.of}` : '';
  const from = b.kind === 'intro' && b.from ? `<p class="tieline">${icon.change}<span>Changed at ${t(ALBUM[b.from.on].name)}, ${yearOf(b.from.on)}. It is on both lines.</span></p>` : '';
  const link = b.link ? `<p class="tieline"><span>${esc(b.link)}</span></p>` : '';
  const title = b.kind === 'stop' ? `${t(b.title)} <small>${yearOf(b.on)}</small>` : t(b.title);
  const change = b.kind === 'close' && b.next ? `<p class="tieline change">${icon.change}<span>Change at ${t(ALBUM[b.change].name)} for</span> <a class="chip" href="${to('bite', 'idea', b.next)}">${sign(b.next)}<span>${t(IDEA[b.next].name)}</span></a></p>`
    : b.kind === 'close' ? `<p class="tieline change"><span>${had.size >= TOTAL ? 'And that was the whole elephant. Well eaten.' : `That was the last bite. ${TOTAL - had.size} are still on the plate.`}</span></p>` : '';
  const songs = b.songs?.length ? `<p class="songs">${outside('Listen for')}${b.songs.slice(0, 4).map((s) => `<a class="play" href="${esc(listen(s))}" target="_blank" rel="noopener" aria-label="Look for ${t(s)} on YouTube">${icon.play}<span>${t(s)}</span></a>`).join('')}</p>` : '';
  const proof = b.sure || b.proof ? `<p class="proof">${b.sure ? sureTag(b.sure) : ''}${b.proof ? lookedUp(b.proof) : ''}</p>` : '';
  const there = b.kind === 'stop' ? to('line', b.idea, b.on) : idea ? to('line', b.idea) : to('map');
  const words = `Bite ${i + 1} of ${TOTAL}`;
  return {
    title: `${words}: ${b.title}`, tone: b.idea,
    html: `<div class="bites" style="--tone:${toneOf(b)};--ontone:${inkOf(b)}"><div class="plate">${elephant(had, i, `${words}. ${had.size} eaten.`)}<p class="count"><b>${words}</b><a href="${to('bite', 'menu')}">All ${IDEAS.length} lines</a></p></div>
<article class="bite" data-next="${next ? biteHref(next) : ''}"><div class="fit"><p class="over">${over}<span class="pos">${pos}</span></p>${b.kind === 'stop' ? ribbon(idea, b.n - 1) : ''}${from}${link}<h2>${title}</h2><p class="text">${t(b.text)}</p>${change}${songs}${proof}</div>
<div class="steps"><a class="btn step back${prev ? '' : ' none'}" href="${prev ? biteHref(prev) : to()}" data-key="back" aria-label="Back">${icon.back}<span>Back</span></a><a class="btn there" href="${there}" data-flip aria-label="On the map">${icon.map}<span class="long">On the map</span><span class="brief">Map</span></a>${next ? `<a class="btn step next main" href="${biteHref(next)}" data-key="next"><span>Next bite</span>${icon.next}</a>` : `<a class="btn step next main" href="${to('lines')}" data-key="next"><span>All lines</span>${icon.next}</a>`}</div></article></div>`
  };
};

// All chapters, each with its share eaten
export const menuCard = (state) => {
  const had = new Set(state.had);
  const part = (idea) => { const all = BITES.filter((b) => b.idea === idea); return all.filter((b) => had.has(b.id)).length / all.length; };
  const open = (idea) => biteHref(nextOf(had, idea));
  const row = (id, href, pic, name, share) => ({ kind: 'small', html: `<a class="smallline part${share === 1 ? ' done' : ''}" href="${href}" style="--share:${share}">${pic}<span>${name}</span><i></i></a>` });
  return {
    title: 'What is on the plate', tone: null,
    head: '<h2>What is on the plate</h2><p class="lead">In the order they are served. Start anywhere: each line opens where you left it.</p>',
    blocks: [row('opening', open(null), icon.bite, 'Before we start', part(null)), ...MENU.map((id) => row(id, open(id), sign(id), t(IDEA[id].name), part(id)))],
    foot: ''
  };
};
