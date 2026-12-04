import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';

const BASE = 'http://127.0.0.1:4173';
const failures = [];
const checks = [];
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await context.newPage();
const errors = [];
page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
page.on('pageerror', (error) => errors.push(String(error)));

const check = (name, value) => {
  checks.push({ name, value });
  if (!value) failures.push(name);
};

await page.goto(`${BASE}/#/components`, { waitUntil: 'networkidle' });
await page.keyboard.press('Control+k');
await page.waitForTimeout(400);
const palette = page.locator('d-command-palette');
check('palette opens', (await palette.getAttribute('open')) !== null);
await page.keyboard.type('qrcode');
await page.waitForTimeout(500);
const paletteText = await palette.evaluate((element) => element.shadowRoot?.textContent ?? '');
check('palette finds QRCode', paletteText.toLowerCase().includes('qrcode'));
await page.keyboard.press('Control+a');
await page.keyboard.type('autocomplete');
await page.waitForTimeout(500);
const paletteText2 = await palette.evaluate((element) => element.shadowRoot?.textContent ?? '');
check('palette finds Autocomplete', paletteText2.toLowerCase().includes('autocomplete'));
await page.keyboard.press('Escape');

await page.goto(`${BASE}/#/components/alert`, { waitUntil: 'networkidle' });
await page.getByTestId('preview-mobile-toggle').click();
await page.getByTestId('preview-theme-dark').click();
await page.getByTestId('preview-locale-en').click();
await page.waitForTimeout(400);
const stage = page.locator('[data-testid="preview-stage"]');
check('both-platform mobile preview', (await page.locator('[data-testid="preview-mobile"]').count()) === 1);
check('preview dark theme', (await stage.getAttribute('data-theme')) === 'dark');
check('preview english locale', (await stage.getAttribute('lang')) === 'en');
check('preview not missing', (await page.locator('.demo-missing').count()) === 0);

await page.goto(`${BASE}/#/components/cascader`, { waitUntil: 'networkidle' });
await page.getByTestId('copy-code').click();
await page.waitForTimeout(300);
const clip = await page.evaluate(() => navigator.clipboard.readText());
check('copyable code includes tag', clip.includes('<d-cascader'));

await page.goto(`${BASE}/#/components/form`, { waitUntil: 'networkidle' });
await page.getByTestId('preview-locale-en').click();
await page.waitForTimeout(300);
check('form preview has fields', (await page.locator('d-form d-form-item').count()) >= 2);

await browser.close();
console.log(JSON.stringify({ checks, failures, consoleErrors: errors }, null, 2));
