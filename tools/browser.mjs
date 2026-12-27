// A headless browser with the map in it, for the checks. ENGINE=webkit takes Safari's engine if playwright-core finds one.
import * as playwright from 'playwright-core';
import { serve } from './serve.mjs';

// width, height, touch
export const SIZES = [
  [1920, 1080], [1440, 900], [1280, 720], [1366, 640], [1024, 768], [2560, 1300], [900, 500], [820, 1180, true],
  [768, 1024, true], [430, 932, true], [390, 844, true], [375, 667, true], [360, 640, true], [320, 568, true], [932, 430, true], [844, 390, true], [667, 375, true], [568, 320, true]
];
export const nameOf = ([w, h, touch]) => `${w}x${h}${touch ? ' touch' : ''}`;

export const house = async () => {
  const site = await serve();
  const browser = await playwright[process.env.ENGINE ?? 'chromium'].launch();
  const open = async ([width, height, touch = false], { hash = '#/', worker = false, dark = false, ...more } = {}) => {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1, colorScheme: dark ? 'dark' : 'light', serviceWorkers: worker ? 'allow' : 'block', reducedMotion: 'reduce', ...more });
    context.setDefaultTimeout(5000);
    const page = await context.newPage();
    const faults = watch(page, site.url);
    await page.goto(`${site.url}${worker ? '' : '?nosw'}${hash}`);
    await page.waitForFunction(() => window.__zm);
    await page.evaluate(() => document.fonts.ready);
    return { page, context, faults };
  };
  return { url: site.url, browser, open, close: async () => { await browser.close(); await site.close(); } };
};
// Everything that must never happen on a page
export const watch = (page, home) => {
  const faults = [];
  page.on('pageerror', (e) => faults.push(`error: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') faults.push(`console: ${m.text()}`); });
  page.on('requestfailed', (r) => faults.push(`not loaded: ${r.url()}`));
  page.on('request', (r) => { if (!r.url().startsWith(home) && !r.url().startsWith('data:')) faults.push(`asks another place: ${r.url()}`); });
  return faults;
};
