import { mkdir, rm, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startDocsServer } from './serve-docs.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const PROJECT_ROOT = resolve(HERE, '..');
const SHOT_DIR = resolve(PROJECT_ROOT, 'docs-screenshots', 'v5');
const VIDEO_DIR = resolve(SHOT_DIR, 'video');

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
const norm = (value) => String(value ?? '').toLowerCase().replace(/\s+/g, '');
const same = (a, b) => norm(a) === norm(b);

function toRgba(value) {
  const text = String(value ?? '').trim();
  const direct = parseColor(text);
  if (direct) return direct;
  const hex = text.match(/^#([0-9a-f]{3,8})$/i);
  if (hex) {
    let code = hex[1];
    if (code.length === 3) code = code.split('').map((part) => part + part).join('');
    if (code.length === 6) code += 'ff';
    if (code.length !== 8) return null;
    return [
      Number.parseInt(code.slice(0, 2), 16),
      Number.parseInt(code.slice(2, 4), 16),
      Number.parseInt(code.slice(4, 6), 16),
      Number.parseInt(code.slice(6, 8), 16) / 255,
    ];
  }
  const srgb = text.match(/^color\(srgb\s+([^)]+)\)$/i);
  if (srgb) {
    const parts = srgb[1].split(/[\s/]+/).filter(Boolean).map(Number);
    if (parts.length >= 3) return [parts[0] * 255, parts[1] * 255, parts[2] * 255, parts.length > 3 ? parts[3] : 1];
  }
  return null;
}

function colorEq(a, b) {
  const left = toRgba(a);
  const right = toRgba(b);
  if (!left || !right) return norm(a) === norm(b);
  return left.every((part, index) => Math.abs(part - right[index]) <= (index === 3 ? 0.02 : 1.5));
}

function attachErrors(page, bucket) {
  page.on('console', (message) => {
    if (message.type() === 'error') bucket.push(message.text());
  });
  page.on('pageerror', (error) => bucket.push(`pageerror: ${error.message}`));
}

function parseColor(value) {
  const match = String(value).match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  if (parts.length < 3) return null;
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
}

function luminance([r, g, b]) {
  const channel = (value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(fg, bg) {
  const front = toRgba(fg);
  const back = toRgba(bg);
  if (!front || !back) return 0;
  const alpha = front[3];
  const composited = [
    front[0] * alpha + back[0] * (1 - alpha),
    front[1] * alpha + back[1] * (1 - alpha),
    front[2] * alpha + back[2] * (1 - alpha),
  ];
  const l1 = luminance(composited);
  const l2 = luminance(back);
  const [light, dark] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (light + 0.05) / (dark + 0.05);
}

const { server, url } = await startDocsServer({ port: 4176 });
const { chromium } = await import(PLAYWRIGHT_MODULE);
const browser = await chromium.launch({ executablePath: CHROMIUM_PATH, args: ['--no-sandbox'] });

await rm(SHOT_DIR, { recursive: true, force: true });
await mkdir(SHOT_DIR, { recursive: true });
await mkdir(VIDEO_DIR, { recursive: true });

check(
  'v5 docs build exists',
  (await stat(resolve(PROJECT_ROOT, 'apps/docs/dist/index.html'))).size > 0,
  'apps/docs/dist/index.html',
);

const context = await browser.newContext({ viewport: { width: 1440, height: 1040 }, deviceScaleFactor: 1 });
await context.addInitScript(() => localStorage.clear());
const page = await context.newPage();
const consoleErrors = [];
attachErrors(page, consoleErrors);

async function open(hash, selector) {
  await page.goto(`${url}#${hash}`, { waitUntil: 'networkidle' });
  if (selector) await page.waitForSelector(selector, { timeout: 6000 });
  await page.waitForTimeout(420);
}

async function isMobilePreview() {
  return (await page.locator('[data-testid="preview-mobile"]').count()) > 0;
}

async function ensureMobile() {
  if (await isMobilePreview()) return;
  const toggle = page.locator('[data-testid="preview-mobile-toggle"]');
  if ((await toggle.count()) && !(await toggle.isDisabled())) {
    await toggle.click();
    await page.waitForTimeout(420);
  }
}

async function ensureDesktop() {
  if (!(await isMobilePreview())) return;
  const toggle = page.locator('[data-testid="preview-desktop-toggle"]');
  if ((await toggle.count()) && !(await toggle.isDisabled())) {
    await toggle.click();
    await page.waitForTimeout(360);
  }
}

async function phoneShot(name) {
  await page.locator('.phone').screenshot({ path: resolve(SHOT_DIR, `${name}.png`) });
}

async function phoneMetrics() {
  return page.evaluate(() => {
    const phone = document.querySelector('.phone');
    const body = document.querySelector('.phone-body');
    const status = document.querySelector('.phone-status');
    const home = document.querySelector('.phone-home');
    const island = getComputedStyle(phone, '::after');
    const indicator = getComputedStyle(home, '::after');
    const style = getComputedStyle(phone);
    return {
      width: phone.getBoundingClientRect().width,
      height: phone.getBoundingClientRect().height,
      radius: style.borderRadius,
      bodyHeight: body.getBoundingClientRect().height,
      statusHeight: status.getBoundingClientRect().height,
      statusSvgs: status.querySelectorAll('svg').length,
      time: status.querySelector('.phone-time')?.textContent?.trim(),
      homeHeight: home.getBoundingClientRect().height,
      islandWidth: island.width,
      islandHeight: island.height,
      indicatorWidth: indicator.width,
      indicatorHeight: indicator.height,
    };
  });
}

/* ---------------------------------------------------------------- shell */

await open('/components', '[data-testid="docs-sidebar"]');
check('top nav is 52–56px tall', [52, 53, 54, 55, 56].includes(Math.round(await page.locator('.topnav').evaluate((el) => el.getBoundingClientRect().height))));
const brand = clean(await page.locator('.brand').innerText());
check('docs brand reports v5.0', brand.includes('Acme UI') && brand.includes('v5.0'), brand);
check('sidebar renders 11 nav groups', (await page.locator('.nav-group').count()) === 11, String(await page.locator('.nav-group').count()));
check('sidebar exposes three scene links', (await page.locator('.docs-nav a[data-nav^="/scenes/"]').count()) === 3);
check('scene nav group is labelled Scenes', /场景|Scenes/i.test(clean(await page.locator('.nav-group[data-group="scenes"] .nav-group-title').innerText())));
const navType = await page.locator('.nav-group-title').first().evaluate((el) => {
  const style = getComputedStyle(el);
  return { size: style.fontSize, transform: style.textTransform, spacing: style.letterSpacing };
});
check('nav group titles are 11px uppercase', navType.size === '11px' && navType.transform === 'uppercase', JSON.stringify(navType));
check('nav group titles keep 0.06em tracking', Number.parseFloat(navType.spacing) > 0.5, navType.spacing);
check('overview still lists 44 components', (await page.locator('.component-card').count()) === 44);
check('overview header reports 44 / 9', /44/.test(clean(await page.locator('.component-stats').innerText())) && /9/.test(clean(await page.locator('.component-stats').innerText())));
const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
check('docs shell has no horizontal overflow at 1440px', desktopOverflow <= 1, `${desktopOverflow}px`);

/* ------------------------------------------------------------ type scale */

const tokens = await page.evaluate(() => {
  const style = getComputedStyle(document.documentElement);
  const read = (name) => style.getPropertyValue(name).trim();
  const keys = ['large-title', 'title-1', 'title-2', 'title-3', 'headline', 'body', 'callout', 'subhead', 'footnote', 'caption-1', 'caption-2'];
  const size = {};
  const leading = {};
  const tracking = {};
  for (const key of keys) {
    size[key] = read(`--ui-text-${key}`);
    leading[key] = read(`--ui-leading-${key}`);
    tracking[key] = read(`--ui-tracking-${key}`);
  }
  return { size, leading, tracking };
});

const expectedType = {
  'large-title': [34, 41, '0.012em'],
  'title-1': [28, 34, '0.014em'],
  'title-2': [22, 28, '-0.012em'],
  'title-3': [20, 25, '-0.023em'],
  headline: [17, 22, '-0.026em'],
  body: [17, 22, '-0.026em'],
  callout: [16, 21, '-0.020em'],
  subhead: [15, 20, '-0.016em'],
  footnote: [13, 18, '-0.006em'],
  'caption-1': [12, 16, '0em'],
  'caption-2': [11, 13, '0.006em'],
};
for (const [key, [size, leading, tracking]] of Object.entries(expectedType)) {
  check(`type ${key} is ${size}/${leading}`, tokens.size[key] === `${size}px` && tokens.leading[key] === `${leading}px`, `${tokens.size[key]} / ${tokens.leading[key]}`);
  const actualTracking = Number.parseFloat(tokens.tracking[key] || '0');
  const expectedValue = Number.parseFloat(tracking) || 0;
  check(`type ${key} tracking ${tracking}`, Math.abs(actualTracking - expectedValue) < 0.0005, tokens.tracking[key]);
}

await open('/design', '.spec-large-title');
const specimens = await page.evaluate(() => {
  const read = (selector) => {
    const node = document.querySelector(selector);
    if (!node) return null;
    const style = getComputedStyle(node);
    return { size: style.fontSize, leading: style.lineHeight, weight: style.fontWeight, tracking: style.letterSpacing };
  };
  return {
    large: read('.spec-large-title'),
    title1: read('.spec-title-1'),
    title3: read('.spec-title-3'),
    body: read('.spec-body'),
    footnote: read('.spec-footnote'),
    caption2: read('.spec-caption-2'),
  };
});
check('large title specimen is 34/41 Regular', specimens.large?.size === '34px' && specimens.large?.leading === '41px' && specimens.large?.weight === '400', JSON.stringify(specimens.large));
check('large title specimen tracking is +0.012em', specimens.large?.tracking === '0.408px', specimens.large?.tracking);
check('title 1 specimen is 28/34 Regular', specimens.title1?.size === '28px' && specimens.title1?.leading === '34px' && specimens.title1?.weight === '400', JSON.stringify(specimens.title1));
check('title 3 specimen is 20/25 Regular', specimens.title3?.size === '20px' && specimens.title3?.leading === '25px', JSON.stringify(specimens.title3));
check('body specimen is 17/22', specimens.body?.size === '17px' && specimens.body?.leading === '22px', JSON.stringify(specimens.body));
check('body specimen tracking is −0.026em', specimens.body?.tracking === '-0.442px', specimens.body?.tracking);
check('footnote specimen is 13/18', specimens.footnote?.size === '13px' && specimens.footnote?.leading === '18px', JSON.stringify(specimens.footnote));
check('caption 2 specimen is 11/13', specimens.caption2?.size === '11px' && specimens.caption2?.leading === '13px', JSON.stringify(specimens.caption2));

/* --------------------------------------------------------------- colors */

const colors = await page.evaluate(() => {
  const root = getComputedStyle(document.documentElement);
  const read = (style) => {
    const pick = (name) => style.getPropertyValue(`--ui-color-${name}`).trim();
    return {
      label: pick('label'),
      label2: pick('label-2'),
      label3: pick('label-3'),
      separator: pick('separator'),
      separatorOpaque: pick('separator-opaque'),
      groupedBg: pick('grouped-bg'),
      groupedSurface: pick('grouped-surface'),
      nested: pick('grouped-surface-nested'),
      accent: pick('primary'),
      accentOn: pick('primary-on'),
      green: pick('system-green'),
      orange: pick('system-orange'),
      red: pick('system-red'),
      switchOff: pick('switch-off'),
      scrim: pick('scrim'),
      thumb: pick('segmented-thumb'),
      grabber: pick('grabber'),
      fill4: pick('fill-4'),
    };
  };
  const light = read(root);
  const probe = document.createElement('div');
  probe.dataset.theme = 'dark';
  document.body.append(probe);
  const dark = read(getComputedStyle(probe));
  probe.remove();
  return { light, dark };
});

const lightSurfaceChecks = {
  'page background #F2F2F7': ['groupedBg', '#f2f2f7'],
  'card surface #FFFFFF': ['groupedSurface', '#ffffff'],
  'nested surface #EFEFF4': ['nested', '#efeff4'],
  'label rgba(0,0,0,.9)': ['label', 'rgba(0, 0, 0, 0.9)'],
  'secondary label #6E6E73': ['label2', '#6e6e73'],
  'separator rgba(60,60,67,.29)': ['separator', 'rgba(60, 60, 67, 0.29)'],
  'accent #0071E3': ['accent', '#0071e3'],
  'success #34C759': ['green', '#34c759'],
  'warning #FF9500': ['orange', '#ff9500'],
  'danger #FF3B30': ['red', '#ff3b30'],
  'switch off rgba(120,120,128,.16)': ['switchOff', 'rgba(120, 120, 128, 0.16)'],
  'scrim rgba(0,0,0,.4)': ['scrim', 'rgba(0, 0, 0, 0.4)'],
  'segmented thumb #FFFFFF': ['thumb', '#ffffff'],
  'grabber #C7C7CC': ['grabber', '#c7c7cc'],
};
for (const [name, [key, value]] of Object.entries(lightSurfaceChecks)) {
  check(`light ${name}`, colorEq(colors.light[key], value), colors.light[key]);
}
const darkSurfaceChecks = {
  'page #000000': ['groupedBg', '#000000'],
  'card #1C1C1E': ['groupedSurface', '#1c1c1e'],
  'nested #2C2C2E': ['nested', '#2c2c2e'],
  'label rgba(255,255,255,.92)': ['label', 'rgba(255, 255, 255, 0.92)'],
  'secondary #A1A1A6': ['label2', '#a1a1a6'],
  'separator rgba(84,84,88,.6)': ['separator', 'rgba(84, 84, 88, 0.6)'],
  'accent #0A84FF': ['accent', '#0a84ff'],
  'success #30D158': ['green', '#30d158'],
  'warning #FF9F0A': ['orange', '#ff9f0a'],
  'danger #FF453A': ['red', '#ff453a'],
  'primary text #000000': ['accentOn', '#000000'],
  'segmented thumb #636366': ['thumb', '#636366'],
};
for (const [name, [key, value]] of Object.entries(darkSurfaceChecks)) {
  check(`dark ${name}`, colorEq(colors.dark[key], value), colors.dark[key]);
}

const contrastLabelWhite = contrast(colors.light.label, '#ffffff');
const contrastSecondaryWhite = contrast(colors.light.label2, '#ffffff');
const contrastSecondaryGrouped = contrast(colors.light.label2, colors.light.groupedBg);
const contrastDarkLabel = contrast(colors.dark.label, colors.dark.groupedSurface);
const contrastDarkSecondary = contrast(colors.dark.label2, colors.dark.groupedSurface);
const contrastCaption2 = contrast(colors.light.label2, colors.light.groupedBg);
check('primary label contrast ≥ 4.5 on white', contrastLabelWhite >= 4.5, contrastLabelWhite.toFixed(2));
check('secondary label contrast ≥ 4.5 on white', contrastSecondaryWhite >= 4.5, contrastSecondaryWhite.toFixed(2));
check('secondary label contrast ≥ 4.5 on grouped page', contrastSecondaryGrouped >= 4.5, contrastSecondaryGrouped.toFixed(2));
check('secondary label is 5.07:1 on white', Math.abs(contrastSecondaryWhite - 5.07) < 0.05, contrastSecondaryWhite.toFixed(3));
check('dark label contrast ≥ 4.5 on #1C1C1E', contrastDarkLabel >= 4.5, contrastDarkLabel.toFixed(2));
check('dark secondary contrast ≥ 4.5 on #1C1C1E', contrastDarkSecondary >= 4.5, contrastDarkSecondary.toFixed(2));
check('11px tab label still ≥ 4.5 on grouped page', contrastCaption2 >= 4.5, contrastCaption2.toFixed(2));

/* ----------------------------------------------------------- phone frame */

await open('/scenes/forms');
const frame = await phoneMetrics();
check('preview phone is 390×844', Math.round(frame.width) === 390 && Math.round(frame.height) === 844, `${frame.width}×${frame.height}`);
check('preview phone radius is 44px', frame.radius === '44px', frame.radius);
check('status bar is 47px tall', Math.round(frame.statusHeight) === 47, `${frame.statusHeight}px`);
check('status bar shows 9:41 and three svg glyphs', frame.time === '9:41' && frame.statusSvgs === 3, `${frame.time} / ${frame.statusSvgs}`);
check('dynamic island is 126×37', Math.round(Number.parseFloat(frame.islandWidth)) === 126 && Math.round(Number.parseFloat(frame.islandHeight)) === 37, `${frame.islandWidth}×${frame.islandHeight}`);
check('home indicator area is 34px', Math.round(frame.homeHeight) === 34, `${frame.homeHeight}px`);
check('home indicator is 134×5', Math.round(Number.parseFloat(frame.indicatorWidth)) === 134 && Math.round(Number.parseFloat(frame.indicatorHeight)) === 5, `${frame.indicatorWidth}×${frame.indicatorHeight}`);
check('phone body fills the safe area', Math.round(frame.bodyHeight) === 761, `${frame.bodyHeight}px`);

/* ------------------------------------------------------------- scenes */

const forms = await page.evaluate(() => {
  const phone = document.querySelector('.phone');
  const nav = phone.querySelector('m-nav-bar');
  const h1 = nav?.shadowRoot?.querySelector('h1');
  return {
    sections: phone.querySelectorAll('m-list-section').length,
    cells: phone.querySelectorAll('m-list-cell').length,
    inputs: phone.querySelectorAll('m-input').length,
    switches: phone.querySelectorAll('m-switch').length,
    datePickers: phone.querySelectorAll('m-date-picker').length,
    h1Size: h1 ? getComputedStyle(h1).fontSize : '',
    h1Leading: h1 ? getComputedStyle(h1).lineHeight : '',
    h1Weight: h1 ? getComputedStyle(h1).fontWeight : '',
    bg: getComputedStyle(phone.querySelector('.phone-body')).backgroundColor,
    card: getComputedStyle(phone.querySelector('m-list-section').shadowRoot.querySelector('.card')).backgroundColor,
  };
});
check('forms scene shows four grouped sections', forms.sections === 4, String(forms.sections));
check('forms scene renders six list rows', forms.cells === 6, String(forms.cells));
check('forms scene includes inset inputs', forms.inputs === 3, String(forms.inputs));
check('forms scene includes switches', forms.switches === 3, String(forms.switches));
check('forms scene includes a date row', forms.datePickers === 1);
check('forms nav large title is 34/41 Regular', forms.h1Size === '34px' && forms.h1Leading === '41px' && forms.h1Weight === '400', `${forms.h1Size}/${forms.h1Leading}/${forms.h1Weight}`);
check('scene page uses #F2F2F7 behind cards', forms.bg === 'rgb(242, 242, 247)', forms.bg);
check('scene cards are white', forms.card === 'rgb(255, 255, 255)', forms.card);

const formsOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
check('forms scene has no horizontal overflow', formsOverflow <= 1, `${formsOverflow}px`);

await phoneShot('mobile-form-light');

await page.evaluate(() => document.querySelector('.phone .m-scroll').scrollTo({ top: 220 }));
await page.waitForTimeout(520);
const collapsed = await page.evaluate(() => {
  const nav = document.querySelector('.phone m-nav-bar');
  return {
    attr: nav.hasAttribute('data-collapsed'),
    scrolled: nav.hasAttribute('data-scrolled'),
    height: nav.getBoundingClientRect().height,
    centerOpacity: getComputedStyle(nav.shadowRoot.querySelector('.center')).opacity,
  };
});
check('large title collapses after 52px of scroll', collapsed.attr, String(collapsed.attr));
check('collapsed nav bar becomes 44px + hairline', Math.round(collapsed.height) === 45, `${collapsed.height}px`);
check('centered 17px title fades in after collapse', collapsed.centerOpacity === '1', collapsed.centerOpacity);
check('nav shows a separator once scrolled', collapsed.scrolled);
await phoneShot('mobile-nav-collapsed');
await page.evaluate(() => document.querySelector('.phone .m-scroll').scrollTo({ top: 0 }));
await page.waitForTimeout(420);
check('large title returns at the top', await page.evaluate(() => !document.querySelector('.phone m-nav-bar').hasAttribute('data-collapsed')));

await page.locator('.phone m-input input').first().click();
await page.waitForTimeout(260);
const focusStyle = await page.evaluate(() => {
  const input = document.querySelector('.phone m-input');
  const field = input.shadowRoot.querySelector('.field');
  const style = getComputedStyle(field);
  return { shadow: style.boxShadow, border: style.borderTopColor };
});
check('precise pointer focus paints a 2px inner accent ring', /inset/.test(focusStyle.shadow) && /2px/.test(focusStyle.shadow), focusStyle.shadow);
await phoneShot('mobile-input-focus');

await page.locator('[data-testid="theme-toggle"]').click();
await page.waitForTimeout(520);
const darkForm = await page.evaluate(() => {
  const phone = document.querySelector('.phone');
  return {
    bg: getComputedStyle(phone).backgroundColor,
    card: getComputedStyle(document.querySelector('.phone m-list-section').shadowRoot.querySelector('.card')).backgroundColor,
    label: getComputedStyle(document.querySelector('.phone-body')).color,
  };
});
check('dark form uses a black page', darkForm.bg === 'rgb(0, 0, 0)', darkForm.bg);
check('dark form cards are #1C1C1E', darkForm.card === 'rgb(28, 28, 30)', darkForm.card);
check('dark form labels are 92% white', darkForm.label === 'rgba(255, 255, 255, 0.92)', darkForm.label);
await phoneShot('mobile-form-dark');
await page.locator('[data-testid="theme-toggle"]').click();
await page.waitForTimeout(420);

await open('/scenes/settings');
const settings = await page.evaluate(() => {
  const phone = document.querySelector('.phone');
  return {
    sections: phone.querySelectorAll('m-list-section').length,
    cells: phone.querySelectorAll('m-list-cell').length,
    tabs: phone.querySelector('m-tab-bar')?.shadowRoot.querySelectorAll('.item').length,
    switches: phone.querySelectorAll('m-switch').length,
  };
});
check('settings scene shows three sections', settings.sections === 3, String(settings.sections));
check('settings scene renders seven rows', settings.cells === 7, String(settings.cells));
check('settings scene includes a four-item tab bar', settings.tabs === 4, String(settings.tabs));
check('settings scene includes switches', settings.switches === 1);
await phoneShot('mobile-settings');

await open('/scenes/list');
const listScene = await page.evaluate(() => {
  const phone = document.querySelector('.phone');
  const segments = phone.querySelector('m-segmented');
  return {
    sections: phone.querySelectorAll('m-list-section').length,
    cells: phone.querySelectorAll('m-list-cell').length,
    segments: segments?.shadowRoot.querySelectorAll('button').length,
    segmentWidths: segments ? [...segments.shadowRoot.querySelectorAll('button')].map((el) => Math.round(el.getBoundingClientRect().width)) : [],
    tabs: phone.querySelector('m-tab-bar')?.shadowRoot.querySelectorAll('.item').length,
  };
});
check('list scene shows two sections', listScene.sections === 2, String(listScene.sections));
check('list scene renders six rows', listScene.cells === 6, String(listScene.cells));
check('list scene segmented control has four equal options', listScene.segments === 4 && Math.max(...listScene.segmentWidths) - Math.min(...listScene.segmentWidths) <= 1, JSON.stringify(listScene.segmentWidths));
check('list scene includes a tab bar', listScene.tabs === 4);
const listOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
check('list scene has no horizontal overflow', listOverflow <= 1, `${listOverflow}px`);
await phoneShot('mobile-list');

const sceneSeparators = await page.evaluate(() => {
  const cells = [...document.querySelectorAll('.phone m-list-cell')];
  const iconRow = cells.find((cell) => cell.shadowRoot.querySelector('.cell')?.classList.contains('has-icon'));
  const plainRow = cells.find((cell) => !cell.shadowRoot.querySelector('.cell')?.classList.contains('has-icon'));
  return {
    icon: iconRow ? getComputedStyle(iconRow.shadowRoot.querySelector('.cell'), '::after').left : '',
    plain: plainRow ? getComputedStyle(plainRow.shadowRoot.querySelector('.cell'), '::after').left : '',
  };
});
check('icon rows inset separators to 64px', sceneSeparators.icon === '64px', sceneSeparators.icon);
check('plain rows inset separators to 16px', sceneSeparators.plain === '16px', sceneSeparators.plain);

/* ----------------------------------------------------------- list cell */

await ensureDesktop();
await open('/components/list-cell');
await ensureMobile();
const cell = await page.evaluate(() => {
  const host = document.querySelector('.phone m-list-cell');
  const root = host.shadowRoot;
  const title = getComputedStyle(root.querySelector('.title'));
  const cellBox = root.querySelector('.cell').getBoundingClientRect();
  const icon = root.querySelector('.icon').getBoundingClientRect();
  const chevron = root.querySelector('.chevron svg').getBoundingClientRect();
  const sep = getComputedStyle(root.querySelector('.cell'), '::after');
  return {
    height: cellBox.height,
    titleSize: title.fontSize,
    titleLeading: title.lineHeight,
    titleColor: title.color,
    iconWidth: icon.width,
    iconHeight: icon.height,
    iconRadius: getComputedStyle(root.querySelector('.icon')).borderRadius,
    chevronWidth: chevron.width,
    chevronHeight: chevron.height,
    chevronColor: getComputedStyle(root.querySelector('.chevron')).color,
    sepLeft: sep.left,
    sepColor: sep.backgroundColor,
  };
});
check('list cell is 44px without subtitle', Math.round(cell.height) === 44, `${cell.height}px`);
check('list cell title is 17/22 label', cell.titleSize === '17px' && cell.titleLeading === '22px' && colorEq(cell.titleColor, 'rgba(0, 0, 0, 0.9)'), `${cell.titleSize}/${cell.titleLeading}/${cell.titleColor}`);
check('list icon is 29×29 with 7px radius', Math.round(cell.iconWidth) === 29 && Math.round(cell.iconHeight) === 29 && cell.iconRadius === '7px', `${cell.iconWidth}×${cell.iconHeight} r${cell.iconRadius}`);
check('chevron is 8×13 and tertiary', Math.round(cell.chevronWidth) === 8 && Math.round(cell.chevronHeight) === 13 && colorEq(cell.chevronColor, 'rgba(60, 60, 67, 0.3)'), `${cell.chevronWidth}×${cell.chevronHeight} ${cell.chevronColor}`);
check('icon row separator is inset 64px', cell.sepLeft === '64px', cell.sepLeft);
check('separator uses the separator token', colorEq(cell.sepColor, 'rgba(60, 60, 67, 0.29)'), cell.sepColor);

const cell2 = await page.evaluate(() => {
  const hosts = [...document.querySelectorAll('.phone m-list-cell')];
  const host = hosts.find((el) => el.shadowRoot.querySelector('.has-subtitle'));
  const root = host.shadowRoot;
  const sub = getComputedStyle(root.querySelector('.subtitle'));
  const value = getComputedStyle(root.querySelector('.value'));
  return {
    height: root.querySelector('.cell').getBoundingClientRect().height,
    subSize: sub.fontSize,
    subLeading: sub.lineHeight,
    subColor: sub.color,
    valueSize: value.fontSize,
    valueColor: value.color,
  };
});
check('subtitle cells are 60px tall', Math.round(cell2.height) === 60, `${cell2.height}px`);
check('subtitle is 15/20 secondary', cell2.subSize === '15px' && cell2.subLeading === '20px' && colorEq(cell2.subColor, '#6e6e73'), `${cell2.subSize}/${cell2.subLeading}/${cell2.subColor}`);
check('value is 17px secondary', cell2.valueSize === '17px' && colorEq(cell2.valueColor, '#6e6e73'), `${cell2.valueSize}/${cell2.valueColor}`);

const press = await page.evaluate(async () => {
  const host = document.querySelector('.phone m-list-cell[interactive]');
  const el = host.shadowRoot.querySelector('.cell');
  const before = getComputedStyle(el).backgroundColor;
  el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  host.setAttribute('pressed', '');
  await host.updateComplete;
  const after = getComputedStyle(el).backgroundColor;
  host.removeAttribute('pressed');
  return { before, after };
});
check('whole-row press uses a 6% label fill', press.before !== press.after, `${press.before} → ${press.after}`);

/* ------------------------------------------------------------ list section */

const section = await page.evaluate(() => {
  const host = document.querySelector('.phone m-list-section');
  const root = host.shadowRoot;
  const header = getComputedStyle(root.querySelector('.header'));
  const card = getComputedStyle(root.querySelector('.card'));
  return {
    headerSize: header.fontSize,
    headerLeading: header.lineHeight,
    headerWeight: header.fontWeight,
    headerTransform: header.textTransform,
    headerColor: header.color,
    cardRadius: card.borderRadius,
    cardBg: card.backgroundColor,
    marginLeft: getComputedStyle(host).marginLeft,
    marginRight: getComputedStyle(host).marginRight,
  };
});
check('section header is 13/18 semibold uppercase', section.headerSize === '13px' && section.headerLeading === '18px' && section.headerWeight === '600' && section.headerTransform === 'uppercase', JSON.stringify(section));
check('section header uses secondary label', colorEq(section.headerColor, '#6e6e73'), section.headerColor);
check('section card has a 10px radius', section.cardRadius === '10px', section.cardRadius);
check('section card uses grouped surface', section.cardBg === 'rgb(255, 255, 255)', section.cardBg);
check('section is inset 16px from both edges', section.marginLeft === '16px' && section.marginRight === '16px', `${section.marginLeft}/${section.marginRight}`);

/* ---------------------------------------------------------------- input */

await ensureDesktop();
await open('/components/input');
await ensureMobile();
const inputState = await page.evaluate(() => {
  const hosts = [...document.querySelectorAll('.phone m-input')];
  const first = hosts[0];
  const invalid = hosts[1];
  const field = first.shadowRoot.querySelector('.field');
  const hint = invalid.shadowRoot.querySelector('.hint');
  const invalidField = invalid.shadowRoot.querySelector('.field');
  return {
    fieldHeight: field.getBoundingClientRect().height,
    fieldPadding: getComputedStyle(field).paddingLeft,
    labelSize: getComputedStyle(first.shadowRoot.querySelector('.label')).fontSize,
    invalidBorder: getComputedStyle(invalidField).borderTopColor,
    invalidShadow: getComputedStyle(invalidField).boxShadow,
    hintSize: getComputedStyle(hint).fontSize,
    hintLeading: getComputedStyle(hint).lineHeight,
    hintColor: getComputedStyle(hint).color,
    hintRole: hint.getAttribute('role'),
    hintIcon: hint.querySelectorAll('svg').length,
    hintMinHeight: getComputedStyle(hint).minHeight,
    hintPadding: getComputedStyle(hint).paddingLeft,
  };
});
check('inset field is 44px tall', Math.round(inputState.fieldHeight) === 44, `${inputState.fieldHeight}px`);
check('inset field uses 16px padding', inputState.fieldPadding === '16px', inputState.fieldPadding);
check('inset row label is 17px', inputState.labelSize === '17px', inputState.labelSize);
check('invalid field paints a 1px danger line', /255, 59, 48/.test(inputState.invalidShadow) && /1px/.test(inputState.invalidShadow), inputState.invalidShadow);
check('error hint is 13/18 danger', inputState.hintSize === '13px' && inputState.hintLeading === '18px' && colorEq(inputState.hintColor, '#ff3b30'), `${inputState.hintSize}/${inputState.hintLeading}/${inputState.hintColor}`);
check('error hint is announced as an alert with an icon', inputState.hintRole === 'alert' && inputState.hintIcon === 1);
check('hint reserves an 18px line and 16px inset', inputState.hintMinHeight === '18px' && inputState.hintPadding === '16px', `${inputState.hintMinHeight}/${inputState.hintPadding}`);

const sepInset = await page.evaluate(() => {
  const hosts = [...document.querySelectorAll('.phone m-input')];
  return getComputedStyle(hosts[0], '::after').left;
});
check('inset rows draw a 16px-inset separator below the row', sepInset === '16px', sepInset);

const disabled = await page.evaluate(async () => {
  const host = document.querySelector('.phone m-input');
  host.setAttribute('disabled', '');
  await host.updateComplete;
  return getComputedStyle(host).opacity;
});
check('disabled input is 40% opacity', disabled === '0.4', disabled);

/* --------------------------------------------------------------- switch */

await ensureDesktop();
await open('/components/switch');
await ensureMobile();
const sw = await page.evaluate(() => {
  const host = document.querySelector('.phone m-switch');
  const root = host.shadowRoot;
  const control = root.querySelector('.control');
  const track = root.querySelector('.track');
  const knob = root.querySelector('.knob');
  return {
    hitW: control.getBoundingClientRect().width,
    hitH: control.getBoundingClientRect().height,
    trackW: track.getBoundingClientRect().width,
    trackH: track.getBoundingClientRect().height,
    trackBg: getComputedStyle(track).backgroundColor,
    knobW: knob.getBoundingClientRect().width,
    knobR: getComputedStyle(knob).borderRadius,
    role: control.getAttribute('role'),
    checked: control.getAttribute('aria-checked'),
    label: control.getAttribute('aria-label'),
    offBg: getComputedStyle(document.querySelectorAll('.phone m-switch')[1].shadowRoot.querySelector('.track')).backgroundColor,
    disabledOpacity: getComputedStyle(document.querySelectorAll('.phone m-switch')[2]).opacity,
  };
});
check('switch visual track is 51×31', Math.round(sw.trackW) === 51 && Math.round(sw.trackH) === 31, `${sw.trackW}×${sw.trackH}`);
check('switch hit target is 51×44', Math.round(sw.hitW) === 51 && Math.round(sw.hitH) === 44, `${sw.hitW}×${sw.hitH}`);
check('switch is a labelled role=switch', sw.role === 'switch' && sw.checked === 'true' && sw.label === '无线局域网', `${sw.role}/${sw.checked}/${sw.label}`);
check('switch thumb is a 27px circle', Math.round(sw.knobW) === 27 && sw.knobR === '50%', `${sw.knobW}/${sw.knobR}`);
check('checked switch uses system green', colorEq(sw.trackBg, '#34c759'), sw.trackBg);
check('off switch uses the off token', colorEq(sw.offBg, 'rgba(120, 120, 128, 0.16)'), sw.offBg);
check('disabled switch sits at 40%', sw.disabledOpacity === '0.4', sw.disabledOpacity);

const controlBox = await page.locator('.phone m-switch .control').first().boundingBox();
await page.mouse.move(controlBox.x + controlBox.width / 2, controlBox.y + controlBox.height / 2);
await page.mouse.down();
await page.waitForTimeout(160);
const pressedKnob = await page.evaluate(() => getComputedStyle(document.querySelector('.phone m-switch').shadowRoot.querySelector('.knob')).width);
await page.mouse.up();
check('pressed switch stretches the thumb to 29px', Number.parseFloat(pressedKnob) >= 28.5 && Number.parseFloat(pressedKnob) <= 29.5, pressedKnob);

const swToggle = await page.evaluate(async () => {
  const host = document.querySelectorAll('.phone m-switch')[1];
  host.shadowRoot.querySelector('.control').click();
  await new Promise((resolve) => setTimeout(resolve, 320));
  const track = getComputedStyle(host.shadowRoot.querySelector('.track')).backgroundColor;
  const value = document.querySelectorAll('.phone m-list-cell')[1].shadowRoot.querySelector('.value').textContent.trim();
  return { track, value };
});
check('tapping a switch turns it on and updates its row', colorEq(swToggle.track, '#34c759') && swToggle.value === '开启', `${swToggle.track} / ${swToggle.value}`);

await page.locator('[data-testid="preview-theme-dark"]').click();
await page.waitForTimeout(420);
const darkSwitch = await page.evaluate(() => {
  const hosts = [...document.querySelectorAll('.phone m-switch')];
  const host = hosts.find((node) => node.shadowRoot.querySelector('.control').getAttribute('aria-checked') === 'true') ?? hosts[0];
  return {
    on: getComputedStyle(host.shadowRoot.querySelector('.track')).backgroundColor,
    knob: getComputedStyle(host.shadowRoot.querySelector('.knob')).backgroundColor,
  };
});
check('dark switch uses #30D158', colorEq(darkSwitch.on, '#30d158'), darkSwitch.on);
await phoneShot('mobile-switch-dark');
await page.locator('[data-testid="preview-theme-light"]').click();
await page.waitForTimeout(320);
await phoneShot('mobile-switch-light');

/* ------------------------------------------------------------ segmented */

await ensureDesktop();
await open('/components/segmented');
await ensureMobile();
const seg = await page.evaluate(async () => {
  const host = document.querySelector('.phone m-segmented');
  const root = host.shadowRoot;
  const buttons = [...root.querySelectorAll('button')];
  const thumb = root.querySelector('.thumb');
  const style = getComputedStyle(buttons[0]);
  host.options = [
    { value: 'a', label: 'One' },
    { value: 'b', label: 'Two' },
    { value: 'c', label: 'Three' },
    { value: 'd', label: 'Four' },
    { value: 'e', label: 'Five' },
    { value: 'f', label: 'Six' },
  ];
  await host.updateComplete;
  const capped = host.shadowRoot.querySelectorAll('button').length;
  host.options = host.options.slice(0, 3);
  await host.updateComplete;
  return {
    count: buttons.length,
    widths: buttons.map((el) => Math.round(el.getBoundingClientRect().width)),
    size: style.fontSize,
    leading: style.lineHeight,
    weight: style.fontWeight,
    thumbBg: getComputedStyle(thumb).backgroundColor,
    thumbShadow: getComputedStyle(thumb).boxShadow,
    duration: getComputedStyle(thumb).transitionDuration,
    capped,
  };
});
check('segmented control shows three equal options', seg.count === 3 && Math.max(...seg.widths) - Math.min(...seg.widths) <= 1, JSON.stringify(seg.widths));
check('segmented labels are 13/18 Medium', seg.size === '13px' && seg.leading === '18px' && seg.weight === '500', `${seg.size}/${seg.leading}/${seg.weight}`);
check('segmented thumb is white with a faint shadow', colorEq(seg.thumbBg, '#ffffff') && seg.thumbShadow !== 'none', `${seg.thumbBg} / ${seg.thumbShadow}`);
check('segmented thumb animates for 200ms', seg.duration === '0.2s', seg.duration);
check('segmented caps the option list at five', seg.capped === 5, String(seg.capped));

/* ---------------------------------------------------------------- tab bar */

await ensureDesktop();
await open('/components/tab-bar');
await ensureMobile();
const tabbar = await page.evaluate(() => {
  const host = document.querySelector('.phone m-tab-bar');
  const root = host.shadowRoot;
  const bar = root.querySelector('.bar');
  const item = root.querySelector('.item');
  const icon = root.querySelector('svg');
  const label = item.lastElementChild;
  const labelStyle = getComputedStyle(label);
  return {
    height: bar.getBoundingClientRect().height,
    icon: icon.getBoundingClientRect().width,
    labelSize: labelStyle.fontSize,
    labelLeading: labelStyle.lineHeight,
    labelWeight: labelStyle.fontWeight,
    labelColor: getComputedStyle(item).color,
    selectedColor: getComputedStyle(root.querySelector('.item[aria-selected="true"]')).color,
    items: root.querySelectorAll('.item').length,
    paddingBottom: getComputedStyle(bar).paddingBottom,
  };
});
check('tab bar is 49px plus the safe area', Math.round(tabbar.height) === 49 && tabbar.paddingBottom === '0px', `${tabbar.height}px / ${tabbar.paddingBottom}`);
check('tab icons are 25px', Math.round(tabbar.icon) === 25, `${tabbar.icon}px`);
check('tab labels are 11/13 Medium', tabbar.labelSize === '11px' && tabbar.labelLeading === '13px' && tabbar.labelWeight === '500', `${tabbar.labelSize}/${tabbar.labelLeading}/${tabbar.labelWeight}`);
check('unselected tabs use secondary label', colorEq(tabbar.labelColor, '#6e6e73'), tabbar.labelColor);
check('selected tab uses the accent', colorEq(tabbar.selectedColor, '#0071e3'), tabbar.selectedColor);
check('tab bar renders four items', tabbar.items === 4, String(tabbar.items));
await phoneShot('mobile-tab-bar');

/* ----------------------------------------------------------------- sheet */

await ensureDesktop();
await open('/components/sheet');
await ensureMobile();
await page.locator('[data-testid="sheet-trigger"]').click();
await page.waitForTimeout(560);
const sheet = await page.evaluate(() => {
  const host = document.querySelector('.phone m-sheet');
  const root = host.shadowRoot;
  const panel = root.querySelector('.panel');
  const grabber = root.querySelector('.grabber');
  const title = root.querySelector('.title');
  return {
    detent: host.getAttribute('detent'),
    height: panel.getBoundingClientRect().height,
    radius: getComputedStyle(panel).borderTopLeftRadius,
    grabberW: grabber.getBoundingClientRect().width,
    grabberH: grabber.getBoundingClientRect().height,
    grabberColor: getComputedStyle(grabber).backgroundColor,
    titleSize: getComputedStyle(title).fontSize,
    titleWeight: getComputedStyle(title).fontWeight,
    scrim: getComputedStyle(root.querySelector('.scrim')).backgroundColor,
    scrimBox: root.querySelector('.scrim').getBoundingClientRect().toJSON(),
    focus: root.activeElement?.className,
  };
});
check('sheet defaults to the medium detent', sheet.detent === 'medium');
check('medium sheet fills 50% of the phone', Math.abs(sheet.height - 421) <= 3, `${sheet.height}px`);
check('sheet has a 12px top radius', sheet.radius === '12px', sheet.radius);
check('sheet grabber is 36×5 #C7C7CC', Math.round(sheet.grabberW) === 36 && Math.round(sheet.grabberH) === 5 && colorEq(sheet.grabberColor, '#c7c7cc'), `${sheet.grabberW}×${sheet.grabberH} ${sheet.grabberColor}`);
check('sheet title is 17/22 semibold', sheet.titleSize === '17px' && sheet.titleWeight === '600', `${sheet.titleSize}/${sheet.titleWeight}`);
check('sheet scrim is 40% black and covers the phone', colorEq(sheet.scrim, 'rgba(0, 0, 0, 0.4)') && sheet.scrimBox.width >= 388 && sheet.scrimBox.height >= 842, `${sheet.scrim} ${sheet.scrimBox.width}×${sheet.scrimBox.height}`);
check('opening the sheet moves focus to Close', sheet.focus === 'close', sheet.focus);
await phoneShot('mobile-sheet');

const large = await page.evaluate(async () => {
  const host = document.querySelector('.phone m-sheet');
  host.detent = 'large';
  await host.updateComplete;
  await new Promise((resolve) => setTimeout(resolve, 320));
  return host.shadowRoot.querySelector('.panel').getBoundingClientRect().height;
});
check('large sheet fills 86% of the phone', Math.abs(large - 724) <= 3, `${large}px`);
await phoneShot('mobile-sheet-large');

const grab = await page.locator('m-sheet .grabber-area').boundingBox();
await page.mouse.move(grab.x + grab.width / 2, grab.y + 6);
await page.mouse.down();
await page.mouse.move(grab.x + grab.width / 2, grab.y + 280, { steps: 14 });
await page.mouse.up();
await page.waitForTimeout(520);
check('dragging the sheet down dismisses it', (await page.locator('.phone m-sheet').getAttribute('open')) === null);
await page.locator('[data-testid="sheet-trigger"]').click();
await page.waitForTimeout(480);
await page.keyboard.press('Escape');
await page.waitForTimeout(420);
check('Escape closes the sheet', (await page.locator('.phone m-sheet').getAttribute('open')) === null);
const mobileSource = await (await import('node:fs/promises')).readFile(resolve(PROJECT_ROOT, 'packages/mobile/dist/index.js'), 'utf8');
check('mobile build includes reduced-transparency fallbacks', mobileSource.includes('prefers-reduced-transparency'));
check('mobile build includes reduced-motion fallbacks', mobileSource.includes('prefers-reduced-motion'));

/* ------------------------------------------------------------ action sheet */

await ensureDesktop();
await open('/components/action-sheet');
await ensureMobile();
await page.locator('[data-testid="action-sheet-trigger"]').click();
await page.waitForTimeout(520);
const actionSheet = await page.evaluate(() => {
  const host = document.querySelector('.phone m-action-sheet');
  const root = host.shadowRoot;
  const items = [...root.querySelectorAll('.item')];
  const cancel = root.querySelector('.cancel');
  const card = root.querySelector('.card');
  const itemStyle = getComputedStyle(items[1]);
  const cancelBox = cancel.getBoundingClientRect();
  const cardBox = card.getBoundingClientRect();
  return {
    count: items.length,
    first: items[0].textContent.trim(),
    firstDanger: items[0].classList.contains('danger'),
    firstColor: getComputedStyle(items[0]).color,
    radius: getComputedStyle(card).borderRadius,
    itemHeight: itemStyle.minHeight,
    cancelGap: Math.round(cancelBox.top - cardBox.bottom),
    cancelHeight: Math.round(cancelBox.height),
    titleSize: getComputedStyle(root.querySelector('.title')).fontSize,
    focus: root.activeElement?.className,
    scrim: getComputedStyle(root.querySelector('.scrim')).backgroundColor,
  };
});
check('action sheet lists four actions', actionSheet.count === 4, String(actionSheet.count));
check('destructive action sorts first and uses system red', actionSheet.firstDanger && actionSheet.first === '删除项目' && colorEq(actionSheet.firstColor, '#ff3b30'), `${actionSheet.first}/${actionSheet.firstColor}`);
check('action sheet card has a 14px radius', actionSheet.radius === '14px', actionSheet.radius);
check('action rows are 57px tall', actionSheet.itemHeight === '57px', actionSheet.itemHeight);
check('cancel is a separate 8px-gapped 57px button', Math.abs(actionSheet.cancelGap - 8) <= 1 && actionSheet.cancelHeight === 57, `${actionSheet.cancelGap}/${actionSheet.cancelHeight}`);
check('action sheet header is 13px', actionSheet.titleSize === '13px', actionSheet.titleSize);
check('action sheet focus starts on Cancel', actionSheet.focus === 'cancel', actionSheet.focus);
check('action sheet scrim is 40% black', colorEq(actionSheet.scrim, 'rgba(0, 0, 0, 0.4)'), actionSheet.scrim);
await phoneShot('mobile-action-sheet');

const cappedActions = await page.evaluate(async () => {
  const host = document.querySelector('.phone m-action-sheet');
  host.items = Array.from({ length: 8 }, (_, index) => ({ id: `a${index}`, label: `Action ${index}` }));
  await host.updateComplete;
  return host.shadowRoot.querySelectorAll('.item').length;
});
check('action sheet caps at six actions', cappedActions === 6, String(cappedActions));
await page.keyboard.press('Escape');
await page.waitForTimeout(360);
check('Escape dismisses the action sheet', (await page.locator('.phone m-action-sheet').getAttribute('open')) === null);

/* ------------------------------------------------------------- date picker */

await ensureDesktop();
await open('/components/date-picker');
await ensureMobile();
const row = await page.evaluate(() => {
  const host = document.querySelector('.phone m-date-picker');
  const root = host.shadowRoot;
  const row = root.querySelector('.row');
  return {
    height: row.getBoundingClientRect().height,
    label: getComputedStyle(root.querySelector('.label')).fontSize,
    value: getComputedStyle(root.querySelector('.value')).fontSize,
    sep: getComputedStyle(row, '::after').left,
  };
});
check('date row is 44px tall', Math.round(row.height) === 44, `${row.height}px`);
check('date row labels are 17px', row.label === '17px' && row.value === '17px', `${row.label}/${row.value}`);
check('date row separator is inset 16px', row.sep === '16px', row.sep);
await page.locator('.phone m-date-picker .row').click();
await page.waitForTimeout(460);
const picker = await page.evaluate(() => {
  const host = document.querySelector('.phone m-date-picker');
  const root = host.shadowRoot;
  const panel = root.querySelector('.panel');
  const days = root.querySelectorAll('.day');
  const selected = root.querySelector('.day[aria-selected="true"]');
  return {
    panelHeight: panel.getBoundingClientRect().height,
    radius: getComputedStyle(panel).borderTopLeftRadius,
    grabberW: root.querySelector('.grabber').getBoundingClientRect().width,
    grabberH: root.querySelector('.grabber').getBoundingClientRect().height,
    titleSize: getComputedStyle(root.querySelector('.title')).fontSize,
    titleWeight: getComputedStyle(root.querySelector('.title')).fontWeight,
    weekdays: getComputedStyle(root.querySelector('.weekdays span')).fontSize,
    days: days.length,
    dayW: days[0].getBoundingClientRect().width,
    dayH: days[0].getBoundingClientRect().height,
    selectedBg: getComputedStyle(selected).backgroundColor,
    focus: root.activeElement?.className,
  };
});
check('date picker opens a bottom panel', picker.panelHeight > 300, `${picker.panelHeight}px`);
check('date panel has a 12px radius and 36×5 grabber', picker.radius === '12px' && Math.round(picker.grabberW) === 36 && Math.round(picker.grabberH) === 5, `${picker.radius} ${picker.grabberW}×${picker.grabberH}`);
check('date panel title is 17/22 semibold', picker.titleSize === '17px' && picker.titleWeight === '600', `${picker.titleSize}/${picker.titleWeight}`);
check('weekday labels are 13px', picker.weekdays === '13px', picker.weekdays);
check('calendar renders six weeks of 44px days', picker.days === 42 && Math.round(picker.dayW) === 44 && Math.round(picker.dayH) === 44, `${picker.days} × ${picker.dayW}×${picker.dayH}`);
check('selected day uses an accent pill', colorEq(picker.selectedBg, '#0071e3'), picker.selectedBg);
check('date panel focuses its close button', picker.focus === 'close', picker.focus);
await phoneShot('mobile-date-picker');
await page.keyboard.press('Escape');
await page.waitForTimeout(360);
check('Escape dismisses the date panel', (await page.locator('.phone m-date-picker').getAttribute('open')) === null);

/* ----------------------------------------------------------------- alert */

await ensureDesktop();
await open('/components/alert');
await ensureMobile();
await page.locator('[data-testid="alert-trigger"]').click();
await page.waitForTimeout(480);
const alert = await page.evaluate(() => {
  const host = document.querySelector('.phone m-alert');
  const root = host.shadowRoot;
  const panel = root.querySelector('.panel');
  const actions = [...root.querySelectorAll('.action')];
  return {
    width: panel.getBoundingClientRect().width,
    radius: getComputedStyle(panel).borderTopLeftRadius,
    titleSize: getComputedStyle(root.querySelector('.title')).fontSize,
    titleWeight: getComputedStyle(root.querySelector('.title')).fontWeight,
    messageSize: getComputedStyle(root.querySelector('.message')).fontSize,
    actionHeight: actions[0].getBoundingClientRect().height,
    divider: getComputedStyle(root.querySelector('.actions')).borderTopWidth,
    dangerColor: getComputedStyle(root.querySelector('.action.danger')).color,
    focus: root.activeElement?.className,
  };
});
check('alert panel is 270px wide', Math.round(alert.width) === 270, `${alert.width}px`);
check('alert panel has a 14px radius', alert.radius === '14px', alert.radius);
check('alert title is 17/22 semibold', alert.titleSize === '17px' && alert.titleWeight === '600', `${alert.titleSize}/${alert.titleWeight}`);
check('alert message is 13px', alert.messageSize === '13px', alert.messageSize);
check('alert buttons are 44px tall behind hairlines', Math.round(alert.actionHeight) === 44 && alert.divider === '1px', `${alert.actionHeight}/${alert.divider}`);
check('alert destructive action uses system red', colorEq(alert.dangerColor, '#ff3b30'), alert.dangerColor);
await phoneShot('mobile-alert');
await page.locator('.phone m-alert .action').first().click();
await page.waitForTimeout(360);
check('alert dismisses from its cancel action', (await page.locator('.phone m-alert').getAttribute('open')) === null);

/* ----------------------------------------------------------------- toast */

await ensureDesktop();
await open('/components/toast');
await ensureMobile();
await page.locator('.phone m-button').first().click();
await page.waitForTimeout(320);
const toast = await page.evaluate(() => {
  const host = document.querySelector('.phone m-toast-stack');
  const root = host.shadowRoot;
  const node = root.querySelector('.toast');
  const style = getComputedStyle(node);
  const box = node.getBoundingClientRect();
  const phone = document.querySelector('.phone').getBoundingClientRect();
  return {
    count: root.querySelectorAll('.toast').length,
    size: style.fontSize,
    leading: style.lineHeight,
    radius: style.borderRadius,
    bg: style.backgroundColor,
    top: box.top - phone.top,
  };
});
check('toast appears at the top by default', toast.count === 1 && toast.top >= 48 && toast.top <= 96, `${toast.count} @ ${toast.top}px`);
check('toast text is 13/18', toast.size === '13px' && toast.leading === '18px', `${toast.size}/${toast.leading}`);
check('toast has a 12px radius and dark blur fill', toast.radius === '12px' && /0\.82/.test(toast.bg), `${toast.radius}/${toast.bg}`);
const toastCap = await page.evaluate(async () => {
  const host = document.querySelector('.phone m-toast-stack');
  for (let index = 0; index < 4; index += 1) host.push(`Toast ${index}`);
  await host.updateComplete;
  return host.shadowRoot.querySelectorAll('.toast').length;
});
check('toast stack caps at three', toastCap === 3, String(toastCap));
const toastBottom = await page.evaluate(async () => {
  const host = document.querySelector('.phone m-toast-stack');
  host.setAttribute('placement', 'bottom');
  await new Promise((resolve) => setTimeout(resolve, 260));
  const phone = document.querySelector('.phone').getBoundingClientRect();
  const box = host.shadowRoot.querySelector('.toast').getBoundingClientRect();
  return { gap: Math.round(phone.bottom - box.bottom), left: Math.round(box.left - phone.left), right: Math.round(box.right - phone.left) };
});
check('bottom toast respects the safe area', toastBottom.gap >= 14 && toastBottom.gap <= 40, `${toastBottom.gap}px`);
check('toast never overflows the phone width', toastBottom.left > 0 && toastBottom.right < 390, `${toastBottom.left}–${toastBottom.right}`);

/* ---------------------------------------------------------------- touch */

const touchContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
await touchContext.addInitScript(() => localStorage.clear());
const touch = await touchContext.newPage();
const touchErrors = [];
attachErrors(touch, touchErrors);
await touch.goto(`${url}#/components/input`, { waitUntil: 'networkidle' });
await touch.waitForSelector('[data-testid="preview-stage"]');
await touch.waitForTimeout(420);
if (await touch.locator('[data-testid="preview-mobile"]').count() === 0) {
  await touch.locator('[data-testid="preview-mobile-toggle"]').click();
  await touch.waitForTimeout(500);
}
await touch.waitForSelector('.phone');
await touch.locator('.phone m-input input').first().tap();
await touch.waitForTimeout(320);
const touchFocus = await touch.evaluate(() => {
  const field = document.querySelector('.phone m-input').shadowRoot.querySelector('.field');
  const style = getComputedStyle(field);
  return { shadow: style.boxShadow, outline: style.outlineWidth, focusVisible: document.activeElement?.matches?.(':focus-visible') };
});
check('touch focus adds no desktop ring', touchFocus.shadow === 'none' && (touchFocus.outline === '0px' || touchFocus.focusVisible === false), JSON.stringify(touchFocus));
const touchOverflow = await touch.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('mobile docs viewport has no horizontal overflow', touchOverflow <= 1, `${touchOverflow}px`);
await touchContext.close();

/* --------------------------------------------------------------- desktop */

await ensureDesktop();
await open('/components/table', '[data-testid="table-demo"]');
const table = page.locator('[data-testid="table-demo"]');
const tableStyle = await table.evaluate((host) => {
  const root = host.shadowRoot;
  const th = getComputedStyle(root.querySelector('thead th'));
  const td = getComputedStyle(root.querySelector('tbody td'));
  const row = root.querySelector('tbody tr');
  return {
    headerSize: th.fontSize,
    headerTransform: th.textTransform,
    headerColor: th.color,
    headerDivider: getComputedStyle(root.querySelector('thead tr')).borderBottomColor,
    rowHeight: row.getBoundingClientRect().height,
    divider: td.borderBottomColor,
    dividerWidth: td.borderBottomWidth,
    label: td.color,
  };
});
check('desktop table header is 11px uppercase', tableStyle.headerSize === '11px' && tableStyle.headerTransform === 'uppercase', `${tableStyle.headerSize}/${tableStyle.headerTransform}`);
check('desktop table header uses secondary label', colorEq(tableStyle.headerColor, '#6e6e73'), tableStyle.headerColor);
check('desktop table rows are 44px', Math.round(tableStyle.rowHeight) === 44, `${tableStyle.rowHeight}px`);
check('desktop table separators use the HIG token', colorEq(tableStyle.divider, 'rgba(60, 60, 67, 0.29)') && tableStyle.dividerWidth === '1px', `${tableStyle.divider}/${tableStyle.dividerWidth}`);
check('desktop table text uses the label token', colorEq(tableStyle.label, 'rgba(0, 0, 0, 0.9)'), tableStyle.label);

const hoverRow = table.locator('tbody tr').nth(3);
const hoverCell = hoverRow.locator('td').nth(1);
await page.mouse.move(6, 6);
await page.waitForTimeout(160);
const hoverBefore = await hoverCell.evaluate((el) => getComputedStyle(el).backgroundColor);
await hoverRow.hover();
await page.waitForTimeout(260);
const hoverAfter = await hoverCell.evaluate((el) => getComputedStyle(el).backgroundColor);
check('desktop table row hover uses the fill-4 token', hoverBefore !== hoverAfter && colorEq(hoverAfter, colors.light.fill4), `${hoverBefore} → ${hoverAfter}`);

await table.locator('tbody tr').first().focus();
await page.keyboard.press('ArrowDown');
await page.waitForTimeout(220);
const rowFocus = await page.evaluate(() => {
  const host = document.querySelector('[data-testid="table-demo"]');
  const row = host.shadowRoot.activeElement;
  const style = row ? getComputedStyle(row) : null;
  return row ? { tag: row.tagName, outline: style.outlineWidth, shadow: style.boxShadow } : null;
});
check('desktop row focus uses 2px + 4px ring', rowFocus?.outline === '2px' && /4px/.test(rowFocus?.shadow ?? ''), JSON.stringify(rowFocus));
await page.locator('[data-testid="preview-stage"]').screenshot({ path: resolve(SHOT_DIR, 'desktop-table-light.png') });

await open('/components/button', '[data-testid="component-page"]');
const desktopButton = await page.locator('[data-testid="preview-stage"] d-button button').first().evaluate((el) => {
  const style = getComputedStyle(el);
  return { height: el.getBoundingClientRect().height, size: style.fontSize };
});
check('desktop controls stay 28–32px', desktopButton.height >= 28 && desktopButton.height <= 32, `${desktopButton.height}px`);
await page.locator('[data-testid="preview-theme-dark"]').click();
await page.waitForTimeout(420);
const darkPrimary = await page.locator('[data-testid="preview-stage"] d-button button').first().evaluate((el) => getComputedStyle(el).color);
check('dark primary button text is black', colorEq(darkPrimary, '#000000'), darkPrimary);
await page.locator('[data-testid="preview-theme-light"]').click();
await page.waitForTimeout(300);

/* --------------------------------------------------------------- docs i18n */

await open('/scenes/forms');
await page.locator('[data-testid="locale-toggle"]').click();
await page.waitForTimeout(460);
const enForms = await page.evaluate(() => {
  const nav = document.querySelector('.phone m-nav-bar');
  return { title: nav.shadowRoot.querySelector('h1')?.textContent?.trim(), date: document.querySelector('.phone m-date-picker .value')?.textContent?.trim() };
});
check('scene copy switches to English independently', enForms.title === 'New event', enForms.title);
await page.locator('[data-testid="locale-toggle"]').click();
await page.waitForTimeout(400);
check('scene copy returns to Chinese', (await page.evaluate(() => document.querySelector('.phone m-nav-bar').shadowRoot.querySelector('h1').textContent.trim())) === '新建活动');

/* ------------------------------------------------------------- docs home */

await page.goto(`${url}#/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);
const home = await page.evaluate(() => {
  const body = getComputedStyle(document.body);
  const phone = document.querySelector('.phone');
  return {
    bg: body.backgroundColor,
    hasHero: Boolean(document.querySelector('[data-testid="home-hero"]')),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    title: document.querySelector('.hero h1, .home-hero h1, h1')?.textContent?.trim() ?? '',
  };
});
check('docs home renders the v5 hero', home.hasHero && home.title.length > 0, home.title.slice(0, 40));
check('docs home has no horizontal overflow', home.overflow <= 1, `${home.overflow}px`);
await page.screenshot({ path: resolve(SHOT_DIR, 'docs-home-light.png') });
await page.locator('[data-testid="theme-toggle"]').click();
await page.waitForTimeout(520);
const darkHome = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
check('docs dark theme uses a black shell', darkHome === 'rgb(0, 0, 0)', darkHome);
await page.screenshot({ path: resolve(SHOT_DIR, 'docs-home-dark.png') });
await page.locator('[data-testid="theme-toggle"]').click();
await page.waitForTimeout(360);

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${url}#/scenes/forms`, { waitUntil: 'networkidle' });
await page.waitForTimeout(620);
const narrow = await page.evaluate(() => ({
  overflow: document.documentElement.scrollWidth - window.innerWidth,
  phoneWidth: document.querySelector('.phone')?.getBoundingClientRect().width ?? 0,
  topnav: document.querySelector('.topnav')?.getBoundingClientRect().height ?? 0,
}));
check('390px docs layout has no horizontal overflow', narrow.overflow <= 1, `${narrow.overflow}px`);
check('390px docs scales the phone preview to 330px', Math.round(narrow.phoneWidth) === 330, `${narrow.phoneWidth}px`);
check('390px docs keeps the 52px top nav', narrow.topnav === 52, `${narrow.topnav}px`);
await page.screenshot({ path: resolve(SHOT_DIR, 'docs-mobile-390.png') });
await page.setViewportSize({ width: 1440, height: 1040 });
await page.waitForTimeout(360);

/* -------------------------------------------------------------- screenshots */

const expectedShots = [
  'mobile-form-light.png',
  'mobile-form-dark.png',
  'mobile-settings.png',
  'mobile-list.png',
  'mobile-sheet.png',
  'mobile-action-sheet.png',
  'mobile-date-picker.png',
  'mobile-switch-light.png',
  'mobile-switch-dark.png',
  'mobile-tab-bar.png',
  'mobile-alert.png',
  'mobile-input-focus.png',
  'desktop-table-light.png',
  'docs-home-light.png',
  'docs-home-dark.png',
  'docs-mobile-390.png',
];
for (const name of expectedShots) {
  const info = await stat(resolve(SHOT_DIR, name)).catch(() => null);
  check(`screenshot ${name}`, Boolean(info && info.size > 4000), info ? `${info.size} bytes` : 'missing');
}

/* ---------------------------------------------------------------- video */

const videoStart = Date.now();
const videoContext = await browser.newContext({
  viewport: { width: 900, height: 940 },
  recordVideo: { dir: VIDEO_DIR, size: { width: 900, height: 940 } },
});
await videoContext.addInitScript(() => localStorage.clear());
const tour = await videoContext.newPage();
const tourErrors = [];
attachErrors(tour, tourErrors);
await tour.goto(`${url}#/scenes/forms`, { waitUntil: 'networkidle' });
await tour.waitForTimeout(900);
await tour.evaluate(() => {
  const phone = document.querySelector('.phone');
  window.scrollTo(0, phone.getBoundingClientRect().top + window.scrollY - 24);
});
await tour.waitForTimeout(700);
const scroller = tour.locator('.phone .m-scroll');
await scroller.evaluate((el) => el.scrollTo({ top: 200, behavior: 'smooth' }));
await tour.waitForTimeout(1500);
await scroller.evaluate((el) => el.scrollTo({ top: 0, behavior: 'smooth' }));
await tour.waitForTimeout(900);
await tour.locator('.phone m-input input').first().click();
await tour.waitForTimeout(1300);
await tour.locator('.phone m-switch').first().click();
await tour.waitForTimeout(1200);
await tour.goto(`${url}#/components/sheet`, { waitUntil: 'networkidle' });
await tour.waitForTimeout(800);
const mtoggle = tour.locator('[data-testid="preview-mobile-toggle"]');
if ((await mtoggle.count()) && !(await mtoggle.isDisabled())) {
  await mtoggle.click();
  await tour.waitForTimeout(500);
}
await tour.evaluate(() => {
  const phone = document.querySelector('.phone');
  window.scrollTo(0, phone.getBoundingClientRect().top + window.scrollY - 20);
});
await tour.waitForTimeout(300);
await tour.locator('[data-testid="sheet-trigger"]').click();
await tour.waitForTimeout(1100);
const tourGrab = await tour.locator('m-sheet .grabber-area').boundingBox();
await tour.mouse.move(tourGrab.x + tourGrab.width / 2, tourGrab.y + 8);
await tour.mouse.down();
await tour.mouse.move(tourGrab.x + tourGrab.width / 2, tourGrab.y + 260, { steps: 16 });
await tour.mouse.up();
await tour.waitForTimeout(1100);
const tourVideo = tour.video();
await videoContext.close();
const videoElapsed = Date.now() - videoStart;
const videoPath = await tourVideo.path();
const videoInfo = await stat(videoPath);
check('lives in the 12–15s window', videoElapsed >= 11800 && videoElapsed <= 15400, `${(videoElapsed / 1000).toFixed(1)}s`);
check('mobile operation video recorded', videoInfo.size > 120000, `${videoPath} · ${videoInfo.size} bytes`);
check('mobile video flow has no console errors', tourErrors.length === 0, tourErrors.slice(0, 3).join(' | '));

/* ----------------------------------------------------------------- done */

check('no console errors in desktop flows', consoleErrors.length === 0, consoleErrors.slice(0, 4).join(' | '));
check('touch flow has no console errors', touchErrors.length === 0, touchErrors.slice(0, 4).join(' | '));

await context.close();
await browser.close();
server.close();

const passed = results.filter((result) => result.ok).length;
console.log(`\n${passed}/${results.length} checks passed`);
if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exitCode = 1;
}
