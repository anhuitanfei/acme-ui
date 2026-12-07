import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';

const BASE = 'http://localhost:5000';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));

const routes = ['#/', '#/components', '#/components/table', '#/components/picker', '#/design'];
const results = [];

for (const route of routes) {
  const response = await page.goto(`${BASE}/${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const state = await page.evaluate(() => ({
    hash: location.hash,
    title: document.title,
    h1: document.querySelector('h1')?.innerText.trim() ?? '',
    bodyText: document.body.innerText.trim().length,
  }));
  results.push({ route, mode: 'direct-load', status: response?.status(), ...state });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const reloadState = await page.evaluate(() => ({
    hash: location.hash,
    title: document.title,
    h1: document.querySelector('h1')?.innerText.trim() ?? '',
    bodyText: document.body.innerText.trim().length,
  }));
  results.push({ route, mode: 'reload', status: 200, ...reloadState });
}

await page.goto(`${BASE}/#/`, { waitUntil: 'networkidle' });
const switchResults = [];
for (const route of ['#/components', '#/components/table', '#/components/picker', '#/']) {
  await page.evaluate((r) => { location.hash = r; }, route);
  await page.waitForTimeout(700);
  switchResults.push(await page.evaluate(() => ({
    hash: location.hash,
    h1: document.querySelector('h1')?.innerText.trim() ?? '',
    bodyText: document.body.innerText.trim().length,
  })));
}

console.log(JSON.stringify({ results, switchResults, errors }, null, 2));
await browser.close();
