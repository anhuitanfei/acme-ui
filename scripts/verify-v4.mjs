import { mkdir, rm, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startDocsServer } from './serve-docs.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const PROJECT_ROOT = resolve(HERE, '..');
const SHOT_DIR = resolve(PROJECT_ROOT, 'docs-screenshots', 'v4');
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

const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

function attachErrors(page, bucket) {
  page.on('console', (message) => {
    if (message.type() === 'error') bucket.push(message.text());
  });
  page.on('pageerror', (error) => bucket.push(`pageerror: ${error.message}`));
}

function alphaOf(color) {
  const value = String(color);
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (match) {
    const parts = match[1].split(',').map((part) => part.trim());
    return parts.length > 3 ? Number.parseFloat(parts[3]) : 1;
  }
  const slash = value.match(/\/\s*([\d.]+%?)\s*\)/);
  if (slash) {
    const alpha = Number.parseFloat(slash[1]);
    return slash[1].endsWith('%') ? alpha / 100 : alpha;
  }
  return 1;
}

const { server, url } = await startDocsServer({ port: 4175 });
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

async function open(hash, selector) {
  await page.goto(`${url}#${hash}`, { waitUntil: 'networkidle' });
  if (selector) await page.waitForSelector(selector, { timeout: 5000 });
  await page.waitForTimeout(320);
}

/* ---------------------------------------------------------------- shell */

await open('/components', '[data-testid="docs-sidebar"]');
const topnavHeight = await page.locator('.topnav').evaluate((el) => el.getBoundingClientRect().height);
check('top nav height is 52–56px', topnavHeight >= 52 && topnavHeight <= 56, `${topnavHeight}px`);

const brandText = clean(await page.locator('.brand').innerText());
check('top nav shows logo, name and version', brandText.includes('Acme UI') && brandText.includes('v4.0'), brandText);

const searchLabel = clean(await page.locator('[data-testid="global-search"]').innerText());
check('search box uses docs placeholder', searchLabel.includes('搜索文档') || searchLabel.includes('Search docs'), searchLabel);
check('search box shows ⌘K keycap', clean(await page.locator('[data-testid="global-search"] kbd').innerText()) === '⌘K');
check('GitHub icon is visible', await page.locator('[data-testid="github-link"]').isVisible());

const navBorder = await page.locator('.topnav').evaluate((el) => {
  const style = getComputedStyle(el);
  return { width: style.borderBottomWidth, color: style.borderBottomColor };
});
check('top nav has a bottom hairline', navBorder.width === '1px' && alphaOf(navBorder.color) > 0.02, `${navBorder.width} ${navBorder.color}`);

await open('/components/button', '[data-testid="component-page"]');
const groupStyle = await page.locator('.nav-group-title').first().evaluate((el) => {
  const style = getComputedStyle(el);
  return { size: style.fontSize, spacing: style.letterSpacing, transform: style.textTransform };
});
check('nav group titles are 11px uppercase', groupStyle.size === '11px' && groupStyle.transform === 'uppercase', JSON.stringify(groupStyle));
check('nav group titles use 0.06em tracking', Number.parseFloat(groupStyle.spacing) > 0.5, groupStyle.spacing);

const navItemBox = await page.locator('.docs-nav a').first().boundingBox();
check('nav items are 34px tall', Math.round(navItemBox?.height ?? 0) === 34, `${navItemBox?.height}px`);
check('sidebar renders 10 nav groups', (await page.locator('.nav-group').count()) === 10);

const activeNav = page.locator('.docs-nav a.active').first();
const activeBg = await activeNav.evaluate((el) => getComputedStyle(el).backgroundColor);
const activeAlpha = alphaOf(activeBg);
check('selected nav item uses 8% accent fill', activeAlpha > 0.04 && activeAlpha < 0.12, `${activeBg} · alpha ${activeAlpha}`);
const indicator = await activeNav.evaluate((el) => {
  const style = getComputedStyle(el, '::before');
  return { width: style.width, color: style.backgroundColor };
});
check('selected nav item has 2px left indicator', indicator.width === '2px' && alphaOf(indicator.color) > 0.5, JSON.stringify(indicator));

const formsGroup = page.locator('.nav-group[data-group="forms"]');
await formsGroup.locator('.nav-group-title').click();
await page.waitForTimeout(220);
const collapsed = (await formsGroup.locator('.nav-group-title').getAttribute('aria-expanded')) === 'false' && (await formsGroup.locator('a').count()) === 0;
await formsGroup.locator('.nav-group-title').click();
await page.waitForTimeout(220);
check('sidebar groups collapse and expand', collapsed && (await formsGroup.locator('a').count()) > 0);

await open('/components/tree', '[data-testid="component-page"]');
const activeScroll = await page.locator('.docs-nav a.active').boundingBox();
check(
  'sidebar scroll-follows the active item',
  Boolean(activeScroll) && activeScroll.y >= 54 && activeScroll.y + activeScroll.height <= 1080,
  JSON.stringify(activeScroll),
);

const tocDisplay = await page.locator('[data-testid="docs-toc"]').evaluate((el) => getComputedStyle(el).display);
check('On this page is visible at 1440px', tocDisplay !== 'none');
check('On this page lists four anchors', (await page.locator('[data-testid="docs-toc"] button').count()) === 4);

/* ------------------------------------------------------------- overview */

await open('/components', '[data-testid="docs-sidebar"]');
await page.waitForTimeout(250);
check('overview renders 44 component cards', (await page.locator('.component-card').count()) === 44);
check('overview renders 9 category sections', (await page.locator('[data-category]').count()) === 9);
const categoryIds = await page.locator('[data-category]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-category')));
check(
  'category order is the v4 taxonomy',
  categoryIds.join(',') === ['essentials', 'forms', 'buttons', 'frameworks', 'navigation', 'containers', 'data', 'charts', 'ai'].join(','),
  categoryIds.join(','),
);
const statsText = clean(await page.locator('.component-stats').innerText());
check('overview header reports 44 components / 9 categories', statsText.includes('44') && statsText.includes('9'), statsText);
check('overview exposes 9 category jump chips', (await page.locator('.category-jump button').count()) === 9);

const gridColumns = await page.locator('.component-grid').first().evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
check('overview uses 3 columns at 1440px', gridColumns === 3, `${gridColumns} columns`);

await page.locator('.category-jump button[data-jump="charts"]').click();
let chartsTop = 9999;
for (let index = 0; index < 35; index += 1) {
  await page.waitForTimeout(100);
  chartsTop = await page.locator('#category-charts').evaluate((el) => el.getBoundingClientRect().top);
  if (Math.abs(chartsTop - 78) < 16) break;
}
check('category jump scrolls to the charts section', chartsTop > 20 && chartsTop < 260, `${chartsTop}px from top`);

check('overview shows 16 New/Beta badges', (await page.locator('.mini-preview .status-badge').count()) === 16);
const previewBg = await page.locator('[data-component="button"] .mini-preview').evaluate((el) => getComputedStyle(el).backgroundColor);
check('light thumbnail surface is #f6f7f9', previewBg === 'rgb(246, 247, 249)', previewBg);

await page.locator('[data-component="button"]').scrollIntoViewIfNeeded();
await page.waitForTimeout(260);
const card = page.locator('[data-component="button"]');
const before = await card.evaluate((el) => {
  const preview = el.querySelector('.mini-preview > :not(.status-badge)');
  return {
    top: el.getBoundingClientRect().top,
    border: getComputedStyle(el).borderColor,
    shadow: getComputedStyle(el).boxShadow,
    scale: preview ? getComputedStyle(preview).transform : '',
  };
});
await card.hover();
await page.waitForTimeout(340);
const after = await card.evaluate((el) => {
  const preview = el.querySelector('.mini-preview > :not(.status-badge)');
  return {
    top: el.getBoundingClientRect().top,
    border: getComputedStyle(el).borderColor,
    shadow: getComputedStyle(el).boxShadow,
    scale: preview ? getComputedStyle(preview).transform : '',
  };
});
check('card hover lifts by 2px', Math.abs(before.top - after.top - 2) < 0.8, `${before.top.toFixed(1)} → ${after.top.toFixed(1)}`);
check('card hover darkens the border', before.border !== after.border, `${before.border} → ${after.border}`);
check('card hover adds a faint shadow', before.shadow === 'none' && after.shadow !== 'none', `${before.shadow} → ${after.shadow}`);
check('card hover scales inner preview', after.scale.includes('1.02'), after.scale);
const cardDuration = await card.evaluate((el) => getComputedStyle(el).transitionDuration);
check('card hover transition is 200ms', cardDuration.split(',')[0].trim() === '0.2s', cardDuration);

await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);
await page.screenshot({ path: resolve(SHOT_DIR, 'overview-light.png'), fullPage: false });
check('screenshot overview light', true, 'overview-light.png');

await page.locator('[data-testid="theme-toggle"]').click();
await page.waitForTimeout(450);
const darkPreviewBg = await page.locator('[data-component="button"] .mini-preview').evaluate((el) => getComputedStyle(el).backgroundColor);
const bodyDark = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
check('docs dark theme uses black shell', bodyDark === 'rgb(0, 0, 0)', bodyDark);
check('dark thumbnail surface is #1a1a1c', darkPreviewBg === 'rgb(26, 26, 28)', darkPreviewBg);
await page.screenshot({ path: resolve(SHOT_DIR, 'overview-dark.png'), fullPage: false });
check('screenshot overview dark', true, 'overview-dark.png');
await page.locator('[data-testid="theme-toggle"]').click();
await page.waitForTimeout(300);

await page.setViewportSize({ width: 1000, height: 1000 });
await page.waitForTimeout(250);
const twoCols = await page.locator('.component-grid').first().evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
check('overview falls back to 2 columns at 1000px', twoCols === 2, `${twoCols} columns`);
await page.setViewportSize({ width: 1440, height: 1080 });
await page.waitForTimeout(250);

/* --------------------------------------------------------------- detail */

await open('/components/chart', '[data-testid="component-page"]');
const crumbs = clean(await page.locator('.component-breadcrumb').innerText());
check('detail page shows three-level breadcrumb', crumbs.split('/').length >= 3 && (crumbs.includes('图表') || crumbs.includes('Charts')), crumbs);
check('detail title shows status badge', (await page.locator('.component-title-row .status-badge').count()) === 1);
check('detail toolbar exposes all preview controls',
  (await page.locator('[data-testid="preview-desktop-toggle"]').count()) === 1 &&
  (await page.locator('[data-testid="preview-mobile-toggle"]').count()) === 1 &&
  (await page.locator('[data-testid="preview-theme-light"]').count()) === 1 &&
  (await page.locator('[data-testid="preview-theme-dark"]').count()) === 1 &&
  (await page.locator('[data-testid="preview-locale-zh"]').count()) === 1 &&
  (await page.locator('[data-testid="preview-locale-en"]').count()) === 1 &&
  (await page.locator('[data-testid="preview-reset"]').count()) === 1 &&
  (await page.locator('[data-testid="preview-open-window"]').count()) === 1,
);
check('desktop preview frame renders', (await page.locator('[data-testid="preview-desktop"]').count()) === 1);
check('chart variant tabs list eight charts', (await page.locator('[data-testid="variant-tabs"] button').count()) === 8);
check('line chart draws three series', (await page.locator('d-chart .line').count()) === 3);

await page.locator('[data-variant="area"]').click();
await page.waitForTimeout(350);
check('area variant draws three filled areas', (await page.locator('d-chart .area').count()) === 3);

await page.locator('[data-variant="bar"]').click();
await page.waitForTimeout(350);
check('bar variant draws 21 grouped bars', (await page.locator('d-chart rect.bar').count()) === 21);

await page.locator('[data-variant="pie"]').click();
await page.waitForTimeout(350);
check('pie variant draws six slices', (await page.locator('d-chart path.slice').count()) === 6);
await page.locator('[data-testid="preview-stage"]').screenshot({ path: resolve(SHOT_DIR, 'detail-chart-pie.png') });
check('screenshot chart pie preview', true, 'detail-chart-pie.png');

await page.locator('[data-variant="stacked"]').click();
await page.waitForTimeout(350);
const stackedPositions = await page.locator('d-chart rect.bar').evaluateAll((els) => new Set(els.map((el) => el.getAttribute('x'))).size);
check('stacked variant keeps seven category positions', (await page.locator('d-chart rect.bar').count()) === 21 && stackedPositions === 7, `${stackedPositions} positions`);

await page.locator('[data-variant="scatter"]').click();
await page.waitForTimeout(350);
check('scatter variant draws 21 dots', (await page.locator('d-chart circle.dot').count()) === 21);

await page.locator('[data-variant="axes"]').click();
await page.waitForTimeout(350);
const axisText = await page.locator('d-chart .axis-label').evaluateAll((els) => els.map((el) => el.textContent));
check('dual-axis variant renders both left and right scales', (await page.locator('d-chart .line').count()) === 2 && axisText.some((text) => text.includes('$')) && axisText.some((text) => !text.includes('$')));
check('dual-axis legend sits on the right', (await page.locator('d-chart .legend.is-right .legend-item').count()) === 2);

await page.locator('[data-variant="states"]').click();
await page.waitForTimeout(350);
check('state variant renders loading, error, unauthorized and empty', (await page.locator('d-chart .status').count()) === 4 && (await page.locator('d-chart [role="alert"]').count()) === 1);

await page.locator('[data-testid="preview-reset"]').click();
await page.waitForTimeout(350);
check('reset returns the chart to the line variant', (await page.locator('[data-variant="line"]').getAttribute('aria-selected')) === 'true');

check('detail shows highlighted code and copy action', (await page.locator('[data-testid="code-block"]').count()) >= 1 && (await page.locator('[data-testid="copy-code"]').count()) >= 1);
check('detail shows props table', (await page.locator('.props-table tbody tr').count()) >= 3);
check('detail shows accessibility list', (await page.locator('#accessibility .a11y-list li').count()) >= 2);
check('detail shows a previous link on the final component', (await page.locator('.pager .pager-link').count()) >= 1);

const mainHeight = await page.locator('[data-testid="preview-desktop"]').evaluate((el) => el.getBoundingClientRect().height);
check('desktop preview has a real frame', mainHeight > 200, `${Math.round(mainHeight)}px`);
check('desktop-only chart disables the mobile preview', await page.locator('[data-testid="preview-mobile-toggle"]').isDisabled());

const [popup] = await Promise.all([
  context.waitForEvent('page'),
  page.locator('[data-testid="preview-open-window"]').click(),
]);
await popup.waitForLoadState('networkidle');
await popup.waitForSelector('[data-testid="component-page"]');
check(
  'open in new window loads the same component page',
  (await popup.locator('[data-testid="component-page"]').getAttribute('data-component-id')) === 'chart',
  popup.url(),
);
await popup.close();

await page.locator('#props').evaluate((el) => el.scrollIntoView({ block: 'start' }));
await page.waitForTimeout(600);
check(
  'right rail highlights the section in view',
  (await page.locator('[data-testid="docs-toc"] button.active').getAttribute('data-toc')) === 'props',
  await page.locator('[data-testid="docs-toc"] button.active').getAttribute('data-toc'),
);

await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);
await page.screenshot({ path: resolve(SHOT_DIR, 'detail-desktop.png'), fullPage: false });
check('screenshot detail page desktop', true, 'detail-desktop.png');

await open('/components/progress', '[data-testid="component-page"]');
await page.locator('[data-testid="preview-mobile-toggle"]').click();
await page.waitForSelector('[data-testid="preview-mobile"]');
const phoneWidth = await page.locator('[data-testid="preview-mobile"]').evaluate((el) => el.getBoundingClientRect().width);
check('mobile preview canvas is 390px', Math.round(phoneWidth) === 390, `${phoneWidth}px`);

await page.locator('[data-testid="preview-theme-dark"]').click();
await page.waitForTimeout(320);
const previewDark = await page.locator('[data-testid="preview-stage"]').getAttribute('data-theme');
const phoneBodyBg = await page.locator('.phone').evaluate((el) => getComputedStyle(el).backgroundColor);
check('preview dark mode applies locally', previewDark === 'dark' && phoneBodyBg === 'rgb(0, 0, 0)', `${previewDark} / ${phoneBodyBg}`);

await page.locator('[data-testid="preview-locale-en"]').click();
await page.waitForTimeout(320);
const progressLabel = clean(await page.locator('m-progress .head span').first().innerText());
check('preview locale switches component copy to English', progressLabel.includes('Uploading'), progressLabel);
await page.locator('[data-testid="preview-reset"]').click();
await page.waitForTimeout(320);
check('reset returns the variant tabs to the first option', (await page.locator('[data-variant="line"]').getAttribute('aria-selected')) === 'true');
check('middle component pages show both pager directions', (await page.locator('.pager .pager-link').count()) === 2);

/* -------------------------------------------------------------- palette */

await open('/components', '[data-testid="docs-sidebar"]');
await page.keyboard.press('Control+K');
await page.waitForSelector('[data-testid="command-palette"][open]', { state: 'attached' });
await page.waitForTimeout(350);
check('⌘K opens the global palette', (await page.locator('[data-testid="command-palette"][open]').count()) === 1);

const panel = page.locator('[data-testid="command-palette"] .panel');
const panelStyle = await panel.evaluate((el) => {
  const style = getComputedStyle(el);
  return { width: style.width, radius: style.borderRadius };
});
check('palette panel is 640px wide', panelStyle.width === '640px', panelStyle.width);
check('palette panel uses 16px radius', panelStyle.radius === '16px', panelStyle.radius);
const scrimStyle = await page.locator('[data-testid="command-palette"] .scrim').evaluate((el) => {
  const style = getComputedStyle(el);
  return { filter: style.backdropFilter, width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height };
});
check('palette scrim covers the viewport', Math.round(scrimStyle.width) === 1440 && Math.round(scrimStyle.height) === 1080, `${scrimStyle.width}×${scrimStyle.height}`);
check('palette scrim uses 30px blur and 180% saturation', /blur\(30px\)/.test(scrimStyle.filter) && /saturate\(1\.8\)/.test(scrimStyle.filter), scrimStyle.filter);

const groupTitles = await page.locator('[data-testid="command-palette"] .group-title').allInnerTexts();
check('palette groups pages, components and props', groupTitles.length >= 3 && groupTitles.some((title) => /组件|Components/.test(title)) && groupTitles.some((title) => /属性|Props/.test(title)) && groupTitles.some((title) => /页面|Pages/.test(title)), groupTitles.join(' | '));

await page.locator('[data-testid="command-palette"] input').fill('chart');
await page.waitForTimeout(400);
const filtered = await page.locator('[data-testid="command-palette"] .item').count();
const marks = await page.locator('[data-testid="command-palette"] mark').count();
check('palette filters as you type', filtered > 0 && filtered < 15, `${filtered} results`);
check('palette highlights matching text', marks > 0, `${marks} marks`);
const paletteLabels = await page.locator('[data-testid="command-palette"] .label').allInnerTexts();
check('palette search finds Chart', paletteLabels.some((label) => /Chart/.test(label)), paletteLabels.slice(0, 4).join(' | '));

await page.screenshot({ path: resolve(SHOT_DIR, 'search-panel.png'), fullPage: false });
check('screenshot search panel', true, 'search-panel.png');

await page.keyboard.press('ArrowDown');
await page.waitForTimeout(200);
check('arrow keys move the palette selection', (await page.locator('[data-testid="command-palette"] .item[data-active="true"]').count()) === 1);
await page.keyboard.press('Home');
await page.keyboard.press('Enter');
await page.waitForTimeout(500);
check('Enter opens the highlighted component', page.url().includes('#/components/chart'), page.url().split('#')[1]);
check('palette closes after a command', (await page.locator('[data-testid="command-palette"][open]').count()) === 0);

await page.keyboard.press('Control+K');
await page.waitForSelector('[data-testid="command-palette"][open]', { state: 'attached' });
await page.waitForTimeout(350);
const recentTitle = clean(await page.locator('[data-testid="command-palette"] .group-title').first().innerText());
const firstLabel = clean(await page.locator('[data-testid="command-palette"] .item .label').first().innerText());
check('palette remembers recent commands', /recent/i.test(recentTitle) && /Chart/.test(firstLabel), `${recentTitle} · ${firstLabel}`);

await page.locator('[data-testid="command-palette"] input').fill('zzzzzz');
await page.waitForTimeout(350);
check('palette shows an empty state', (await page.locator('[data-testid="command-palette"] .empty').count()) === 1 && clean(await page.locator('[data-testid="command-palette"] .empty').innerText()).includes('No matching'));
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('Escape closes the palette', (await page.locator('[data-testid="command-palette"][open]').count()) === 0);

/* ----------------------------------------------------------- components */

await open('/components/steps', '[data-testid="component-page"]');
const stepButtons = page.locator('d-steps .button');
check('desktop Steps renders four steps', (await stepButtons.count()) === 4);
await stepButtons.nth(2).click();
await page.waitForTimeout(350);
check('Steps click updates the current step', clean(await page.locator('.demo-note').last().innerText()).includes('第 3 步'));

await open('/components/breadcrumbs', '[data-testid="component-page"]');
check('Breadcrumbs renders three levels', (await page.locator('d-breadcrumbs a, d-breadcrumbs [aria-current="page"]').count()) >= 3);

await open('/components/slider', '[data-testid="component-page"]');
check('desktop Slider renders three variants', (await page.locator('d-slider').count()) === 3);
const sliderValue = page.locator('d-slider .value').first();
check('slider shows its current value', clean(await sliderValue.innerText()) === '64%', await sliderValue.innerText());
await page.locator('d-slider input[type="range"]').first().focus();
await page.keyboard.press('ArrowRight');
await page.waitForTimeout(200);
check('slider responds to arrow keys', clean(await sliderValue.innerText()) === '65%', await sliderValue.innerText());
await page.keyboard.press('End');
await page.waitForTimeout(150);
check('slider End key reaches max', clean(await sliderValue.innerText()) === '100%', await sliderValue.innerText());
check('disabled slider is inert', await page.locator('d-slider input[type="range"]').nth(2).isDisabled());

await open('/components/date-picker', '[data-testid="component-page"]');
await page.locator('d-date-picker .trigger').click();
await page.waitForTimeout(400);
check('DatePicker opens a calendar popover', (await page.locator('d-date-picker .popover').count()) === 1 && (await page.locator('d-date-picker [data-date="2026-03-14"]').getAttribute('aria-selected')) === 'true');
await page.locator('d-date-picker [data-date="2026-03-21"]').click();
await page.waitForTimeout(400);
check('DatePicker selection updates the value', clean(await page.locator('.demo-note').last().innerText()).includes('2026-03-21'));
await page.locator('d-date-picker .trigger').click();
await page.waitForTimeout(400);
await page.keyboard.press('ArrowRight');
await page.keyboard.press('Enter');
await page.waitForTimeout(350);
check('DatePicker supports keyboard day navigation', clean(await page.locator('.demo-note').last().innerText()).includes('2026-03-22'));
await page.locator('d-date-picker .trigger').click();
await page.waitForTimeout(300);
await page.keyboard.press('Escape');
await page.waitForTimeout(250);
check('Escape closes the DatePicker', (await page.locator('d-date-picker[open]').count()) === 0);
await page.locator('[data-testid="preview-stage"]').scrollIntoViewIfNeeded();
await page.locator('d-date-picker .trigger').click();
await page.waitForTimeout(400);
await page.screenshot({ path: resolve(SHOT_DIR, 'detail-calendar.png'), fullPage: false });
check('screenshot calendar', true, 'detail-calendar.png');
await page.keyboard.press('Escape');

await open('/components/upload', '[data-testid="component-page"]');
check('Upload renders a drop zone', (await page.locator('d-upload .zone').count()) === 1);
const dataTransfer = await page.evaluateHandle(() => {
  const transfer = new DataTransfer();
  transfer.items.add(new File(['acme-report'], 'acme-report.pdf', { type: 'application/pdf' }));
  return transfer;
});
await page.locator('d-upload .zone').dispatchEvent('drop', { dataTransfer });
await page.waitForTimeout(450);
check('Upload accepts a dropped file', (await page.locator('d-upload .file').count()) === 1, await page.locator('d-upload .file .name').first().innerText());
check('Upload shows simulated progress', (await page.locator('d-upload .track').count()) >= 1);
await page.waitForTimeout(2000);
check('Upload reaches the done state', (await page.locator('d-upload .file.done').count()) === 1 && clean(await page.locator('.demo-note').last().innerText()).includes('done'));
await page.locator('d-upload .remove').click();
await page.waitForTimeout(300);
check('Upload can remove a file', (await page.locator('d-upload .file').count()) === 0);
const fileInput = page.locator('d-upload input[type="file"]');
await fileInput.setInputFiles({ name: 'cover.png', mimeType: 'image/png', buffer: Buffer.from('png') });
await page.waitForTimeout(500);
check('Upload supports the file picker path', (await page.locator('d-upload .file').count()) === 1);
await page.waitForTimeout(1800);
await page.locator('[data-testid="preview-stage"]').scrollIntoViewIfNeeded();
await page.screenshot({ path: resolve(SHOT_DIR, 'detail-upload.png'), fullPage: false });
check('screenshot upload', true, 'detail-upload.png');

await open('/components/rating', '[data-testid="component-page"]');
check('Rating renders three rows', (await page.locator('d-rating').count()) === 3);
await page.locator('d-rating').first().locator('button').nth(4).click();
await page.waitForTimeout(300);
check('Rating click updates the value', clean(await page.locator('.demo-note').last().innerText()).includes('5 星'));
check('readonly rating is not disabled semantically', (await page.locator('d-rating[readonly]').count()) === 1);

await open('/components/progress', '[data-testid="component-page"]');
check('Progress renders five indicators', (await page.locator('d-progress').count()) === 5);
const indeterminateAnimation = await page.locator('d-progress .indeterminate .bar').evaluate((el) => getComputedStyle(el).animationName);
check('indeterminate progress animates', indeterminateAnimation === 'slide', indeterminateAnimation);
await page.locator('[data-variant="ring"]').click();
await page.waitForTimeout(350);
check('Progress ring variant renders three rings', (await page.locator('d-progress svg').count()) === 3);
check('ring variant shows its percentage', clean(await page.locator('d-progress .ring-copy strong').first().innerText()) === '72%');

await open('/components/skeleton', '[data-testid="component-page"]');
check('Skeleton renders text, circle and rect shapes', (await page.locator('d-skeleton').count()) >= 4);
const shimmer = await page.locator('d-skeleton .animated').first().evaluate((el) => {
  const style = getComputedStyle(el, '::after');
  return { name: style.animationName, duration: style.animationDuration, iteration: style.animationIterationCount };
});
check('Skeleton shimmer runs at 1.4s', shimmer.name === 'shimmer' && shimmer.duration === '1.4s' && shimmer.iteration === 'infinite', JSON.stringify(shimmer));
await page.locator('[data-variant="card"]').click();
await page.waitForTimeout(300);
check('Skeleton card variant renders a composed card', (await page.locator('.demo-skeleton-card').count()) === 1);

await open('/components/empty', '[data-testid="component-page"]');
check('Empty renders a line SVG icon', (await page.locator('d-empty svg').count()) === 1);
check('Empty shows title, description and action', clean(await page.locator('d-empty .title').innerText()).includes('没有匹配结果') && (await page.locator('d-empty .description').count()) === 1 && (await page.locator('d-empty .actions').count()) === 1);

await open('/components/statistic', '[data-testid="component-page"]');
check('Statistic renders three metrics', (await page.locator('d-statistic').count()) === 3);
const statText = clean(await page.locator('d-statistic').first().evaluate((el) => el.shadowRoot?.textContent ?? ''));
check('Statistic shows value and trend', statText.includes('$24,580') && statText.includes('+12.4%'), statText);

await open('/components/description-list', '[data-testid="component-page"]');
check('DescriptionList renders five rows', (await page.locator('d-description-list .item').count()) === 5);
check('DescriptionList spans the commit row', (await page.locator('d-description-list .item[data-span="2"]').count()) === 1);

await open('/components/timeline', '[data-testid="component-page"]');
check('Timeline renders four events', (await page.locator('d-timeline li').count()) === 4);

await open('/components/popover', '[data-testid="component-page"]');
await page.locator('d-popover .trigger').click();
await page.waitForTimeout(350);
check('Popover opens from its slotted trigger', (await page.locator('d-popover[open]').count()) === 1);
const popoverMotion = await page.locator('d-popover .panel').evaluate((el) => {
  const style = getComputedStyle(el);
  return { transform: style.transform, duration: style.transitionDuration };
});
check('Popover animates scale 0.98 → 1 at 180ms', popoverMotion.transform.includes('matrix(1') && popoverMotion.duration.includes('0.18s'), JSON.stringify(popoverMotion));
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
check('Escape closes the Popover', (await page.locator('d-popover[open]').count()) === 0);

await open('/components/dropdown', '[data-testid="component-page"]');
await page.locator('d-dropdown [data-trigger]').click();
await page.waitForTimeout(300);
check('Dropdown opens four menu items', (await page.locator('d-dropdown [role="menuitem"]').count()) === 4);
check('Dropdown disables the archive action', (await page.locator('d-dropdown [role="menuitem"]:disabled').count()) === 1);
await page.locator('d-dropdown [role="menuitem"]').nth(1).click();
await page.waitForTimeout(350);
check('Dropdown selection is reported', clean(await page.locator('.demo-note').last().innerText()).includes('Duplicate'), await page.locator('.demo-note').last().innerText());

await open('/components/tree', '[data-testid="component-page"]');
const treeRows = () => page.locator('d-tree .row').count();
check('Tree starts with eight visible rows', (await treeRows()) === 8);
await page.locator('d-tree [data-id="docs"] .toggle').click();
await page.waitForTimeout(300);
check('Tree expands a collapsed branch', (await treeRows()) === 9);
await page.locator('d-tree .row[data-id="docs/readme.md"]').click();
await page.waitForTimeout(300);
check('Tree selection updates the current node', clean(await page.locator('.demo-note').last().innerText()).includes('docs/readme.md'));
await page.locator('d-tree [data-id="src"] .toggle').click();
await page.waitForTimeout(250);
check('Tree collapses an expanded branch', (await treeRows()) < 9);

/* ---------------------------------------------------------------- mobile */

const mobileContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
await mobileContext.addInitScript(() => localStorage.clear());
const mobile = await mobileContext.newPage();
const mobileErrors = [];
attachErrors(mobile, mobileErrors);

async function openMobile(hash, selector) {
  await mobile.goto(`${url}#${hash}`, { waitUntil: 'networkidle' });
  if (selector) await mobile.waitForSelector(selector, { timeout: 5000 });
  await mobile.waitForTimeout(320);
}

await openMobile('/components', '[data-testid="menu-toggle"]');
const mobileTopnav = await mobile.locator('.topnav').evaluate((el) => el.getBoundingClientRect().height);
check('mobile top nav is 52px tall', mobileTopnav === 52, `${mobileTopnav}px`);
const mobileColumns = await mobile.locator('.component-grid').first().evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
check('overview uses a single column at 390px', mobileColumns === 1, `${mobileColumns} columns`);
const overviewOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('mobile overview has no horizontal overflow', overviewOverflow <= 1, `${overviewOverflow}px`);
await mobile.screenshot({ path: resolve(SHOT_DIR, 'mobile-overview.png'), fullPage: false });
check('screenshot mobile overview', true, 'mobile-overview.png');

await mobile.locator('[data-testid="menu-toggle"]').click();
await mobile.waitForSelector('[data-testid="docs-drawer"]');
check('mobile docs opens the navigation drawer', (await mobile.locator('[data-testid="docs-drawer"]').count()) === 1);
await mobile.locator('[data-testid="docs-drawer"] [data-nav="/components/chart"]').click();
await mobile.waitForTimeout(500);
check('mobile drawer navigates and closes', mobile.url().includes('#/components/chart') && (await mobile.locator('[data-testid="docs-drawer"]').count()) === 0);

const detailOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('mobile detail has no horizontal overflow', detailOverflow <= 1, `${detailOverflow}px`);
const toolbarOverflow = await mobile.locator('[data-testid="preview-toolbar"]').evaluate((el) => {
  const box = el.getBoundingClientRect();
  return el.scrollWidth - box.width;
});
check('mobile preview toolbar wraps without overflow', toolbarOverflow <= 1, `${toolbarOverflow}px`);
await mobile.screenshot({ path: resolve(SHOT_DIR, 'mobile-detail.png'), fullPage: false });
check('screenshot mobile detail', true, 'mobile-detail.png');

await mobile.keyboard.press('Control+K');
await mobile.waitForSelector('[data-testid="command-palette"][open]', { state: 'attached' });
await mobile.waitForTimeout(400);
const mobilePanel = await mobile.locator('[data-testid="command-palette"] .panel').evaluate((el) => {
  const style = getComputedStyle(el);
  return { width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height, radius: style.borderRadius };
});
check('mobile search is fullscreen', Math.round(mobilePanel.width) === 390 && Math.round(mobilePanel.height) === 844 && mobilePanel.radius === '0px', JSON.stringify(mobilePanel));
await mobile.keyboard.press('Escape');

await openMobile('/components/action-sheet', '[data-testid="component-page"]');
await mobile.locator('[data-testid="action-sheet-trigger"]').click();
await mobile.waitForTimeout(400);
check('mobile ActionSheet opens', (await mobile.locator('m-action-sheet .card[role="dialog"]').count()) === 1);
check('mobile ActionSheet lists four actions', (await mobile.locator('m-action-sheet .item').count()) === 4);
await mobile.screenshot({ path: resolve(SHOT_DIR, 'mobile-action-sheet.png'), fullPage: false });
await mobile.locator('m-action-sheet .item').last().click();
await mobile.waitForTimeout(500);
check('mobile ActionSheet closes after choosing', (await mobile.locator('m-action-sheet[open]').count()) === 0);

await openMobile('/components/search-bar', '[data-testid="component-page"]');
await mobile.locator('m-search-bar input').fill('Maya');
await mobile.waitForTimeout(400);
check('mobile SearchBar filters the list', (await mobile.locator('.phone m-list-cell').count()) === 1);
await mobile.locator('m-search-bar .clear').click();
await mobile.waitForTimeout(300);
check('mobile SearchBar clears the query', (await mobile.locator('.phone m-list-cell').count()) === 5);

await openMobile('/components/slider', '[data-testid="component-page"]');
await mobile.locator('[data-testid="preview-mobile-toggle"]').click();
await mobile.waitForTimeout(350);
check('mobile Slider renders three rows', (await mobile.locator('m-slider').count()) === 3);
check('mobile Slider shows its value', clean(await mobile.locator('m-slider .value').first().innerText()) === '48%');

await openMobile('/components/progress', '[data-testid="component-page"]');
await mobile.locator('[data-testid="preview-mobile-toggle"]').click();
await mobile.waitForTimeout(350);
check('mobile Progress renders line and ring', (await mobile.locator('m-progress').count()) === 4 && (await mobile.locator('m-progress svg').count()) === 2);

await openMobile('/components/skeleton', '[data-testid="component-page"]');
await mobile.locator('[data-testid="preview-mobile-toggle"]').click();
await mobile.waitForTimeout(350);
const mobileShimmer = await mobile.locator('m-skeleton .animated').first().evaluate((el) => getComputedStyle(el, '::after').animationDuration);
check('mobile Skeleton uses the 1.4s shimmer', mobileShimmer === '1.4s', mobileShimmer);

await openMobile('/components/empty', '[data-testid="component-page"]');
await mobile.locator('[data-testid="preview-mobile-toggle"]').click();
await mobile.waitForTimeout(350);
check('mobile Empty renders a line illustration', (await mobile.locator('m-empty svg').count()) === 1);

await openMobile('/components/date-picker', '[data-testid="component-page"]');
await mobile.locator('[data-testid="preview-mobile-toggle"]').click();
await mobile.waitForTimeout(350);
await mobile.locator('m-date-picker .row').click();
await mobile.waitForTimeout(400);
check('mobile DatePicker opens a bottom sheet', await mobile.locator('m-date-picker .panel[role="dialog"]').isVisible());
check('mobile DatePicker renders six weeks', (await mobile.locator('m-date-picker .day').count()) === 42);
await mobile.locator('m-date-picker [data-date="2026-03-19"]').click();
await mobile.waitForTimeout(450);
check('mobile DatePicker selection updates the row', clean(await mobile.locator('m-date-picker .value').innerText()).includes('2026年3月19日') && clean(await mobile.locator('.demo-note').last().innerText()).includes('2026-03-19'));
check('mobile DatePicker closes after selecting', !(await mobile.locator('m-date-picker .panel[role="dialog"]').isVisible()));

await openMobile('/components/alert', '[data-testid="component-page"]');
await mobile.locator('[data-testid="preview-mobile-toggle"]').click();
await mobile.waitForTimeout(350);
await mobile.locator('[data-testid="alert-trigger"]').click();
await mobile.waitForTimeout(400);
const alertWidth = await mobile.locator('m-alert .panel').evaluate((el) => el.getBoundingClientRect().width);
check('mobile Alert uses a 270px system dialog', Math.round(alertWidth) === 270, `${alertWidth}px`);
await mobile.locator('m-alert .action').first().click();
await mobile.waitForTimeout(400);
check('mobile Alert dismisses with cancel', (await mobile.locator('m-alert[open]').count()) === 0);

const mobileSheetOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('mobile component pages stay within the viewport', mobileSheetOverflow <= 1, `${mobileSheetOverflow}px`);

/* ------------------------------------------------- theme / locale / motion */

await open('/components', '[data-testid="docs-sidebar"]');
await page.locator('[data-testid="locale-toggle"]').click();
await page.waitForTimeout(400);
const enTitle = clean(await page.locator('.components-head h1').innerText());
const enGroup = clean(await page.locator('.nav-group[data-group="essentials"] .nav-group-title').innerText());
check('docs switch to English copy', enTitle === 'One language, two platforms' && /essentials/i.test(enGroup), `${enTitle} / ${enGroup}`);
const enLead = clean(await page.locator('.components-head .lead').innerText());
check('English lead is translated', enLead.includes('44 components'), enLead.slice(0, 80));
await page.locator('[data-testid="locale-toggle"]').click();
await page.waitForTimeout(350);
check('docs return to Chinese copy', clean(await page.locator('.components-head h1').innerText()).includes('一套语言'));

await open('/components/button', '[data-testid="component-page"]');
await page.keyboard.press('Tab');
await page.waitForTimeout(100);
const focusTarget = page.locator('[data-testid="preview-stage"] d-button button').first();
await focusTarget.evaluate((el) => el.focus());
await page.waitForTimeout(300);
const focusStyle = await focusTarget.evaluate((el) => {
  const style = getComputedStyle(el);
  return { visible: el.matches(':focus-visible'), outline: style.outlineWidth, shadow: style.boxShadow };
});
check('focus-visible uses a 2px accent outline', focusStyle.visible && focusStyle.outline === '2px', JSON.stringify(focusStyle));
check('focus-visible adds a 4px ring', /4px/.test(focusStyle.shadow), focusStyle.shadow);

await page.locator('[data-variant="states"]').click();
await page.waitForTimeout(300);
const primary = page.locator('[data-testid="preview-stage"] d-button button').first();
const pbox = await primary.boundingBox();
await page.mouse.move(pbox.x + pbox.width / 2, pbox.y + pbox.height / 2);
await page.mouse.down();
await page.waitForTimeout(350);
const pressedTransform = await primary.evaluate((el) => getComputedStyle(el).transform);
await page.mouse.up();
check('pressed controls scale to 0.98', pressedTransform.includes('0.98'), pressedTransform);
const disabledTransition = await page.locator('[data-testid="preview-stage"] d-button[disabled] button').evaluate((el) => getComputedStyle(el).transitionDuration);
check('disabled controls skip animation', /^0s(, 0s)*$/.test(disabledTransition), disabledTransition);

await open('/components/table', '[data-testid="table-demo"]');
const table = page.locator('[data-testid="table-demo"]');
const initialSelected = await table.locator('tbody tr[data-selected="true"]').count();
check('table starts with controlled selection', initialSelected === 2, `${initialSelected} rows`);
await table.locator('tbody tr').nth(0).focus();
await page.keyboard.press('ArrowDown');
await page.waitForTimeout(200);
const focusedKey = await table.evaluate((host) => host.shadowRoot?.activeElement?.getAttribute('data-key'));
check('table rows support arrow-key navigation', focusedKey === 'prj-1038', String(focusedKey));
await page.keyboard.press('Enter');
await page.waitForTimeout(300);
check('table rows toggle selection from the keyboard', (await table.locator('tbody tr[data-selected="true"]').count()) === 3);
const hoverRow = table.locator('tbody tr').nth(3);
const hoverCell = hoverRow.locator('td').nth(1);
await page.mouse.move(8, 8);
await page.waitForTimeout(200);
const beforeHover = await hoverCell.evaluate((el) => getComputedStyle(el).backgroundColor);
await hoverRow.hover();
await page.waitForTimeout(260);
const afterHover = await hoverCell.evaluate((el) => getComputedStyle(el).backgroundColor);
check('table row hover uses a 4% surface', beforeHover !== afterHover && afterHover !== 'rgba(0, 0, 0, 0)', `${beforeHover} → ${afterHover}`);

const reducedContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const reduced = await reducedContext.newPage();
await reduced.goto(`${url}#/components/skeleton`, { waitUntil: 'networkidle' });
await reduced.waitForSelector('[data-testid="component-page"]');
await reduced.waitForTimeout(300);
const reducedAnimation = await reduced.locator('d-skeleton .animated').first().evaluate((el) => getComputedStyle(el, '::after').animationName);
check('reduced motion disables shimmer', reducedAnimation === 'none', reducedAnimation);
await reducedContext.close();

await open('/components', '[data-testid="docs-sidebar"]');
const toastCount = await page.evaluate(async () => {
  const stack = document.getElementById('docs-toast');
  for (let index = 0; index < 4; index += 1) stack.push(`Toast ${index + 1}`, { duration: 6000 });
  await stack.updateComplete;
  return stack.shadowRoot?.querySelectorAll('.toast').length ?? -1;
});
check('toast stack caps at three messages', toastCount === 3, `${toastCount} toasts`);

check('no console errors on desktop flows', consoleErrors.length === 0, consoleErrors.slice(0, 4).join(' | '));
check('no console errors on mobile flows', mobileErrors.length === 0, mobileErrors.slice(0, 4).join(' | '));

/* ---------------------------------------------------------------- video */

async function recordTour() {
  await rm(VIDEO_DIR, { recursive: true, force: true });
  await mkdir(VIDEO_DIR, { recursive: true });
  const videoContext = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: VIDEO_DIR, size: { width: 1280, height: 800 } },
  });
  await videoContext.addInitScript(() => localStorage.clear());
  const tour = await videoContext.newPage();
  const video = tour.video();
  await tour.goto(`${url}#/components`, { waitUntil: 'networkidle' });
  await tour.waitForTimeout(900);
  const target = tour.locator('[data-component="chart"]');
  await target.scrollIntoViewIfNeeded();
  await target.hover();
  await tour.waitForTimeout(1200);
  await tour.keyboard.press('Control+K');
  await tour.waitForSelector('[data-testid="command-palette"][open]', { state: 'attached' });
  await tour.locator('[data-testid="command-palette"] input').fill('chart');
  await tour.waitForTimeout(1100);
  await tour.keyboard.press('Home');
  await tour.waitForTimeout(300);
  await tour.keyboard.press('Enter');
  await tour.waitForTimeout(900);
  await tour.waitForSelector('[data-variant="pie"]', { timeout: 5000 });
  await tour.locator('[data-variant="pie"]').click();
  await tour.waitForTimeout(1300);
  await tour.goto(`${url}#/components/date-picker`, { waitUntil: 'networkidle' });
  await tour.waitForTimeout(700);
  await tour.locator('d-date-picker .trigger').click();
  await tour.waitForTimeout(900);
  await tour.locator('d-date-picker [data-date="2026-03-21"]').click();
  await tour.waitForTimeout(1100);
  await tour.goto(`${url}#/components`, { waitUntil: 'networkidle' });
  await tour.waitForTimeout(900);
  await tour.locator('[data-component="slider"]').hover();
  await tour.waitForTimeout(900);
  await tour.locator('[data-jump="forms"]').click();
  await tour.waitForTimeout(1400);
  await videoContext.close();
  return video.path();
}

const videoPath = await recordTour();
const videoInfo = await stat(videoPath);
check('v4 interaction video recorded', videoInfo.size > 100_000, `${videoPath} · ${videoInfo.size} bytes`);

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
