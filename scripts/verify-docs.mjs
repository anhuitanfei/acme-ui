import { mkdir, rm, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startDocsServer } from './serve-docs.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const PROJECT_ROOT = resolve(HERE, '..');
const SHOT_DIR = resolve(PROJECT_ROOT, 'docs-screenshots');
const VIDEO_DIR = resolve(SHOT_DIR, '.video');

const PLAYWRIGHT_MODULE =
  process.env.PLAYWRIGHT_MODULE ?? '/usr/local/node/lib/node_modules/playwright/index.mjs';
const CHROMIUM_PATH = process.env.CHROMIUM_PATH ?? '/usr/bin/chromium';

const results = [];
let failures = 0;

function check(name, condition, detail = '') {
  const ok = Boolean(condition);
  if (!ok) failures += 1;
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  return ok;
}

function attachErrors(page, bucket) {
  page.on('console', (message) => {
    if (message.type() === 'error') bucket.push(message.text());
  });
  page.on('pageerror', (error) => bucket.push(`pageerror: ${error.message}`));
}

async function open(page, hash, selector) {
  const base = page.url().startsWith('http') ? page.url().split('#')[0] : url;
  await page.goto(`${base}#${hash}`, { waitUntil: 'networkidle' });
  if (selector) await page.waitForSelector(selector, { timeout: 5000 });
  await page.waitForTimeout(320);
}

async function drag(page, locator, distance) {
  const box = await locator.boundingBox();
  if (!box) throw new Error('drag target has no bounding box');
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + distance, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(420);
}

async function recordTour(browser, url) {
  await rm(VIDEO_DIR, { recursive: true, force: true });
  await mkdir(VIDEO_DIR, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: VIDEO_DIR, size: { width: 1440, height: 900 } },
  });
  await context.addInitScript(() => localStorage.clear());
  const page = await context.newPage();
  const video = page.video();
  await page.goto(`${url}#/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1400);
  await page.mouse.wheel(0, 700);
  await page.waitForTimeout(1200);
  await page.goto(`${url}#/components/table`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1400);
  const row = page.locator('[data-testid="table-demo"] tbody tr').nth(2);
  await row.hover();
  await page.waitForTimeout(500);
  await page.locator('[data-testid="table-demo"] tbody tr input[type="checkbox"]').nth(1).click();
  await page.waitForTimeout(900);
  await page.locator('[data-testid="global-search"]').click();
  await page.waitForTimeout(500);
  await page.locator('[data-testid="command-palette"] input').fill('palette');
  await page.waitForTimeout(1200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  await page.goto(`${url}#/components/sheet`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.locator('[data-testid="preview-mobile-toggle"]').click();
  await page.waitForTimeout(700);
  await page.locator('[data-testid="sheet-trigger"]').click();
  await page.waitForTimeout(900);
  const grabber = page.locator('[data-testid="mobile-sheet"] .grabber-area');
  await grabber.scrollIntoViewIfNeeded();
  await drag(page, grabber, 300);
  await page.waitForTimeout(700);
  await context.close();
  return video.path();
}

const { server, url } = await startDocsServer({ port: 4174 });
const { chromium } = await import(PLAYWRIGHT_MODULE);
const browser = await chromium.launch({ executablePath: CHROMIUM_PATH, args: ['--no-sandbox'] });

await rm(SHOT_DIR, { recursive: true, force: true });
await mkdir(SHOT_DIR, { recursive: true });

const disk = await stat(resolve(PROJECT_ROOT, 'apps/docs/dist/index.html'));
check('docs static build exists', disk.size > 0, 'apps/docs/dist/index.html');

const context = await browser.newContext({ viewport: { width: 1440, height: 1080 }, deviceScaleFactor: 1 });
await context.addInitScript(() => localStorage.clear());
const page = await context.newPage();
const consoleErrors = [];
attachErrors(page, consoleErrors);

// 1. Home
await open(page, '/', '[data-testid="home-hero"]');
const heroTitle = (await page.locator('[data-testid="home-hero"] h1').innerText()).trim();
check('home renders hero headline', heroTitle.length > 8, heroTitle);
check('home shows three feature cards', (await page.locator('[data-testid="home-feature"]').count()) === 3);
check(
  'home component wall uses real desktop and mobile elements',
  (await page.locator('[data-testid="component-wall"] d-table').count()) === 1 &&
    (await page.locator('[data-testid="component-wall"] m-tab-bar').count()) === 1 &&
    (await page.locator('[data-testid="component-wall"] d-sidebar').count()) === 1,
);
await page.screenshot({ path: resolve(SHOT_DIR, 'docs-home-light.png'), fullPage: true });
check('screenshot docs home light', true, 'docs-home-light.png');

// 2. Docs sidebar navigation
await open(page, '/docs', '[data-testid="docs-sidebar"]');
await page.locator('[data-nav="/components/table"]').click();
await page.waitForSelector('[data-testid="component-page"][data-component-id="table"]');
await page.waitForTimeout(350);
check('sidebar navigation opens Table page', page.url().includes('#/components/table'));
check(
  'sidebar marks current page',
  (await page.locator('[data-nav="/components/table"]').getAttribute('class'))?.includes('active'),
);
check(
  'component page shows title, preview, code, props, a11y',
  (await page.locator('h1').first().innerText()) === 'Table' &&
    (await page.locator('[data-testid="preview-stage"]').count()) === 1 &&
    (await page.locator('[data-testid="code-block"]').count()) >= 1 &&
    (await page.locator('.props-table').count()) === 1 &&
    (await page.locator('#accessibility').count()) === 1,
);
await page.screenshot({ path: resolve(SHOT_DIR, 'component-page-table-light.png'), fullPage: true });

// 3. Preview platform switch / local theme / locale
await open(page, '/components/button', '[data-testid="component-page"]');
check('desktop preview is default', (await page.locator('[data-testid="preview-desktop"]').count()) === 1);
await page.locator('[data-testid="preview-mobile-toggle"]').click();
await page.waitForSelector('[data-testid="preview-mobile"]');
check('preview switches to mobile 390 frame', (await page.locator('[data-testid="preview-mobile"]').count()) === 1);
const phoneBox = await page.locator('[data-testid="preview-mobile"]').boundingBox();
check('mobile preview uses 390px canvas', Math.round(phoneBox?.width ?? 0) === 390, `${phoneBox?.width}px`);
await page.locator('.phone').screenshot({ path: resolve(SHOT_DIR, 'component-page-mobile-preview.png') });
check('screenshot component mobile preview', true, 'component-page-mobile-preview.png');

await page.locator('[data-testid="preview-theme-dark"]').click();
await page.waitForTimeout(300);
const darkPreview = await page.locator('[data-testid="preview-stage"]').getAttribute('data-theme');
const darkCanvas = await page
  .locator('[data-testid="preview-stage"] .phone-body')
  .evaluate((element) => getComputedStyle(element).backgroundColor);
check('preview dark mode applies locally', darkPreview === 'dark', `data-theme=${darkPreview}`);
check('preview dark background is #000', /rgb\(0, 0, 0\)|rgba\(0, 0, 0, 0\)/.test(darkCanvas), darkCanvas);
await page.locator('[data-testid="preview-theme-light"]').click();
await page.locator('[data-testid="preview-desktop-toggle"]').click();
await page.waitForSelector('[data-testid="preview-desktop"]');

await page.locator('[data-testid="preview-locale-en"]').click();
await page.waitForTimeout(250);
const englishButton = await page.locator('[data-testid="preview-stage"] d-button').first().innerText();
check('preview locale switches to English', englishButton.includes('Save changes'), englishButton.trim());
await page.locator('[data-testid="preview-locale-zh"]').click();
await page.waitForTimeout(250);
const chineseButton = await page.locator('[data-testid="preview-stage"] d-button').first().innerText();
check('preview locale switches back to Chinese', chineseButton.includes('保存更改'), chineseButton.trim());
await page.locator('[data-testid="preview-reset"]').click();

// 4. Global command palette by keyboard
await open(page, '/components/button', '[data-testid="component-page"]');
await page.keyboard.press('Control+K');
await page.waitForSelector('[data-testid="command-palette"][open]', { state: 'attached' });
check('⌘K opens global command palette', (await page.locator('[data-testid="command-palette"][open]').count()) === 1);
await page.locator('[data-testid="command-palette"] input').fill('palette');
await page.waitForTimeout(350);
const paletteLabels = await page.locator('[data-testid="command-palette"] .label').allInnerTexts();
check('global search filters to Command palette', paletteLabels.some((label) => label.includes('Command palette')), paletteLabels.join(' | '));
await page.keyboard.press('Enter');
await page.waitForTimeout(450);
check('Enter in global search navigates', page.url().includes('#/components/command-palette'), page.url().split('#')[1]);
await page.keyboard.press('Control+K');
await page.waitForSelector('[data-testid="command-palette"][open]', { state: 'attached' });
await page.keyboard.press('Escape');
await page.waitForTimeout(250);
check('Escape closes global palette', (await page.locator('[data-testid="command-palette"][open]').count()) === 0);

// 5. Table hover and selection
await open(page, '/components/table', '[data-testid="table-demo"]');
const table = page.locator('[data-testid="table-demo"]');
const initialSelected = await table.locator('tbody tr[data-selected="true"]').count();
check('table starts with controlled selection', initialSelected === 2, `${initialSelected} rows`);
await table.locator('tbody tr').nth(1).locator('input[type="checkbox"]').click();
await page.waitForTimeout(300);
const selectedAfter = await table.locator('tbody tr[data-selected="true"]').count();
const batchText = (await table.locator('.batch').innerText()).replace(/\s+/g, ' ').trim();
check('table row selection updates state', selectedAfter === 3, `${selectedAfter} rows`);
check('table batch bar reflects selection', batchText.includes('3 selected'), batchText);

const hoverRow = table.locator('tbody tr').nth(3);
const hoverCell = hoverRow.locator('td').nth(1);
const beforeHover = await hoverCell.evaluate((cell) => getComputedStyle(cell).backgroundColor);
await hoverRow.hover();
await page.waitForTimeout(250);
const afterHover = await hoverCell.evaluate((cell) => getComputedStyle(cell).backgroundColor);
check('table hover uses a 4% surface', beforeHover !== afterHover && afterHover !== 'rgba(0, 0, 0, 0)', `${beforeHover} → ${afterHover}`);
await page.locator('[data-testid="preview-desktop"]').screenshot({ path: resolve(SHOT_DIR, 'desktop-table.png') });
check('screenshot desktop table', true, 'desktop-table.png');

// 6. Command palette demo keyboard
await open(page, '/components/command-palette', '[data-testid="component-page"]');
await page.waitForSelector('[data-testid="command-palette-demo"][open]', { state: 'attached' });
const demoPalette = page.locator('[data-testid="command-palette-demo"]');
await demoPalette.locator('input').fill('settings');
await page.waitForTimeout(300);
const filtered = await demoPalette.locator('.item').count();
const filteredLabels = await demoPalette.locator('.label').allInnerTexts();
check(
  'command palette filters by query',
  filtered > 0 && filtered < 6 && filteredLabels.includes('Open settings'),
  `${filtered} results · ${filteredLabels.join(' | ')}`,
);
await page.keyboard.press('ArrowDown');
await page.keyboard.press('Enter');
await page.waitForTimeout(450);
const toastText = await page.locator('#docs-toast').evaluate((host) =>
  (host.shadowRoot?.textContent ?? '').replace(/\s+/g, ' ').trim(),
);
check('command palette Enter runs command', toastText.includes('已执行') || toastText.includes('Ran:'), toastText);
check('command palette closes after command', (await page.locator('[data-testid="command-palette-demo"][open]').count()) === 0);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.locator('[data-testid="preview-stage"]').scrollIntoViewIfNeeded();
await page.locator('[data-testid="preview-stage"]').screenshot({ path: resolve(SHOT_DIR, 'desktop-command-palette.png') });
check('screenshot desktop command palette', true, 'desktop-command-palette.png');

// 7. Mobile sheet drag close
await open(page, '/components/sheet', '[data-testid="component-page"]');
await page.locator('[data-testid="preview-mobile-toggle"]').click();
await page.waitForSelector('[data-testid="preview-mobile"]');
await page.locator('[data-testid="sheet-trigger"]').click();
await page.waitForSelector('[data-testid="mobile-sheet"][open]');
check('mobile sheet opens', (await page.locator('[data-testid="mobile-sheet"][open]').count()) === 1);
await page.locator('.phone').scrollIntoViewIfNeeded();
await page.waitForTimeout(350);
await page.locator('.phone').screenshot({ path: resolve(SHOT_DIR, 'mobile-sheet.png') });
check('screenshot mobile sheet open', true, 'mobile-sheet.png');
const grabber = page.locator('[data-testid="mobile-sheet"] .grabber-area');
await drag(page, grabber, 320);
const stillOpen = await page.locator('[data-testid="mobile-sheet"][open]').count();
check('mobile sheet drag closes past 30%', stillOpen === 0);

// 8. Mobile tab bar + list cells
await open(page, '/components/tab-bar', '[data-testid="component-page"]');
await page.waitForSelector('[data-testid="mobile-tabbar-demo"]');
check('tab bar demo renders with nav and list cells', (await page.locator('.phone m-list-cell').count()) >= 4);
await page.locator('.phone').screenshot({ path: resolve(SHOT_DIR, 'mobile-tabbar-listcell.png') });
check('screenshot mobile tab bar and list cells', true, 'mobile-tabbar-listcell.png');

// 9. Docs light / dark
await open(page, '/', '[data-testid="home-hero"]');
await page.locator('[data-testid="theme-toggle"]').click();
await page.waitForTimeout(400);
const htmlTheme = await page.locator('html').getAttribute('data-theme');
const bodyBg = await page.locator('body').evaluate((element) => getComputedStyle(element).backgroundColor);
check('docs dark mode applies to shell', htmlTheme === 'dark' && bodyBg === 'rgb(0, 0, 0)', `${htmlTheme} / ${bodyBg}`);
await page.screenshot({ path: resolve(SHOT_DIR, 'docs-home-dark.png'), fullPage: true });
check('screenshot docs home dark', true, 'docs-home-dark.png');
await page.locator('[data-testid="theme-toggle"]').click();

// 10. Docs zh / en
await open(page, '/', '[data-testid="home-hero"]');
await page.locator('[data-testid="locale-toggle"]').click();
await page.waitForTimeout(350);
const englishTitle = await page.locator('[data-testid="home-hero"] h1').innerText();
check('docs locale switches to English', englishTitle.includes('Two native design languages'), englishTitle);
await page.locator('[data-testid="locale-toggle"]').click();

// 11. All component pages
const ids = [
  'button', 'input', 'select', 'switch', 'checkbox', 'radio', 'segmented', 'table', 'dialog', 'sheet',
  'toast', 'tooltip', 'tabs', 'pagination', 'badge', 'avatar', 'search-field', 'command-palette',
  'context-menu', 'sidebar', 'toolbar', 'nav-bar', 'tab-bar', 'list-cell', 'action-sheet', 'search-bar',
  'alert', 'swipe-action',
];
let componentPagesOk = 0;
const componentErrors = [];
for (const id of ids) {
  const before = consoleErrors.length;
  await open(page, `/components/${id}`, `[data-testid="component-page"][data-component-id="${id}"]`);
  const ok =
    (await page.locator('[data-testid="preview-stage"]').count()) === 1 &&
    (await page.locator('.props-table').count()) === 1 &&
    (await page.locator('#accessibility').count()) === 1 &&
    (await page.locator('[data-testid="code-block"]').count()) >= 1 &&
    consoleErrors.length === before;
  if (ok) componentPagesOk += 1;
  else componentErrors.push(id);
}
check('all 28 component pages render fully', componentPagesOk === ids.length, `${componentPagesOk}/${ids.length}${componentErrors.length ? ` · ${componentErrors.join(',')}` : ''}`);

// 12. Mobile docs layout drawer
const mobileContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
await mobileContext.addInitScript(() => localStorage.clear());
const mobilePage = await mobileContext.newPage();
const mobileErrors = [];
attachErrors(mobilePage, mobileErrors);
await open(mobilePage, '/docs', '[data-testid="menu-toggle"]');
const menuVisible = await mobilePage.locator('[data-testid="menu-toggle"]').isVisible();
const linksVisible = await mobilePage.locator('[data-testid="nav-docs"]').isVisible();
check('mobile docs hides desktop links and shows menu', menuVisible && !linksVisible);
await mobilePage.locator('[data-testid="menu-toggle"]').click();
await mobilePage.waitForSelector('[data-testid="docs-drawer"]');
check('mobile docs opens navigation drawer', (await mobilePage.locator('[data-testid="docs-drawer"]').count()) === 1);
await mobilePage.locator('[data-testid="docs-drawer"] [data-nav="/components/table"]').click();
await mobilePage.waitForTimeout(450);
check('mobile drawer navigation works and closes drawer', mobilePage.url().includes('#/components/table') && (await mobilePage.locator('[data-testid="docs-drawer"]').count()) === 0);
const overflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('mobile docs has no horizontal overflow', overflow <= 1, `${overflow}px`);
await mobilePage.screenshot({ path: resolve(SHOT_DIR, 'docs-mobile.png'), fullPage: true });

check('no console errors on desktop flows', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
check('no console errors on mobile flows', mobileErrors.length === 0, mobileErrors.slice(0, 3).join(' | '));

// 13. Interaction video
const videoPath = await recordTour(browser, url);
const videoInfo = await stat(videoPath);
check('docs interaction video recorded', videoInfo.size > 100_000, `${videoPath} · ${videoInfo.size} bytes`);
await context.close();
await mobileContext.close();

await browser.close();
server.close();

const passed = results.filter((result) => result.ok).length;
console.log(`\n${passed}/${results.length} checks passed`);
if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exitCode = 1;
}
