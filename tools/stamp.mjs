// Writes the list of files and a fingerprint of them into sw.js, so that a changed file always reaches people who use the map offline.
//   npm run stamp        do it before every release; a test fails when it was forgotten
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const SITE = new URL('../site/', import.meta.url);
const inside = (dir, re) => readdirSync(new URL(`${dir}/`, SITE)).filter((f) => re.test(f)).sort().map((f) => `${dir}/${f}`);
// Everything the map needs to run, and nothing else
export const files = () => ['index.html', 'style.css', 'manifest.webmanifest', ...inside('icons', /^icon.*\.(svg|png)$/), ...inside('fonts', /\.woff2$/), ...inside('js', /\.js$/), ...['core', 'data', 'ui'].flatMap((d) => inside(`js/${d}`, /\.js$/))];
export const stamped = (source, list = files()) => {
  const print = createHash('sha256');
  list.forEach((f) => print.update(f).update(readFileSync(new URL(f, SITE))));
  return source
    .replace(/const CACHE = '[^']*';/, `const CACHE = 'zm-${print.digest('hex').slice(0, 12)}';`)
    .replace(/const FILES = \[[^\]]*\];/, `const FILES = [\n  './', ${list.map((f) => `'${f}'`).join(', ')}\n];`);
};
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const at = new URL('sw.js', SITE);
  writeFileSync(at, stamped(readFileSync(at, 'utf8')));
  console.log(readFileSync(at, 'utf8').match(/const CACHE = '([^']*)'/)[1]);
}
