// Draws the app icon and the picture that shows when somebody shares the link:  npm run icons   (--check: is icon.svg up to date?)
// The dog and the colours come from the page itself, so the icon can never drift away from it.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { LANES } from '../site/js/data/ideas.js';
import { poodle } from '../site/js/ui/poster.js';

const SITE = new URL('../site/', import.meta.url);
const css = readFileSync(new URL('style.css', SITE), 'utf8');
const light = css.slice(0, css.indexOf('@media (prefers-color-scheme: dark)'));
const colour = (name) => light.match(new RegExp(`--${name}: ([^;]+);`))[1];
export const flat = (svg) => svg.replace(/var\(--([\w-]+)\)/g, (_, name) => colour(name));

// A white dog in front of the eight lines
const W = 34, X = 256 - W * 4;
const bands = LANES.map((id, k) => `<path d="M${X + W * (k + 0.5)} 0v512" stroke="var(--l-${id})"/>`).join('');
export const icon = () => flat(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M0 0h512v512H0z" fill="var(--sky)"/><g stroke-width="${W - 3}">${bands}</g><g transform="translate(74 88) scale(2.1)">${poodle}</g></svg>\n`);

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const file = new URL('icons/icon.svg', SITE);
  if (process.argv.includes('--check')) {
    const same = readFileSync(file, 'utf8') === icon();
    console.log(same ? 'icon.svg is up to date' : 'icon.svg is old: npm run icons');
    process.exit(same ? 0 : 1);
  }
  const { chromium } = await import('playwright-core');
  const { serve } = await import('./serve.mjs');
  mkdirSync(new URL('icons/', SITE), { recursive: true });
  writeFileSync(file, icon());
  const { url, close } = await serve();
  const browser = await chromium.launch();
  const shoot = async (width, height, open, name) => {
    const page = await browser.newPage({ viewport: { width, height } });
    await open(page);
    await page.screenshot({ path: new URL(`icons/${name}`, SITE).pathname });
    await page.close();
  };
  for (const n of [180, 192, 512]) await shoot(n, n, (p) => p.setContent(`<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>${icon()}`), `icon-${n}.png`);
  // the welcome picture without its buttons, 1200 x 630 as the link previews want it
  await shoot(1200, 630, async (p) => {
    await p.goto(`${url}?nosw#/`);
    await p.waitForFunction(() => window.__zm);
    await p.evaluate(() => document.fonts.ready);
    await p.addStyleTag({ content: '.bar,.ways{display:none!important}body{grid-template-rows:minmax(0,1fr)!important}.words{padding-top:70px!important}.words h1{font-size:66px!important}.words p{font-size:25px!important}*{animation:none!important}' });
    await p.evaluate(() => window.__zm.render());
    await p.waitForTimeout(150);
  }, 'picture.png');
  // the map itself, for the README
  await shoot(1280, 720, async (p) => { await p.goto(`${url}?nosw#/line/dogs/roxy`); await p.waitForFunction(() => window.__zm); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); }, '../../docs/map.png');
  await browser.close();
  await close();
  console.log('icon.svg, icon-180.png, icon-192.png, icon-512.png, picture.png and docs/map.png drawn');
}
