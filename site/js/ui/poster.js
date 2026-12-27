// The picture on the first screen. Own drawing: a sofa in the sky, a mountain with a face, eight lines. Most things in it can be tapped.
import { LANES } from '../data/ideas.js';
import { range } from '../core/text.js';
import { to } from '../core/route.js';

const G = 13, Y0 = 590, X0 = 1046, R0 = 86;
const way = (k) => `M-1200 ${Y0 + k * G}H${X0 - R0}A${R0 + k * G} ${R0 + k * G} 0 0 0 ${X0 + k * G} ${Y0 - R0}V-30`;
const bands = LANES.map((id, k) => `<path d="${way(k)}" stroke="var(--l-${id})"/>`).join('');
// stops: [x on the flat part, from lane, to lane]
const stops = [[96, 0, 3], [236, 2, 2], [404, 1, 5], [560, 4, 7], [716, 0, 1], [852, 3, 6]];
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="7.500"/>`;
const flat = stops.map(([x, a, b]) => `<path d="M${x} ${Y0 + a * G}V${Y0 + b * G}"/>${a === b ? dot(x, Y0 + a * G) : dot(x, Y0 + a * G) + dot(x, Y0 + b * G)}`).join('');
const up = [[430, 1, 4], [300, 0, 0], [196, 3, 7], [84, 2, 5]].map(([y, a, b]) => `<path d="M${X0 + a * G} ${y}H${X0 + b * G}"/>${a === b ? dot(X0 + a * G, y) : dot(X0 + a * G, y) + dot(X0 + b * G, y)}`).join('');

// the teeth hang from the upper lip, which is one bent line
const lip = (u) => [742, 852, 964].reduce((s, x, i) => s + x * [(1 - u) ** 2, 2 * u * (1 - u), u ** 2][i], 0);
const lipY = (u) => [500, 454, 504].reduce((s, y, i) => s + y * [(1 - u) ** 2, 2 * u * (1 - u), u ** 2][i], 0);
const teeth = range(8).map((n) => { const [a, b] = [0.1 + n * 0.1, 0.2 + n * 0.1]; return `M${lip(a).toFixed(1)} ${lipY(a).toFixed(1)}L${((lip(a) + lip(b)) / 2).toFixed(1)} ${(lipY((a + b) / 2) + (n % 3 === 1 ? 34 : 26)).toFixed(1)}L${lip(b).toFixed(1)} ${lipY(b).toFixed(1)}z`; }).join('');

// Also the sign of the whole thing: tools/icons.mjs draws the app icon with it
export const poodle = `<g fill="var(--fur)" stroke="var(--dark)" stroke-width="4.500" stroke-linejoin="round">
<path d="M136 100c14-8 20-22 17-38" fill="none" stroke-width="7"/><circle cx="153" cy="52" r="14"/>
<path d="M70 70c30-8 66 0 74 32 5 20-2 34-14 42H84z"/><path d="M104 142c-6-26 8-44 26-42 20 2 24 28 12 44z"/><circle cx="112" cy="146" r="11"/>
<path d="M62 92v50M80 96v48" fill="none" stroke-width="19" stroke-linecap="round"/><path d="M62 92v50M80 96v48" fill="none" stroke="var(--fur)" stroke-width="10" stroke-linecap="round"/>
<circle cx="62" cy="142" r="12"/><circle cx="83" cy="146" r="12"/>
<circle cx="57" cy="49" r="13" stroke="none"/><path d="M44 82a24 24 0 0 1 12-30 26 26 0 0 1 42 6 22 22 0 0 1 4 36 26 26 0 0 1-42 8 22 22 0 0 1-16-20z"/>
<path d="M50 44 16 50c-7 1-9 10-3 13l33 8z"/><circle cx="14" cy="53" r="6" fill="var(--dark)" stroke="none"/>
<path d="M44 34a22 22 0 0 1 20-30 24 24 0 0 1 36 10 20 20 0 0 1 2 32 24 24 0 0 1-32 12z"/>
<path d="M92 34c14 4 20 20 14 36-3 9-14 9-18 1-5-10-6-26-2-34z"/>
<circle cx="52" cy="40" r="4.500" fill="var(--dark)" stroke="none"/><path d="M42 92l36 7" stroke="var(--l-control)" stroke-width="8" stroke-linecap="round"/></g>`;

const sofa = `<g class="float"><a href="${to('line', 'sofas')}" aria-label="The sofa"><g transform="translate(560 262) rotate(-7)">
<path d="M26 118h22l-5 26H32zM232 118h22l-6 26h-11z" fill="var(--dark)"/>
<path d="M44 70C40 22 58 4 92 4h96c34 0 52 18 48 66z" fill="var(--sofa)"/>
<path d="M140 6v58M92 20l4 6M188 20l-4 6M92 42l4 6M188 42l-4 6" stroke="var(--sofa-dark)" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M38 66h204v32H38z" fill="var(--sofa-light)"/><path d="M140 66v32" stroke="var(--sofa-dark)" stroke-width="4"/>
<path d="M4 74c0-17 11-27 25-27s24 10 24 26v23h174V73c0-16 10-26 24-26s25 10 25 27c0 10-5 17-12 21v29H16V95C9 91 4 84 4 74z" fill="var(--sofa)"/>
<path d="M53 98h174" stroke="var(--sofa-dark)" stroke-width="4"/><circle cx="29" cy="72" r="9" fill="none" stroke="var(--sofa-dark)" stroke-width="4"/><circle cx="251" cy="72" r="9" fill="none" stroke="var(--sofa-dark)" stroke-width="4"/></g></a>
<a href="${to('line', 'dogs')}" aria-label="The poodle"><g transform="translate(600 160) rotate(-7)">${poodle}</g></a></g>`;

const mountain = `<a href="${to('line', 'mountain')}" aria-label="The mountain and his wife, a tree">
<path d="M470 612 602 470l44 22 92-150 40 26 74-168 66 92 34-22 88 172 52 24 128 146z" fill="var(--rock)"/>
<path d="M852 200l66 92 34-22 88 172 52 24 128 146H960l-46-120-32-30 14-80-44-70z" fill="var(--rock-dark)"/>
<path d="M852 200l-46 104 26-16 16 26 24-30 26 26 20-18z" fill="var(--snow)"/>
<path d="M764 404q32-26 66 0-32 26-66 0zM874 404q32-26 66 0-32 26-66 0z" fill="var(--snow)"/><circle cx="804" cy="404" r="11" fill="var(--dark)"/><circle cx="902" cy="404" r="11" fill="var(--dark)"/>
<path d="M752 380l84-10M868 370l84 12" stroke="var(--dark)" stroke-width="9" stroke-linecap="round"/>
<path d="M742 500q110-46 222 4-18 76-112 78-92-2-110-82z" fill="var(--dark)"/><path d="${teeth}" fill="var(--snow)"/><path d="M796 564l12-24 14 32 14-28 16 34 16-34 14 30 14-32 12 20q-24 18-56 18-30-2-56-16z" fill="var(--snow)"/>
<path d="M958 284q8-40 0-82" stroke="var(--trunk)" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M960 236q14-6 22-20" stroke="var(--trunk)" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="var(--leaf)"><circle cx="930" cy="196" r="27"/><circle cx="962" cy="180" r="34"/><circle cx="952" cy="150" r="26"/><circle cx="990" cy="200" r="22"/><circle cx="984" cy="160" r="22"/></g></a>`;

const shark = `<a href="${to('line', 'mudshark')}" aria-label="The mud shark"><path d="M330 586c6-34 24-54 58-62-10 20-8 42 6 62z" fill="var(--fin)" stroke="var(--dark)" stroke-width="4.500" stroke-linejoin="round"/></a>`;
const tweezers = `<a href="${to('line', 'tweezers')}" aria-label="The tweezers"><path d="M536 586 546 456q2-14 8-14t8 14l10 130h-9l-9-100-9 100z" fill="var(--steel)" stroke="var(--dark)" stroke-width="4" stroke-linejoin="round"/></a>`;
const train = `<g class="train"><rect x="118" y="${Y0 + 3 * G - 21}" width="84" height="29" rx="8" fill="var(--dark)"/><path d="M128 ${Y0 + 3 * G - 14}h13v10h-13zM146 ${Y0 + 3 * G - 14}h13v10h-13zM164 ${Y0 + 3 * G - 14}h13v10h-13z" fill="var(--snow)"/><circle cx="192" cy="${Y0 + 3 * G - 4}" r="4" fill="var(--lamp-green)"/></g>`;
const saucer = `<a href="${to('tune', 'Inca_Roads')}" aria-label="The flying saucer"><g transform="translate(884 82) rotate(9)"><ellipse cx="0" cy="0" rx="50" ry="13" fill="var(--steel)" stroke="var(--dark)" stroke-width="4"/><path d="M-22-9a22 20 0 0 1 44 0q-22 9-44 0z" fill="var(--snow)" stroke="var(--dark)" stroke-width="4"/><g fill="var(--l-control)"><circle cx="-28" cy="2" r="3.500"/><circle cx="0" cy="6" r="3.500"/><circle cx="28" cy="2" r="3.500"/></g></g></a>`;

// Which part of the picture to show. In a tall window the picture stands at the bottom and the words get the sky above it:
// `words` is where they end. In a wide one it stands on the right; the squarer the window, the further it moves over.
export const frame = ({ w, h, narrow, words = h * 0.55 }) => {
  if (!narrow) return { box: `${w / h < 1.6 ? -56 : 0} 0 1200 760`, fit: 'xMaxYMid slice' };
  const scale = Math.max(0.2, Math.min(w / 590, (h - words - 6) / 560));
  const [bw, bh] = [w / scale, h / scale];
  return { box: `${Math.round(1036 - bw)} ${Math.round(694 - bh)} ${Math.round(bw)} ${Math.round(bh)}`, fit: 'xMidYMax slice' };
};
const picture = ({ box, fit }) => `<svg class="scene" viewBox="${box}" preserveAspectRatio="${fit}" role="group" aria-label="A poodle on a flying sofa, a mountain with a face, and eight coloured lines">
<rect x="-1200" y="-1800" width="3600" height="3400" fill="var(--sky)"/><circle cx="852" cy="210" r="188" fill="var(--sun)"/>
<path d="M-1200 612V570l200-40 200 34 400-26 500-24 120 26 130-46 150 40 120-26 500 60 1000-10v60z" fill="var(--far)"/>
${mountain}${tweezers}<path d="M-1200 584h3600v900H-1200z" fill="var(--sand)"/>
${shark}<g fill="none" stroke-width="${G - 1.5}">${bands}</g><g fill="#fff" stroke="var(--dark)" stroke-width="3.500">${flat}${up}</g>${train}${saucer}${sofa}</svg>`;
export const poster = (size) => picture(frame(size));
