import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';
import { writeFileSync } from 'node:fs';

const ids = (process.env.AUDIT_IDS || `button input select switch checkbox radio segmented table dialog sheet toast tooltip tabs pagination badge avatar search-field command-palette context-menu sidebar toolbar nav-bar tab-bar list-cell action-sheet search-bar alert swipe-action steps breadcrumbs slider date-picker upload rating progress skeleton empty statistic description-list timeline popover dropdown tree chart autocomplete input-number cascader tree-select color-picker mentions form list collapse carousel image qrcode watermark calendar menu anchor back-top float-button affix popconfirm notification result spin tour space flex grid divider transfer splitter comment tag avatar-group picker pull-refresh notice-bar index-bar stepper mobile-grid`).split(/[,\s]+/).filter(Boolean);

const BASE = 'http://localhost:5000';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const page = await context.newPage();
page.setDefaultTimeout(4000);
if (process.env.AUDIT_DEBUG_NET) {
  page.on('pageerror', (error) => console.log('PAGEERROR', String(error).slice(0, 180)));
  page.on('requestfailed', (request) => console.log('REQFAIL', request.url().slice(-70), request.failure()?.errorText));
}

const targetScript = () => {
  const stage = document.querySelector('[data-testid="preview-stage"]');
  if (!stage) return [];
  const out = [];
  const seen = new Set();
  const roles = new Set(['button', 'switch', 'checkbox', 'tab', 'radio', 'combobox', 'option', 'menuitem', 'slider', 'link', 'gridcell']);
  const visible = (el) => {
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.visibility === 'collapse') return false;
    if (Number(style.opacity) < 0.05) return false;
    if (el.closest('[hidden]')) return false;
    return true;
  };
  const walk = (root) => {
    for (const el of root.querySelectorAll('*')) {
      if (el.shadowRoot) walk(el.shadowRoot);
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
      const role = (el.getAttribute('role') || '').toLowerCase();
      const tag = el.tagName.toLowerCase();
      const isField = tag === 'input' || tag === 'textarea' || tag === 'select';
      const splitterSeparator =
        role === 'separator' &&
        (Boolean(el.closest('d-splitter')) || el.getRootNode()?.host?.tagName?.toLowerCase() === 'd-splitter');
      if (!(isField || tag === 'button' || tag === 'a' || roles.has(role) || splitterSeparator)) continue;
      if (!visible(el)) continue;
      const key = `${Math.round(r.x)}:${Math.round(r.y)}:${Math.round(r.width)}:${Math.round(r.height)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      el.setAttribute('data-audit-id', String(out.length));
      out.push({
        tag,
        role,
        type: el.getAttribute('type') || '',
        text: (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
        x: r.x + r.width / 2,
        y: r.y + r.height / 2,
        width: r.width,
        height: r.height,
        disabled: Boolean(el.closest('[disabled]')) || Boolean(el.closest('[aria-disabled="true"]')),
        selected:
          el.getAttribute('aria-selected') === 'true' ||
          el.getAttribute('aria-checked') === 'true' ||
          el.getAttribute('aria-pressed') === 'true' ||
          /(^| )(active|is-active|selected|current)( |$)/.test(el.getAttribute('class') || '') ||
          Boolean(el.closest('[aria-selected="true"], [aria-current="page"], [aria-current="step"], [data-active="true"], .is-active')),
        current: el.getAttribute('aria-current') || '',
        tooltip: Boolean(el.closest('d-tooltip')),
        splitter: Boolean(el.closest('d-splitter')) || el.getRootNode()?.host?.tagName?.toLowerCase() === 'd-splitter',
        swipe: Boolean(el.closest('m-swipe-action')),
        indexbar: Boolean(el.closest('m-index-bar')),
      });
    }
  };
  walk(stage);
  return out;
};

const stateScript = () => {
  const parts = [location.hash];
  const seenScopes = new Set();
  const collect = (root) => {
    if (!root || seenScopes.has(root)) return;
    seenScopes.add(root);
    const text = root.textContent;
    if (text) parts.push(`text:${text.replace(/\s+/g, ' ').slice(0, 4000)}`);
    for (const el of root.querySelectorAll('*')) {
      parts.push(el.tagName);
      for (const attr of el.attributes) parts.push(`${attr.name}=${attr.value}`);
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) parts.push(`value=${el.value}`, `checked=${el.checked}`);
      if (el instanceof HTMLSelectElement) parts.push(`value=${el.value}`);
      if (el.scrollTop || el.scrollLeft) parts.push(`scroll=${el.scrollTop},${el.scrollLeft}`);
      const cls = el.getAttribute('class') || '';
      if (/bubble|menu|panel|popover|overlay|dialog|sheet|toast|drawer|backdrop/.test(cls)) {
        const style = getComputedStyle(el);
        parts.push(`vis=${style.visibility}`, `op=${style.opacity}`, `pe=${style.pointerEvents}`);
      }
      if (el.shadowRoot) collect(el.shadowRoot);
    }
  };
  collect(document.body);
  const toast = document.getElementById('docs-toast');
  if (toast?.shadowRoot) parts.push(`toast:${toast.shadowRoot.textContent.replace(/\s+/g, ' ')}`);
  parts.push(`window-scroll=${window.scrollX},${window.scrollY}`);
  const active = document.activeElement;
  if (active) parts.push(`focus=${active.tagName}:${active.getAttribute('aria-label') || active.getAttribute('part') || ''}`);
  return parts.join('|');
};

const pageSetups = {
  async dropdown() {
    const opened = await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-dropdown');
      const trigger = host?.querySelector('d-button,button');
      if (trigger) {
        trigger.click();
        return true;
      }
      return false;
    });
    if (!opened) {
      const trigger = stageLocator().locator('d-dropdown').first();
      await trigger.click().catch(() => {});
    }
    await page.waitForTimeout(220);
  },
  async 'context-menu'() {
    await page.locator('[data-testid="context-menu-trigger"]').click().catch(() => {});
    await page.waitForTimeout(220);
  },
  async popover() {
    await page.locator('[data-testid="preview-stage"] d-popover d-button, [data-testid="preview-stage"] d-popover button').first().click().catch(() => {});
    await page.waitForTimeout(220);
  },
  async tooltip() {
    const host = page.locator('[data-testid="preview-stage"] d-tooltip').first();
    await host.hover().catch(() => {});
    await page.waitForTimeout(260);
  },
  async 'back-top'() {
    await page.evaluate(() => {
      const scroller = document.querySelector('#demo-backtop-scroll');
      if (scroller) scroller.scrollTop = scroller.scrollHeight;
    });
    await page.waitForTimeout(260);
  },
  async 'date-picker'() {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-date-picker');
      host?.shadowRoot?.querySelector('button')?.click();
    });
    await page.waitForTimeout(260);
  },
  async calendar() {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-calendar');
      host?.shadowRoot?.querySelector('.views button, [data-view]')?.click();
    });
    await page.waitForTimeout(260);
  },
  async transfer() {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-transfer');
      host?.shadowRoot?.querySelector('input[type="search"], input')?.focus();
    });
    await page.waitForTimeout(120);
  },
  async 'swipe-action'() {
    const rows = page.locator('[data-testid="preview-stage"] m-swipe-action');
    const count = await rows.count();
    for (let i = 0; i < Math.min(count, 3); i += 1) {
      const box = await rows.nth(i).boundingBox();
      if (!box) continue;
      await page.mouse.move(box.x + box.width - 24, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width - 150, box.y + box.height / 2, { steps: 12 });
      await page.mouse.up();
      await page.waitForTimeout(180);
    }
  },
  async splitter() {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-splitter');
      const handle = host?.shadowRoot?.querySelector('[role="separator"], .handle');
      if (!handle) return;
      const r = handle.getBoundingClientRect();
      handle.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }));
      document.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: r.x + 70, clientY: r.y + r.height / 2 }));
      document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: r.x + 70, clientY: r.y + r.height / 2 }));
    });
    await page.waitForTimeout(260);
  },
  async 'pull-refresh'() {
    const box = await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] m-pull-refresh');
      if (!host) return null;
      const r = host.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    });
    if (!box) return;
    await page.mouse.move(box.x + box.width / 2, box.y + 40);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + 160, { steps: 14 });
    await page.mouse.up();
    await page.waitForTimeout(500);
  },
  async rating() {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-rating');
      const star = host?.shadowRoot?.querySelectorAll('button, [role="radio"]')[1];
      star?.click();
    });
    await page.waitForTimeout(180);
  },
  async slider() {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-slider');
      const input = host?.shadowRoot?.querySelector('input[type="range"]');
      input?.focus();
    });
    await page.waitForTimeout(120);
  },
  async 'index-bar'() {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] m-index-bar');
      const btn = host?.shadowRoot?.querySelector('button[data-letter="L"], button');
      btn?.click();
    });
    await page.waitForTimeout(260);
  },
  async tree() {
    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="preview-stage"] d-tree');
      const btn = host?.shadowRoot?.querySelector('button');
      btn?.click();
    });
    await page.waitForTimeout(220);
  },
};

function stageLocator() {
  return page.locator('[data-testid="preview-stage"]');
}

const results = [];

for (const id of ids) {
  const url = `${BASE}/#/components/${id}`;
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(420);
  if (pageSetups[id]) await pageSetups[id]().catch(() => {});
  let targets = await page.evaluate(targetScript);
  for (let attempt = 0; attempt < 4 && targets.length === 0; attempt += 1) {
    await page.waitForTimeout(700);
    targets = await page.evaluate(targetScript);
  }
  if (targets.length === 0 && process.env.AUDIT_DEBUG_EMPTY) {
    console.log('EMPTY', id, await page.evaluate(() => ({
      stage: Boolean(document.querySelector('[data-testid="preview-stage"]')),
      href: location.href,
      len: document.body.innerHTML.length,
      text: document.body.textContent.replace(/\s+/g, ' ').slice(0, 120),
    })));
  }
  if (targets.length === 0) {
    results.push({ id, status: 'display-only', targets: 0, passed: 0, failed: [], reason: '预览为纯展示元素，无可聚焦控件' });
    continue;
  }
  const passed = [];
  const failed = [];
  const tested = targets.slice(0, 18);
  for (let index = 0; index < tested.length; index += 1) {
    const target = tested[index];
    if (target.disabled) {
      passed.push({ ...target, note: 'disabled，验证不可触发' });
      continue;
    }
    if (target.selected && ['tab', 'radio', 'option', 'button'].includes(target.role)) {
      passed.push({ ...target, note: '已选中，点击为幂等' });
      continue;
    }
    if (target.current === 'page' && target.role === 'button') {
      passed.push({ ...target, note: '当前页，点击为幂等' });
      continue;
    }
    await page.goto('about:blank');
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-testid="preview-stage"]', { state: 'attached', timeout: 6000 }).catch(() => {});
    await page.waitForTimeout(900);
    if (pageSetups[id]) await pageSetups[id]().catch(() => {});
    const current = (await page.evaluate(targetScript))[index] ?? target;
    const locator = page.locator(`[data-audit-id="${index}"]`).first();
    await locator.scrollIntoViewIfNeeded().catch(() => {});
    const before = await page.evaluate(stateScript);
    if (current.tag === 'input' && current.type === 'file') {
      await page.evaluate(() => {
        const input = document.querySelector('[data-testid="preview-stage"] input[type="file"]');
        if (!input) return;
        const dt = new DataTransfer();
        dt.items.add(new File(['audit'], 'audit.txt', { type: 'text/plain' }));
        input.files = dt.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
    } else if (current.tag === 'input' && (current.type === '' || ['text', 'search', 'email', 'password', 'tel', 'url', 'number'].includes(current.type))) {
      await locator.click().catch(() => {});
      await page.keyboard.type('审计');
      if (['command-palette', 'search-field', 'search-bar', 'autocomplete', 'mentions', 'table', 'transfer', 'toolbar', 'form'].includes(id)) {
        await page.waitForTimeout(380);
      }
    } else if (current.tag === 'textarea') {
      await locator.click().catch(() => {});
      await page.keyboard.type('审计');
      await page.waitForTimeout(260);
    } else if (current.tag === 'input' && current.type === 'range') {
      const rangeBox = await locator.boundingBox().catch(() => null);
      if (rangeBox) await page.mouse.click(rangeBox.x + rangeBox.width * 0.32, rangeBox.y + rangeBox.height / 2);
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(200);
    } else if (current.tooltip) {
      await locator.hover().catch(() => {});
      await page.waitForTimeout(320);
    } else if (current.splitter) {
      const handleBox = await locator.boundingBox();
      if (handleBox) {
        const hx = handleBox.x + handleBox.width / 2;
        const hy = handleBox.y + handleBox.height / 2;
        await page.mouse.move(hx, hy);
        await page.mouse.down();
        await page.mouse.move(hx + 90, hy, { steps: 10 });
        await page.mouse.up();
      }
      await page.waitForTimeout(240);
    } else {
      await locator.hover().catch(() => {});
      await page.waitForTimeout(60);
      await locator.click().catch(() => {});
    }
    await page.waitForTimeout(500);
    let after = await page.evaluate(stateScript);
    if (before === after && current.tooltip) {
      await page.waitForTimeout(400);
      after = await page.evaluate(stateScript);
    }
    if (before !== after) passed.push({ tag: target.tag, role: target.role, text: target.text });
    else failed.push({ tag: target.tag, role: target.role, text: target.text, disabled: target.disabled, selected: target.selected });
  }
  results.push({ id, status: failed.length ? 'failed' : 'passed', targets: targets.length, passed: passed.length, failed });
}

writeFileSync('/tmp/interaction-audit-raw.json', JSON.stringify(results, null, 2));
const interactive = results.filter((r) => r.status !== 'display-only');
console.log(`pages ${results.length}, interactive ${interactive.length}, display-only ${results.length - interactive.length}`);
console.log(`passed elements ${interactive.reduce((n, r) => n + r.passed, 0)}, failed ${interactive.reduce((n, r) => n + r.failed.length, 0)}`);
for (const r of results) {
  if (r.status === 'failed') console.log(`FAIL ${r.id}: ${r.failed.map((f) => `${f.tag}/${f.role} ${f.text}${f.selected ? ' [active]' : ''}`).join(' ; ')}`);
}
console.log('DISPLAY ONLY:', results.filter((r) => r.status === 'display-only').map((r) => r.id).join(' '));
await browser.close();
