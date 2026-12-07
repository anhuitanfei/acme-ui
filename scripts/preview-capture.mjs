import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BASE = 'http://localhost:5000';
const OUT = '/data/shared/ui-kit/docs-screenshots/preview-2026-12-07';
mkdirSync(OUT, { recursive: true });

const shots = [];
const checks = [];
const consoleErrors = [];

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });

async function openPage({ width, height, theme }) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  await context.addInitScript((value) => localStorage.setItem('acme-theme', value), theme);
  const page = await context.newPage();
  return { context, page };
}

async function capture(page, label, file, setup) {
  if (setup) await setup();
  await page.waitForTimeout(500);
  const path = join(OUT, file);
  await page.screenshot({ path });
  const size = statSync(path).size;
  const state = await page.evaluate(() => {
    const main = document.querySelector('main, .app-shell, .prose, .components-page');
    const body = getComputedStyle(document.body);
    const mainStyle = main ? getComputedStyle(main) : null;
    return {
      text: document.body.innerText.trim().length,
      title: document.title,
      theme: document.documentElement.dataset.theme,
      bodyBg: body.backgroundColor,
      bodyColor: body.color,
      font: body.fontFamily,
      mainBg: mainStyle?.backgroundColor ?? '',
      mainColor: mainStyle?.color ?? '',
      scrollHeight: document.documentElement.scrollHeight,
      paletteOpen: document.querySelector('d-command-palette')?.hasAttribute('open') ?? false,
    };
  });
  const record = { label, file, bytes: size, ...state };
  shots.push(record);
  const legacy = ['rgb(245, 245, 245)', 'rgb(134, 134, 139)', 'rgb(255, 255, 255)'].includes(state.bodyBg);
  checks.push({ file, blank: state.text < 40 || size < 20000, legacyBodyBg: legacy, themeMatches: state.theme === (file.includes('dark') ? 'dark' : 'light') });
  return record;
}

async function goto(page, hash) {
  await page.goto(`${BASE}/${hash}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(450);
}

async function searchOpen(page) {
  await page.keyboard.press('Control+k');
  await page.waitForTimeout(600);
}

async function run(width, height, suffix) {
  const mobile = width === 390;
  const light = await openPage({ width, height, theme: 'light' });
  light.page.on('console', (message) => message.type() === 'error' && consoleErrors.push({ label: `light-${suffix}`, text: message.text() }));
  light.page.on('pageerror', (error) => consoleErrors.push({ label: `light-${suffix}`, text: String(error) }));

  await goto(light.page, '#/');
  await capture(light.page, `home-${suffix}-light`, `preview-${mobile ? '02' : '01'}-home-${mobile ? 'mobile-' : ''}light.png`);

  await goto(light.page, '#/components');
  await capture(light.page, `components-${suffix}-light`, `preview-${mobile ? '05' : '04'}-components-${mobile ? 'mobile-' : ''}light.png`);

  await goto(light.page, '#/components/table');
  await capture(light.page, `table-${suffix}-light`, `preview-${mobile ? '08' : '07'}-table-${mobile ? 'mobile-' : ''}light.png`);

  await goto(light.page, '#/components/picker');
  await capture(light.page, `picker-${suffix}-light`, `preview-${mobile ? '10' : '09'}-picker-${mobile ? 'mobile-' : ''}light.png`);

  await goto(light.page, '#/components');
  await capture(light.page, `search-${suffix}-light`, `preview-${mobile ? '12' : '11'}-search-${mobile ? 'mobile-' : ''}light.png`, () => searchOpen(light.page));
  await light.context.close();

  if (!mobile) {
    const dark = await openPage({ width, height, theme: 'dark' });
    dark.page.on('console', (message) => message.type() === 'error' && consoleErrors.push({ label: 'dark-desktop', text: message.text() }));
    dark.page.on('pageerror', (error) => consoleErrors.push({ label: 'dark-desktop', text: String(error) }));
    await goto(dark.page, '#/');
    await capture(dark.page, 'home-desktop-dark', 'preview-03-home-dark.png');
    await goto(dark.page, '#/components');
    await capture(dark.page, 'components-desktop-dark', 'preview-06-components-dark.png');
    await dark.context.close();
  }
}

await run(1440, 1000, 'desktop');
await run(390, 844, 'mobile');

await browser.close();
const report = { base: BASE, shots, checks, consoleErrors };
writeFileSync(join(OUT, 'preview-report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
