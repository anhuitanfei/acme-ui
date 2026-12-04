import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BASE = 'http://127.0.0.1:4173';
const OUT = process.argv[2] ?? '/data/shared/ui-kit/docs-screenshots/v5.1-components';
mkdirSync(OUT, { recursive: true });

const newIds = [
  'autocomplete', 'input-number', 'cascader', 'tree-select', 'color-picker', 'mentions', 'form',
  'list', 'collapse', 'carousel', 'image', 'qrcode', 'watermark', 'calendar', 'transfer', 'splitter', 'comment',
  'menu', 'anchor', 'back-top', 'float-button', 'affix',
  'popconfirm', 'notification', 'result', 'spin', 'tour',
  'space', 'flex', 'grid', 'divider', 'tag', 'avatar-group',
  'picker', 'pull-refresh', 'notice-bar', 'index-bar', 'stepper', 'mobile-grid',
];

const mobileIds = new Set(['picker', 'pull-refresh', 'notice-bar', 'index-bar', 'stepper', 'mobile-grid']);
const sample = {
  essentials: ['spin', 'tag', 'avatar-group', 'result'],
  forms: ['input-number', 'cascader', 'form', 'autocomplete'],
  buttons: ['segmented', 'context-menu'],
  frameworks: ['toolbar', 'nav-bar'],
  navigation: ['menu', 'anchor', 'index-bar'],
  containers: ['popconfirm', 'notification', 'tour', 'pull-refresh'],
  data: ['list', 'calendar', 'transfer', 'comment'],
  charts: ['chart'],
  ai: ['command-palette'],
};

const errors = [];
const results = { pages: [], variants: [], consoleErrors: [], screenshots: [] };

function watch(page, label) {
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push({ label, type: 'console', text: message.text() });
      results.consoleErrors.push({ label, text: message.text() });
    }
  });
  page.on('pageerror', (error) => {
    errors.push({ label, type: 'pageerror', text: String(error) });
    results.consoleErrors.push({ label, text: String(error) });
  });
}

async function settle(page) {
  await page.waitForTimeout(420);
}

async function shot(page, name, selector) {
  const file = join(OUT, `${name}.png`);
  if (selector) await page.locator(selector).screenshot({ path: file });
  else await page.screenshot({ path: file, fullPage: false });
  results.screenshots.push(file);
}

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const page = await desktop.newPage();
watch(page, 'desktop');

await page.goto(`${BASE}/#/components`, { waitUntil: 'networkidle' });
await settle(page);
await shot(page, '00-overview-light', '.components-page');
await page.getByTestId('theme-toggle').click();
await settle(page);
await shot(page, '00-overview-dark', '.components-page');
await page.getByTestId('theme-toggle').click();
await settle(page);

for (const [category, ids] of Object.entries(sample)) {
  const section = page.locator(`#category-${category}`);
  if (await section.count()) {
    await section.scrollIntoViewIfNeeded();
    await settle(page);
    await shot(page, `category-${category}`, `#category-${category}`);
  }
}

for (const id of newIds) {
  const entryErrorsBefore = errors.length;
  await page.goto(`${BASE}/#/components/${id}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('[data-testid="component-page"]');
  await settle(page);
  const stage = await page.locator('[data-testid="preview-stage"]').count();
  const missing = await page.locator('.demo-missing').count();
  const props = await page.locator('.props-table tbody tr').count();
  const a11y = await page.locator('.a11y-list li').count();
  const copy = await page.locator('[data-testid="copy-code"]').count();
  const rawSvg = await page.evaluate(() =>
    [...document.querySelectorAll('[data-testid="preview-stage"] *')]
      .filter((element) => element.shadowRoot?.textContent?.includes('<svg'))
      .map((element) => element.tagName.toLowerCase()),
  );
  results.pages.push({ id, stage, missing, props, a11y, copy, rawSvg, errors: errors.length - entryErrorsBefore });
  if (sample[Object.keys(sample).find((category) => sample[category].includes(id))] && (!mobileIds.has(id))) {
    await shot(page, `component-${id}`, '[data-testid="component-page"]');
  }
  const variantTabs = page.locator('[data-testid="variant-tabs"] [role="tab"]');
  const count = await variantTabs.count();
  for (let index = 0; index < count; index += 1) {
    await variantTabs.nth(index).click();
    await settle(page);
    const label = (await variantTabs.nth(index).innerText()).trim().replace(/\s+/g, '-');
    const ok = (await page.locator('[data-testid="preview-stage"]').count()) === 1;
    results.variants.push({ id, variant: label, ok });
    if (!mobileIds.has(id) && ['tabs', 'table', 'upload', 'tooltip', 'breadcrumbs', 'tree', 'dialog', 'skeleton'].includes(id)) {
      await shot(page, `variant-${id}-${label}`, '[data-testid="component-page"]');
    }
  }
}

await page.goto(`${BASE}/#/components/calendar`, { waitUntil: 'networkidle' });
await page.waitForSelector('[data-testid="preview-stage"]');
await page.getByTestId('preview-theme-dark').click();
await settle(page);
await shot(page, '01-calendar-dark', '[data-testid="preview-stage"]');
await page.goto(`${BASE}/#/components/transfer`, { waitUntil: 'networkidle' });
await page.waitForSelector('[data-testid="preview-stage"]');
await page.getByTestId('preview-theme-dark').click();
await settle(page);
await shot(page, '01-transfer-dark', '[data-testid="preview-stage"]');

const enhanced = ['table', 'tabs', 'upload', 'tooltip', 'breadcrumbs', 'tree', 'dialog', 'skeleton'];
for (const id of enhanced) {
  await page.goto(`${BASE}/#/components/${id}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('[data-testid="component-page"]');
  await settle(page);
  const tabs = page.locator('[data-testid="variant-tabs"] [role="tab"]');
  const count = await tabs.count();
  const variantResults = [];
  for (let index = 0; index < count; index += 1) {
    await tabs.nth(index).click();
    await settle(page);
    const label = (await tabs.nth(index).innerText()).trim().replace(/\s+/g, '-');
    const stage = await page.locator('[data-testid="preview-stage"]').count();
    const missing = await page.locator('.demo-missing').count();
    variantResults.push({ label, stage, missing });
    results.variants.push({ id, variant: label, ok: stage === 1 && missing === 0 });
    await shot(page, `variant-${id}-${label}`, '[data-testid="preview-stage"]');
  }
  results.pages.push({ id: `variants:${id}`, stage: variantResults.every((item) => item.stage === 1) ? 1 : 0, missing: variantResults.reduce((total, item) => total + item.missing, 0), errors: 0 });
}

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const phone = await mobile.newPage();
watch(phone, 'mobile');
await phone.goto(`${BASE}/#/components`, { waitUntil: 'networkidle' });
await settle(phone);
await shot(phone, '02-overview-mobile', '.components-page');
for (const id of ['picker', 'index-bar', 'stepper', 'notice-bar', 'mobile-grid', 'pull-refresh']) {
  await phone.goto(`${BASE}/#/components/${id}`, { waitUntil: 'networkidle' });
  await phone.waitForSelector('[data-testid="component-page"]');
  await settle(phone);
  await shot(phone, `mobile-${id}`, '[data-testid="component-page"]');
}

await browser.close();
writeFileSync(join(OUT, 'acceptance-report.json'), JSON.stringify({ ...results, errors }, null, 2));
console.log(JSON.stringify({
  pages: results.pages.length,
  pageFailures: results.pages.filter((item) => item.stage !== 1 || item.missing !== 0 || item.errors || item.props === 0 || item.a11y === 0 || item.copy === 0 || item.rawSvg?.length),
  variantsChecked: results.variants.length,
  variantFailures: results.variants.filter((item) => !item.ok),
  consoleErrors: results.consoleErrors,
  screenshots: results.screenshots.length,
  out: OUT,
}, null, 2));
