import { chromium } from '/usr/local/node/lib/node_modules/playwright/index.mjs';
import { writeFileSync } from 'node:fs';

const ids = `button input select switch checkbox radio segmented table dialog sheet toast tooltip tabs pagination badge avatar search-field command-palette context-menu sidebar toolbar nav-bar tab-bar list-cell action-sheet search-bar alert swipe-action steps breadcrumbs slider date-picker upload rating progress skeleton empty statistic description-list timeline popover dropdown tree chart autocomplete input-number cascader tree-select color-picker mentions form list collapse carousel image qrcode watermark calendar menu anchor back-top float-button affix popconfirm notification result spin tour space flex grid divider transfer splitter comment tag avatar-group picker pull-refresh notice-bar index-bar stepper mobile-grid`.split(' ');

const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const out = [];
for (const id of ids) {
  await page.goto(`http://localhost:5000/#/components/${id}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(350);
  const info = await page.evaluate(() => {
    const stage = document.querySelector('.preview-stage, .preview-canvas, [data-testid="preview-stage"], main');
    const root = stage ?? document.body;
    const selectors = 'button, input, textarea, select, [role="button"], [role="switch"], [role="checkbox"], [role="tab"], [role="radio"], [role="combobox"], [tabindex]';
    const items = [...root.querySelectorAll(selectors)]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      })
      .map((el) => ({
        tag: el.tagName.toLowerCase(),
        role: el.getAttribute('role') || '',
        text: (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 48),
        cls: typeof el.className === 'string' ? el.className.slice(0, 40) : '',
        disabled: el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true',
      }));
    return {
      title: document.querySelector('.component-title-row h1')?.textContent?.trim() ?? '',
      platform: document.querySelector('.platform-pill')?.textContent?.trim() ?? '',
      interactive: items.length,
      sample: items.slice(0, 10),
    };
  });
  out.push({ id, ...info });
}
writeFileSync('/tmp/interaction-inventory.json', JSON.stringify(out, null, 2));
console.log(out.map((x) => `${x.id}\t${x.interactive}\t${x.sample.map((s) => s.tag + ':' + s.text).join(' | ')}`).join('\n'));
await browser.close();
