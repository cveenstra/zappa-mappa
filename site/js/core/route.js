// The address after the # says what is on the screen, so Back, bookmarks and shared links just work.
const KINDS = ['map', 'line', 'stop', 'tune', 'start', 'lines', 'find', 'join', 'bite', 'me', 'about'];
export const parseRoute = (hash) => {
  const [kind = '', ...rest] = String(hash).replace(/^#?\/?/, '').split('/').map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
  return KINDS.includes(kind) ? { kind, a: rest[0] || null, b: rest[1] || null } : { kind: 'home', a: null, b: null };
};
export const to = (kind, ...rest) => `#/${[kind, ...rest].filter((x) => x !== null && x !== undefined && x !== '').map(encodeURIComponent).join('/')}`;
// Which of the five doors in the menu is the open one
export const doorOf = ({ kind }) => ({ map: 'map', stop: 'map', join: 'map', tune: 'map', line: 'lines', lines: 'lines', start: 'start', find: 'find', bite: 'bite' })[kind] ?? null;
