import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startDocsServer } from './serve-docs.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const PROJECT_ROOT = resolve(HERE, '..');
const SHOT_DIR = resolve(PROJECT_ROOT, 'docs-screenshots', 'v5.1');
const PLAYWRIGHT_MODULE =
  process.env.PLAYWRIGHT_MODULE ?? '/usr/local/node/lib/node_modules/playwright/index.mjs';
const CHROMIUM_PATH = process.env.CHROMIUM_PATH ?? '/usr/bin/chromium';

const OLD_COLORS = [
  [0, 113, 227],
  [10, 132, 255],
  [52, 199, 89],
  [242, 242, 247],
  [110, 110, 115],
  [134, 134, 139],
  [28, 28, 30],
  [44, 44, 46],
  [245, 245, 247],
];

const results = [];
let failures = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failures += 1;
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
};

function parseRgb(value) {
  const match = String(value).match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  if (parts.length < 3) return null;
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
}

function lum([r, g, b]) {
  const f = (v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function ratio(a, b) {
  const l1 = lum(a);
  const l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function over(fg, bg) {
  const a = fg[3];
  return [
    fg[0] * a + bg[0] * (1 - a),
    fg[1] * a + bg[1] * (1 - a),
    fg[2] * a + bg[2] * (1 - a),
    1,
  ];
}

async function ready(page) {
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(350);
}

async function goto(page, base, route) {
  await page.goto(`${base}#${route}`, { waitUntil: 'networkidle' });
  await ready(page);
}

async function setDocsTheme(context, theme) {
  await context.addInitScript((value) => {
    try {
      localStorage.setItem('acme-theme', value);
      localStorage.setItem('acme-locale', 'zh');
    } catch {
      /* ignore */
    }
  }, theme);
}

async function capture(page, path, opts = {}) {
  await mkdir(resolve(path, '..'), { recursive: true });
  await page.screenshot({ path, ...opts });
  console.log(`SHOT ${path}`);
}

async function auditPage(page, label) {
  const data = await page.evaluate((oldColors) => {
    const parse = (value) => {
      const match = String(value).match(/rgba?\(([^)]+)\)/);
      if (!match) return null;
      const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
      if (parts.length < 3) return null;
      return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
    };
    const luminance = ([r, g, b]) => {
      const f = (v) => {
        const x = v / 255;
        return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const contrast = (a, b) => {
      const l1 = luminance(a);
      const l2 = luminance(b);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const over = (fg, bg) => [
      fg[0] * fg[3] + bg[0] * (1 - fg[3]),
      fg[1] * fg[3] + bg[1] * (1 - fg[3]),
      fg[2] * fg[3] + bg[2] * (1 - fg[3]),
      1,
    ];

    const root = document.documentElement;
    const theme = root.dataset.theme || 'light';
    const vars = {
      primary: getComputedStyle(root).getPropertyValue('--ui-color-primary').trim(),
      chart1: getComputedStyle(root).getPropertyValue('--ui-color-chart-1').trim(),
      gradient: getComputedStyle(root).getPropertyValue('--ui-color-gradient-brand').trim(),
      bg: getComputedStyle(root).getPropertyValue('--ui-color-bg').trim(),
    };

    const oldHits = [];
    const seen = new Set();
    for (const el of document.querySelectorAll('body *')) {
      const style = getComputedStyle(el);
      const paint = [style.color, style.backgroundColor, style.borderTopColor, style.backgroundImage].join(' ');
      for (const rgb of parseAll(paint)) {
        if (oldColors.some((c) => Math.abs(c[0] - rgb[0]) <= 2 && Math.abs(c[1] - rgb[1]) <= 2 && Math.abs(c[2] - rgb[2]) <= 2)) {
          const key = `${el.tagName}.${el.className}|${rgb.join(',')}`;
          if (!seen.has(key)) {
            seen.add(key);
            oldHits.push({ selector: String(el.className || el.tagName).slice(0, 70), rgb });
          }
        }
      }
      if (oldHits.length > 40) break;
    }

    function parseAll(text) {
      return [...String(text).matchAll(/rgba?\([^)]+\)/g)].map((hit) => parse(hit[0])).filter(Boolean);
    }

    const backgroundFor = (el) => {
      const layers = [];
      let node = el;
      let gradient = false;
      while (node && node !== document.documentElement) {
        const style = getComputedStyle(node);
        if (style.backgroundImage && style.backgroundImage !== 'none') gradient = true;
        const bg = parse(style.backgroundColor);
        if (bg && bg[3] > 0) layers.push(bg);
        if (bg && bg[3] >= 0.95) break;
        node = node.parentElement;
      }
      const base = parse(getComputedStyle(document.body).backgroundColor) ?? (theme === 'dark' ? [10, 10, 18, 1] : [255, 255, 255, 1]);
      let solid = [base[0], base[1], base[2], 1];
      for (let i = layers.length - 1; i >= 0; i -= 1) {
        const layer = layers[i];
        solid = [
          layer[0] * layer[3] + solid[0] * (1 - layer[3]),
          layer[1] * layer[3] + solid[1] * (1 - layer[3]),
          layer[2] * layer[3] + solid[2] * (1 - layer[3]),
          1,
        ];
      }
      return { color: solid, gradient };
    };

    const violations = [];
    let checked = 0;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = walker.nextNode())) {
      const text = textNode.textContent?.trim();
      if (!text || text.length < 2) continue;
      const el = textNode.parentElement;
      if (!el) continue;
      if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) continue;
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) < 0.1) continue;
      if (style.webkitBackgroundClip === 'text' || style.backgroundClip === 'text') continue;
      const fg = parse(style.color);
      if (!fg || fg[3] < 0.1) continue;
      const { color: bg, gradient } = backgroundFor(el);
      if (gradient) continue;
      const solidFg = over(fg, bg);
      const value = contrast(solidFg, bg);
      checked += 1;
      const size = Number.parseFloat(style.fontSize);
      const weight = Number.parseInt(style.fontWeight, 10) || 400;
      const large = size >= 24 || (size >= 18.66 && weight >= 700);
      const need = large ? 3 : 4.5;
      if (value + 0.02 < need) {
        violations.push({
          text: text.slice(0, 46),
          ratio: Number(value.toFixed(2)),
          need,
          fg: style.color,
          bg: `rgb(${bg.slice(0, 3).map((n) => Math.round(n)).join(', ')})`,
          size,
          cls: String(el.className || el.tagName).slice(0, 50),
        });
      }
      if (violations.length >= 25) break;
    }

    return { theme, vars, oldHits, checked, violations };
  }, OLD_COLORS);

  check(`${label}: no legacy Apple colors`, data.oldHits.length === 0, JSON.stringify(data.oldHits.slice(0, 6)));
  check(
    `${label}: text contrast >= 4.5:1`,
    data.violations.length === 0,
    `${data.violations.length} violation(s) / ${data.checked} text nodes; ${JSON.stringify(data.violations.slice(0, 6))}`,
  );
  console.log(`TOKENS ${label} [${data.theme}]`, JSON.stringify(data.vars));
  return data;
}

async function main() {
  await mkdir(SHOT_DIR, { recursive: true });
  const { chromium } = await import(PLAYWRIGHT_MODULE);
  const { server, url } = await startDocsServer({ port: 4191 });
  const browser = await chromium.launch({ executablePath: CHROMIUM_PATH, headless: true });

  try {
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        deviceScaleFactor: 1,
        locale: 'zh-CN',
      });
      await setDocsTheme(context, theme);
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));

      await goto(page, url, '/');
      await capture(page, resolve(SHOT_DIR, `01-home-${theme}.png`), { fullPage: true });
      await auditPage(page, `home/${theme}`);

      await goto(page, url, '/components');
      await capture(page, resolve(SHOT_DIR, `02-components-${theme}.png`), { fullPage: true });
      await auditPage(page, `components/${theme}`);

      await goto(page, url, '/components/chart');
      await page.locator('[data-testid="component-page"]').waitFor();
      if (theme === 'dark') await page.locator('[data-testid="preview-theme-dark"]').click();
      for (const variant of ['line', 'area', 'bar', 'pie']) {
        await page.locator(`[data-variant="${variant}"]`).click();
        await page.waitForTimeout(220);
        await page.locator('.preview-stage').screenshot({ path: resolve(SHOT_DIR, `03-chart-${variant}-${theme}.png`) });
        console.log(`SHOT chart ${variant} ${theme}`);
      }
      await page.locator('#preview').scrollIntoViewIfNeeded();
      await auditPage(page, `chart/${theme}`);

      await goto(page, url, '/components/statistic');
      await page.locator('[data-testid="component-page"]').waitFor();
      if (theme === 'dark') await page.locator('[data-testid="preview-theme-dark"]').click();
      await page.waitForTimeout(200);
      await page.locator('.preview-stage').screenshot({ path: resolve(SHOT_DIR, `04-statistic-${theme}.png`) });
      await auditPage(page, `statistic/${theme}`);

      await goto(page, url, '/components/date-picker');
      await page.locator('[data-testid="component-page"]').waitFor();
      if (theme === 'dark') await page.locator('[data-testid="preview-theme-dark"]').click();
      await page.locator('.preview-stage d-date-picker .trigger').click();
      await page.waitForTimeout(250);
      await page.locator('.preview-stage').screenshot({ path: resolve(SHOT_DIR, `05-datepicker-${theme}.png`) });
      await auditPage(page, `datepicker/${theme}`);

      await goto(page, url, '/components/switch');
      await page.locator('[data-testid="preview-mobile-toggle"]').click();
      await page.waitForTimeout(250);
      await page.locator('[data-testid="preview-mobile"]').screenshot({ path: resolve(SHOT_DIR, `06-switch-mobile-${theme}.png`) });
      await auditPage(page, `switch-mobile/${theme}`);

      await goto(page, url, '/components/list-cell');
      await page.locator('[data-testid="preview-mobile-toggle"]').click();
      await page.waitForTimeout(250);
      await page.locator('[data-testid="preview-mobile"]').screenshot({ path: resolve(SHOT_DIR, `07-listcell-mobile-${theme}.png`) });
      await auditPage(page, `listcell-mobile/${theme}`);

      await goto(page, url, '/components/tab-bar');
      await page.waitForTimeout(250);
      await page.locator('[data-testid="preview-mobile"]').screenshot({ path: resolve(SHOT_DIR, `08-tabbar-mobile-${theme}.png`) });
      await auditPage(page, `tabbar-mobile/${theme}`);

      for (const scene of ['settings', 'forms', 'list']) {
        await goto(page, url, `/scenes/${scene}`);
        await page.locator('.phone').waitFor();
        await page.locator('.phone').screenshot({ path: resolve(SHOT_DIR, `09-scene-${scene}-${theme}.png`) });
        await auditPage(page, `scene-${scene}/${theme}`);
      }

      check(`${theme}: no console errors`, errors.length === 0, errors.slice(0, 4).join(' | '));
      await context.close();
    }

    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
      locale: 'zh-CN',
    });
    await setDocsTheme(mobileContext, 'light');
    const mobilePage = await mobileContext.newPage();
    await goto(mobilePage, url, '/scenes/settings');
    await capture(mobilePage, resolve(SHOT_DIR, '10-mobile-settings-viewport.png'), { fullPage: true });
    await auditPage(mobilePage, 'mobile-viewport/settings');
    await mobileContext.close();
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECK(S) FAILED`} — ${results.length} checks`);
  if (failures > 0) process.exitCode = 1;
}

await main();
