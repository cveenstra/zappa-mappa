// The eight signs, drawn on a 24 x 24 field in the colour of the paper. Own drawings.
import { esc } from '../core/text.js';
import { IDEA } from '../data/ideas.js';

const GLYPH = {
  // a poodle, seen from the side
  dogs: '<circle cx="7.2" cy="7" r="3.1"/><path d="M3.1 7.6 6 6.4v3.2H4.1a1 1 0 0 1-1-1z"/><circle cx="9.3" cy="9.3" r="2.2"/><path d="M8.2 10.5h8.1v4.2H8.2z"/><circle cx="9.8" cy="13" r="3"/><circle cx="16.2" cy="12.9" r="2.5"/><path d="M8.6 14.6h1.5V18H8.6zM15.6 14.6h1.5V18h-1.5zM17.6 11.4l1.9-2.6 1.1.8-1.9 2.6z"/><circle cx="20.3" cy="7.9" r="1.8"/><circle cx="9.3" cy="18.6" r="1.6"/><circle cx="16.3" cy="18.6" r="1.6"/>',
  // a sofa from the front
  sofas: '<path d="M6 7.6A2.6 2.6 0 0 1 8.600 5h6.8A2.600 2.600 0 0 1 18 7.600V11.200a2.900 2.900 0 0 0-1.700 2.600v.7H7.700v-.7A2.900 2.900 0 0 0 6 11.200z"/><path d="M4.900 12a1.900 1.900 0 0 1 1.900 1.900v1.700h10.400v-1.700a1.900 1.900 0 1 1 3.100 1.500v2.700H3.700v-2.700A1.900 1.900 0 0 1 4.900 12z"/><path d="M5.300 18.700h1.700v1.500H5.300zM17 18.700h1.700v1.500H17z"/>',
  // a creature with two horns and bad teeth
  monsters: '<path fill-rule="evenodd" d="M5.200 3.600 8.100 6.700a9 9 0 0 1 7.800 0l2.900-3.100.6 5.500A8.600 8.600 0 0 1 20 12.300c0 4.800-3.300 8.100-8 8.100s-8-3.300-8-8.100a8.600 8.600 0 0 1 .6-3.200zM8.700 9.300a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zm6.600 0a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM6.900 14.400l1.500 2.800 1.600-2 2 2.400 2-2.400 1.600 2 1.500-2.800z"/>',
  // an eye that does not blink
  control: '<path fill-rule="evenodd" d="M12 5.800c4.600 0 8 2.800 9.700 6.200-1.700 3.400-5.100 6.200-9.700 6.200S4 15.400 2.300 12C4 8.600 7.400 5.800 12 5.800zm0 2.200a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/><circle cx="12" cy="12" r="2.100"/>',
  // a halo over a dollar
  preachers: '<path fill-rule="evenodd" d="M12 2.600c3.500 0 6 1 6 2.500s-2.500 2.500-6 2.500-6-1-6-2.500 2.500-2.500 6-2.500zm0 1.600c-2.500 0-4 .5-4 .9s1.500.9 4 .9 4-.5 4-.9-1.500-.9-4-.9z"/><path d="M11 8.800h2v1.300c1.900.3 3.200 1.500 3.300 3.300h-2.400c-.1-.9-.8-1.400-1.900-1.400s-1.800.4-1.800 1.100c0 .8.700 1 2.200 1.300 2.200.4 4.200 1.100 4.200 3.300 0 1.800-1.400 3-3.600 3.300v1.200h-2V21c-2.300-.3-3.700-1.600-3.700-3.600h2.400c.1 1.100.9 1.700 2.300 1.700 1.300 0 2.100-.5 2.100-1.300 0-.9-.9-1.100-2.500-1.400-2-.4-3.900-1-3.900-3.200 0-1.700 1.300-2.800 3.300-3.100z"/>',
  // a single with a big hole
  doowop: '<path fill-rule="evenodd" d="M12 2.800a9.200 9.200 0 1 1 0 18.400 9.200 9.200 0 0 1 0-18.400zm0 6a3.200 3.200 0 1 0 0 6.400 3.200 3.200 0 0 0 0-6.400z"/><path d="M5.100 12A6.900 6.900 0 0 1 12 5.100M18.900 12a6.900 6.900 0 0 1-6.900 6.900" fill="none" stroke="var(--sign)" stroke-width="1"/>',
  // two notes on a stave
  composer: '<path d="M2.600 6.400h18.800v1H2.600zM2.600 10.200h18.800v1H2.600zM2.600 14h18.800v1H2.600zM2.600 17.800h18.800v1H2.600z" opacity=".75"/><ellipse cx="7.900" cy="17" rx="2.700" ry="2.100" transform="rotate(-18 7.900 17)"/><ellipse cx="16.100" cy="14.600" rx="2.700" ry="2.100" transform="rotate(-18 16.100 14.600)"/><path d="M9.300 5.900 18.700 3.300v11.100h-1.500V6.600L10.800 8.400v8.400H9.300z"/>',
  // a note that comes round again
  tunes: '<path d="M12 3.200a8.800 8.800 0 0 1 8.100 5.300l1.600-.7-.6 4.600-4.100-2.300 1.400-.6A7 7 0 0 0 5.200 10.500l-1.700-.5A8.800 8.800 0 0 1 12 3.200zM12 20.800a8.800 8.800 0 0 1-8.100-5.300l-1.600.7.6-4.600 4.100 2.300-1.400.6a7 7 0 0 0 13.200-1.200l1.700.5a8.800 8.800 0 0 1-8.500 7z"/><path d="M11.200 7.600 15 6.800v1.900l-2.500.5v5.300a2 1.700 0 1 1-1.300-1.600z"/>'
};
export const hasGlyph = (id) => Object.hasOwn(GLYPH, id);
export const glyph = (id) => GLYPH[id] ?? '';

// The sign of an idea: a round one for the eight lines, a diamond with a letter for the small ones
export const sign = (id, cls = '') => (hasGlyph(id)
  ? `<svg class="sign ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="--sign:var(--l-${id})"><circle cx="12" cy="12" r="12" fill="var(--sign)"/><g fill="var(--onsign)" transform="translate(12 12) scale(.74) translate(-12 -12)">${GLYPH[id]}</g></svg>`
  : `<svg class="sign small ${cls}" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2.500" transform="rotate(45 12 12)" fill="var(--ink)"/><text x="12" y="16.600" text-anchor="middle" fill="var(--paper)">${esc(IDEA[id]?.short.charAt(0) ?? '?')}</text></svg>`);

// The lamps at the entrances: green = several guides send beginners here, red = leave it for later
export const lamp = (kind, cls = '') => `<svg class="lamp ${kind} ${cls}" viewBox="0 0 16 22" aria-hidden="true"><path d="M7 11h2v9h2.500v2h-7v-2H7z" fill="var(--ink)"/><circle cx="8" cy="7" r="6.300" fill="var(--lamp-${kind})" stroke="var(--ink)" stroke-width="1.400"/>${kind === 'red' ? '<path d="M4.500 6h7v2h-7z" fill="#fff"/>' : '<path d="M5 6.800A3.200 3.200 0 0 1 8 3.600" fill="none" stroke="#fff" stroke-width="1.400" stroke-linecap="round"/>'}</svg>`;

const line = (d) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const icon = {
  map: line('<path d="M6 3v18M12 3v9a6 6 0 0 0 6 6h2"/><circle cx="6" cy="8" r="2.300" fill="var(--bg,#fff)"/><circle cx="12" cy="8" r="2.300" fill="var(--bg,#fff)"/><circle cx="6" cy="16" r="2.300" fill="var(--bg,#fff)"/>'),
  bite: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.300 8.200C19.200 5.400 16.600 4 13.300 4H11C6.800 4 4 6.700 3.600 10.700L3 16.200c-.1 1-1.500 1-1.600 0a1 1 0 0 0-1.200.9c0 1.700 1.100 2.900 2.500 2.900 1.500 0 2.500-1 2.700-2.500l.2-1.800c.4.300.9.500 1.400.6V20h3.400v-3h3.800v3h3.400v-4.300c1.500-1.200 2.400-2.900 2.800-4.700l.500 2.600 1-.2zM7.600 9.900a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>',
  start: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M11 12.500h2V20h3v2H8v-2h3z"/><circle cx="12" cy="7.500" r="5.800"/></svg>',
  lines: line('<path d="M4 20V4M9.300 20V4M14.700 20V4M20 20V4"/>'),
  find: line('<circle cx="10.500" cy="10.500" r="6.500"/><path d="m20.500 20.500-5.200-5.200"/>'),
  back: line('<path d="M15 5l-7 7 7 7"/>'),
  next: line('<path d="M9 5l7 7-7 7"/>'),
  play: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7 4.500v15l12.500-7.500z"/></svg>',
  me: line('<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6"/>'),
  about: line('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.1"/>'),
  check: line('<path d="M4.500 12.500l5 5 10-11"/>'),
  out: line('<path d="M13 5h6v6M19 5l-9 9M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"/>'),
  change: line('<path d="M4 8h13l-3-3M20 16H7l3 3"/>')
};
