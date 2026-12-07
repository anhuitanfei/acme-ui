import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const port = process.argv[2] ?? '5181';
const label = process.argv[3] ?? 'react18';
const shotDir = process.argv[4] ?? fileURLToPath(new URL('../../docs-screenshots/v5.2', import.meta.url));
mkdirSync(shotDir, { recursive: true });

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
};

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1280, height: 960 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(String(error)));
page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));

await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
await page.waitForFunction(() => document.querySelector('d-input')?.shadowRoot?.querySelector('input'), null, { timeout: 10000 });
await page.waitForTimeout(300);

const injected = await page.evaluate(() => ({
  styles: document.querySelectorAll('#ui-kit-tokens').length,
  bg: getComputedStyle(document.documentElement).getPropertyValue('--ui-color-bg').trim(),
  bodyBg: getComputedStyle(document.body).backgroundColor,
}));
check('tokens injected once', injected.styles === 1, JSON.stringify(injected));
check('token variable resolves', injected.bg.length > 0, injected.bg);

const initial = await page.evaluate(() => {
  const sw = document.querySelector('d-switch');
  const table = document.querySelector('d-table');
  return {
    checked: sw.checked,
    checkedAttr: sw.getAttribute('checked'),
    columnsIsArray: Array.isArray(table.columns),
    columnsLength: table.columns?.length ?? -1,
    rowsLength: table.rows?.length ?? -1,
  };
});
check('boolean prop is real boolean', initial.checked === false, String(initial.checked));
check('false boolean rendered without attribute', initial.checkedAttr === null, String(initial.checkedAttr));
check('array prop stays array', initial.columnsIsArray && initial.columnsLength === 2, JSON.stringify(initial));

await page.locator('d-input input').fill('Acme');
await page.waitForTimeout(150);
const nameValue = (await page.locator('#name-value').textContent())?.trim();
check('input event updates state', nameValue === 'Acme', String(nameValue));

await page.locator('d-button#external button').click();
await page.waitForTimeout(200);
const external = await page.evaluate(() => ({
  prop: document.querySelector('d-input').value,
  field: document.querySelector('d-input').shadowRoot.querySelector('input').value,
  out: document.querySelector('#name-value')?.textContent?.trim(),
}));
check('external state updates element', external.prop === 'External' && external.field === 'External' && external.out === 'External', JSON.stringify(external));

await page.locator('d-switch button').click();
await page.waitForTimeout(150);
const switchState = await page.evaluate(() => ({
  checked: document.querySelector('d-switch').checked,
  text: document.querySelector('#enabled-value')?.textContent?.trim(),
}));
check('switch event updates state', switchState.checked === true && switchState.text === 'true', JSON.stringify(switchState));

const tableText = await page.evaluate(() => document.querySelector('d-table')?.shadowRoot?.textContent ?? '');
check('table renders rows', tableText.includes('Acme') && tableText.includes('Globex'), tableText.replace(/\s+/g, ' ').slice(0, 60));

await page.locator('d-button button').first().click();
await page.waitForSelector('m-picker .confirm', { state: 'visible' });
const pickerOpen = await page.evaluate(() => document.querySelector('m-picker').open);
check('picker opens through property', pickerOpen === true, String(pickerOpen));
await page.locator('m-picker .option').first().click();
await page.locator('m-picker .confirm').click();
await page.waitForTimeout(250);
const pickerState = await page.evaluate(() => ({
  open: document.querySelector('m-picker').open,
  picked: document.querySelector('#picked-value')?.textContent?.trim(),
  events: document.querySelector('#event-count')?.textContent?.trim(),
}));
check('picker confirm emits event', pickerState.open === false && pickerState.picked !== 'none', JSON.stringify(pickerState));
await page.evaluate(() => {
  window.__legacyConfirm = 0;
  document.querySelector('m-picker').addEventListener('d-confirm', () => {
    window.__legacyConfirm += 1;
  });
});
await page.locator('d-button button').first().click();
await page.waitForSelector('m-picker .confirm', { state: 'visible' });
await page.locator('m-picker .confirm').click();
await page.waitForTimeout(200);
const legacy = await page.evaluate(() => window.__legacyConfirm);
check('legacy d-confirm alias still fires', legacy === 1, String(legacy));

check('no console errors', errors.length === 0, errors.slice(0, 2).join(' | '));

await page.screenshot({ path: `${shotDir}/${label}.png`, fullPage: true });
console.log(`screenshot: ${shotDir}/${label}.png`);
console.log(`events: ${pickerState.events}`);
console.log(results.every((item) => item.ok) ? 'ALL PASS' : 'HAS FAILURES');
await browser.close();
process.exit(results.every((item) => item.ok) ? 0 : 1);
