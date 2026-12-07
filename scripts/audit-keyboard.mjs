import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';
import { writeFileSync } from 'node:fs';

const ids = `button input select switch checkbox radio segmented table dialog sheet toast tooltip tabs pagination badge avatar search-field command-palette context-menu sidebar toolbar nav-bar tab-bar list-cell action-sheet search-bar alert swipe-action steps breadcrumbs slider date-picker upload rating progress skeleton empty statistic description-list timeline popover dropdown tree chart autocomplete input-number cascader tree-select color-picker mentions form list collapse carousel image qrcode watermark calendar menu anchor back-top float-button affix popconfirm notification result spin tour space flex grid divider transfer splitter comment tag avatar-group picker pull-refresh notice-bar index-bar stepper mobile-grid`.split(' ');

const BASE = 'http://localhost:5000';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();

const focusInfo = () =>
  page.evaluate(() => {
    let el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    if (!el || el === document.body) return '';
    const root = el.getRootNode();
    const label = el.getAttribute('aria-label') || el.getAttribute('part') || el.getAttribute('data-testid') || '';
    return `${el.tagName}:${label}:${root === document ? 'doc' : 'shadow'}`;
  });

const overlayState = () =>
  page.evaluate(() => {
    const stage = document.querySelector('[data-testid="preview-stage"]');
    if (!stage) return 'no-stage';
    const hosts = [...stage.querySelectorAll('d-dialog,d-sheet,d-command-palette,d-context-menu,d-dropdown,d-popover,d-popconfirm,d-tour,m-sheet,m-action-sheet,m-alert,m-picker')];
    return hosts
      .map((host) => {
        const open = host.hasAttribute('open') || host.getAttribute('open') === 'true';
        const panel = host.shadowRoot?.querySelector('.panel,.sheet,.menu');
        const style = panel ? getComputedStyle(panel) : null;
        return `${host.tagName}:open=${open}:vis=${style ? style.visibility : '-'}`;
      })
      .join('|');
  });

const openers = {
  'context-menu': '[data-testid="context-menu-trigger"]',
  'mobile-sheet': '[data-testid="sheet-trigger"]',
  'action-sheet': '[data-testid="action-sheet-trigger"]',
  'mobile-alert': '[data-testid="alert-trigger"]',
};

const overlayPages = {
  dialog: 'dialog',
  sheet: 'sheet',
  'command-palette': 'command-palette',
  'context-menu': 'context-menu',
  dropdown: 'dropdown',
  popover: 'popover',
  popconfirm: 'popconfirm',
  tour: 'tour',
  'mobile-sheet': 'sheet',
  'action-sheet': 'action-sheet',
  'mobile-alert': 'alert',
  picker: 'picker',
};

async function openOverlay(id) {
  if (id === 'dialog' || id === 'sheet') {
    await page.locator('[data-testid="preview-stage"] d-button').first().click().catch(() => {});
  } else if (id === 'mobile-sheet' || id === 'mobile-alert') {
    await page.locator('[data-testid="preview-mobile-toggle"]').click().catch(() => {});
    await page.waitForTimeout(300);
    await page.locator(openers[id]).first().click().catch(() => {});
  } else if (openers[id]) {
    await page.locator(openers[id]).first().click().catch(() => {});
  } else if (id === 'dropdown') {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-dropdown');
      host?.querySelector('d-button,button')?.click();
    });
  } else if (id === 'popover') {
    await page.locator('[data-testid="preview-stage"] d-popover d-button').first().click().catch(() => {});
  } else if (id === 'popconfirm') {
    await page.locator('[data-testid="preview-stage"] d-popconfirm d-button').first().click().catch(() => {});
  } else if (id === 'tour') {
    await page.locator('[data-testid="preview-stage"] d-button').first().click().catch(() => {});
  } else if (id === 'picker') {
    await page.locator('[data-testid="preview-stage"] m-picker').first().evaluate((host) => host.setAttribute('open', '')).catch(() => {});
    await page.locator('[data-testid="preview-stage"] .m-page button').first().click().catch(() => {});
  }
  await page.waitForTimeout(260);
}

const results = [];
let tabPages = 0;
let tabPass = 0;
for (const id of ids) {
  await page.goto(`${BASE}/#/components/${id}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(380);
  await page.mouse.click(8, 8);
  const seen = new Set();
  for (let i = 0; i < 8; i += 1) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(60);
    const info = await focusInfo();
    if (info) seen.add(info);
  }
  tabPages += 1;
  const pass = seen.size >= 2;
  if (pass) tabPass += 1;
  results.push({ id, kind: 'tab', pass, focusCount: seen.size });
}

let escPages = 0;
let escPass = 0;
for (const [id, route] of Object.entries(overlayPages)) {
  await page.goto(`${BASE}/#/components/${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(380);
  await openOverlay(id);
  const before = await overlayState();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(260);
  const after = await overlayState();
  const pass = before !== after && /open=false/.test(after);
  escPages += 1;
  if (pass) escPass += 1;
  results.push({ id, kind: 'escape', pass, before, after });
}

await page.goto(`${BASE}/#/components/button`, { waitUntil: 'networkidle' });
await page.waitForTimeout(380);
await page.mouse.click(8, 8);
let activated = false;
let focusedLabel = '';
for (let i = 0; i < 140; i += 1) {
  await page.keyboard.press('Tab');
  await page.waitForTimeout(50);
  const inStage = await page.evaluate(() => Boolean(document.activeElement?.closest('[data-testid="preview-stage"]')));
  if (!inStage) continue;
  const tag = await page.evaluate(() => document.activeElement?.tagName?.toLowerCase() ?? '');
  if (tag === 'd-button') {
    focusedLabel = await focusInfo();
    const before = await page.evaluate(() => document.querySelector('[data-testid="preview-stage"]')?.textContent ?? '');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(350);
    const after = await page.evaluate(() => document.body.textContent);
    activated = before !== after;
    if (activated) break;
  }
}
results.push({ id: 'button', kind: 'enter', pass: activated, focusedLabel });

writeFileSync('/tmp/keyboard-audit.json', JSON.stringify(results, null, 2));
console.log(`tab pages ${tabPass}/${tabPages}`);
const escFails = results.filter((r) => r.kind === 'escape' && !r.pass);
console.log(`escape ${escPages - escFails.length}/${escPages}`);
for (const fail of escFails) console.log(`ESC FAIL ${fail.id}: ${fail.before} -> ${fail.after}`);
const tabFails = results.filter((r) => r.kind === 'tab' && !r.pass);
if (tabFails.length) console.log('TAB FAIL', tabFails.map((r) => r.id).join(' '));
const enter = results.find((r) => r.kind === 'enter');
console.log(`enter activation ${enter.pass ? 'pass' : 'fail'} (${enter.focusedLabel})`);
await browser.close();
