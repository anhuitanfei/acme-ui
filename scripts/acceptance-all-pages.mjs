import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';

const BASE = 'http://127.0.0.1:4173';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const consoleErrors = [];
page.on('console', (message) => message.type() === 'error' && consoleErrors.push({ url: page.url(), text: message.text() }));
page.on('pageerror', (error) => consoleErrors.push({ url: page.url(), text: String(error) }));

await page.goto(`${BASE}/#/components`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const ids = await page.locator('a.component-card').evaluateAll((cards) => cards.map((card) => card.getAttribute('data-component')));
const pages = [];
for (const id of ids) {
  await page.goto(`${BASE}/#/components/${id}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('[data-testid="component-page"]');
  await page.waitForTimeout(180);
  const data = await page.evaluate(() => ({
    stage: document.querySelectorAll('[data-testid="preview-stage"]').length,
    missing: document.querySelectorAll('.demo-missing').length,
    props: document.querySelectorAll('.props-table tbody tr').length,
    a11y: document.querySelectorAll('.a11y-list li').length,
    code: document.querySelectorAll('[data-testid="copy-code"]').length,
    rawSvg: [...document.querySelectorAll('[data-testid="preview-stage"] *')]
      .filter((element) => element.shadowRoot?.textContent?.includes('<svg'))
      .map((element) => element.tagName.toLowerCase()),
  }));
  pages.push({ id, ...data });
}
await browser.close();
const failures = pages.filter((item) => item.stage !== 1 || item.missing || item.props === 0 || item.a11y === 0 || item.code === 0 || item.rawSvg.length);
console.log(JSON.stringify({ count: pages.length, failures, consoleErrors }, null, 2));
