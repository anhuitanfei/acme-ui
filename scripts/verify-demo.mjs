import { mkdir, rename, rm, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { startDemoServer } from './serve-demo.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const PROJECT_ROOT = resolve(HERE, '..');
const SHOT_DIR = resolve(PROJECT_ROOT, 'demo-screenshots');
const VIDEO_DIR = resolve(SHOT_DIR, '.video');

const PLAYWRIGHT_MODULE =
  process.env.PLAYWRIGHT_MODULE ?? '/usr/local/node/lib/node_modules/playwright/index.mjs';
const CHROMIUM_PATH = process.env.CHROMIUM_PATH ?? '/usr/bin/chromium';

const results = [];
let failures = 0;

const motionCollapsed = (value) => value === '0.01ms' || value === '1e-05s';

function check(name, condition, detail = '') {
  const ok = Boolean(condition);
  if (!ok) failures += 1;
  results.push({ name, ok, detail });
  const suffix = detail ? ` — ${detail}` : '';
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${suffix}`);
  return ok;
}

async function computed(locator, properties) {
  return locator.first().evaluate((element, props) => {
    const style = getComputedStyle(element);
    return Object.fromEntries(props.map((property) => [property, style.getPropertyValue(property)]));
  }, properties);
}

async function shadowComputed(locator, selector, properties) {
  return locator.first().evaluate(
    (host, [innerSelector, props]) => {
      const element = host.shadowRoot?.querySelector(innerSelector);
      if (!element) return null;
      const style = getComputedStyle(element);
      return Object.fromEntries(props.map((property) => [property, style.getPropertyValue(property)]));
    },
    [selector, properties],
  );
}

async function shadowText(locator, selector) {
  return locator.first().evaluate(
    (host, innerSelector) => host.shadowRoot?.querySelector(innerSelector)?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
    selector,
  );
}

async function shadowAttr(locator, selector, attribute) {
  return locator.first().evaluate(
    (host, [innerSelector, attr]) => host.shadowRoot?.querySelector(innerSelector)?.getAttribute(attr) ?? null,
    [selector, attribute],
  );
}

async function dragDown(page, locator, distance, steps = 6) {
  const box = await locator.boundingBox();
  if (!box) throw new Error('drag target has no box');
  const x = box.x + box.width / 2;
  const y = box.y + Math.min(box.height / 2, 16);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + distance, { steps });
  await page.mouse.up();
}

async function recordTour(browser, url) {
  await rm(VIDEO_DIR, { recursive: true, force: true });
  await mkdir(VIDEO_DIR, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    recordVideo: { dir: VIDEO_DIR, size: { width: 1280, height: 900 } },
  });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => Boolean(customElements.get('ui-table')), undefined, { timeout: 15000 });
    await page.waitForTimeout(500);
    await page.locator('#components').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const motionButton = page.locator('[data-testid="motion-button"]');
    const box = await motionButton.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.waitForTimeout(260);
      await page.mouse.up();
    }
    await page.waitForTimeout(700);
    await page.locator('[data-testid="switch-demo"] .switch').click();
    await page.waitForTimeout(500);
    await page.locator('[data-testid="checkbox-demo"] .control').click({ force: true });
    await page.waitForTimeout(500);
    await page.locator('#motion').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.locator('[data-testid="motion-replay"]').click();
    await page.waitForTimeout(1000);
    await page.locator('#locale').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.selectOption('#locale-select', 'en-US');
    await page.waitForTimeout(1000);
    await page.selectOption('#theme-select', 'dark');
    await page.waitForTimeout(1000);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await page.waitForTimeout(500);
  } finally {
    const video = page.video();
    await page.close();
    await context.close();
    if (video) {
      const source = await video.path();
      const target = resolve(SHOT_DIR, 'demo-motion.webm');
      await rename(source, target);
      const info = await stat(target);
      console.log(`Recorded motion tour: ${target} (${Math.round(info.size / 1024)} kB)`);
    }
  }
}

async function main() {
  const { chromium } = await import(pathToFileURL(PLAYWRIGHT_MODULE).href);
  await mkdir(SHOT_DIR, { recursive: true });

  const { server, url } = await startDemoServer({ port: 0 });
  console.log(`Serving built demo at ${url}`);

  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const consoleErrors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));

  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(
      () =>
        Boolean(customElements.get('ui-table')) &&
        Boolean(customElements.get('ui-nav')) &&
        Boolean(customElements.get('ui-switch')) &&
        Boolean(customElements.get('ui-checkbox')) &&
        Boolean(customElements.get('ui-radio-group')),
      undefined,
      { timeout: 15000 },
    );
    await page.locator('[data-testid="table-wide"] table').waitFor({ timeout: 10000 });
    await page.selectOption('#theme-select', 'light');
    await page.selectOption('#brand-select', 'blue');
    await page.selectOption('#locale-select', 'zh-CN');

    /* ---------------------------------------------------------------- tokens */
    const tokenValues = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const read = (name) => style.getPropertyValue(name).trim();
      return {
        radiusSm: read('--ui-radius-sm'),
        radiusMd: read('--ui-radius-md'),
        radiusLg: read('--ui-radius-lg'),
        radiusXl: read('--ui-radius-xl'),
        radiusFull: read('--ui-radius-full'),
        durationFast: read('--ui-duration-fast'),
        durationBase: read('--ui-duration-base'),
        durationSlow: read('--ui-duration-slow'),
        durationSlower: read('--ui-duration-slower'),
        easeSpring: read('--ui-ease-spring'),
        easeStandard: read('--ui-ease-standard'),
        shadow1: read('--ui-shadow-1'),
        shadow4: read('--ui-shadow-4'),
        surface: read('--ui-color-surface'),
        surfaceRaised: read('--ui-color-surface-raised'),
        borderSubtle: read('--ui-color-border-subtle'),
        textMd: read('--ui-text-md'),
        leadingNormal: read('--ui-leading-normal'),
        space4: read('--ui-space-4'),
        pageMax: read('--ui-layout-page-max'),
      };
    });
    check(
      'v2 radius scale is 8 / 12 / 16 / 24 / full',
      ['8px', '12px', '16px', '24px', '9999px'].every(
        (value, index) =>
          value ===
          [tokenValues.radiusSm, tokenValues.radiusMd, tokenValues.radiusLg, tokenValues.radiusXl, tokenValues.radiusFull][
            index
          ],
      ),
      `sm=${tokenValues.radiusSm} md=${tokenValues.radiusMd} lg=${tokenValues.radiusLg} xl=${tokenValues.radiusXl}`,
    );
    check(
      'motion durations + spring easing tokens are emitted',
      tokenValues.durationFast === '.12s' &&
        tokenValues.durationBase === '.2s' &&
        tokenValues.durationSlow === '.32s' &&
        tokenValues.durationSlower === '.48s' &&
        tokenValues.easeSpring.includes('.34') &&
        tokenValues.easeSpring.includes('1.56'),
      `fast=${tokenValues.durationFast} base=${tokenValues.durationBase} slow=${tokenValues.durationSlow} slower=${tokenValues.durationSlower} spring=${tokenValues.easeSpring}`,
    );
    check(
      'warm surfaces, subtle borders and layered elevation tokens are present',
      Boolean(tokenValues.surface) &&
        tokenValues.surfaceRaised !== '' &&
        (tokenValues.borderSubtle.includes('/ .0') || tokenValues.borderSubtle.includes('/ 0.0')) &&
        tokenValues.shadow1.split(',').length >= 2 &&
        tokenValues.shadow4.split(',').length >= 2 &&
        tokenValues.shadow1 !== tokenValues.shadow4,
      `surface=${tokenValues.surface} border-subtle=${tokenValues.borderSubtle} shadow1=${tokenValues.shadow1}`,
    );
    check(
      'type + 4pt spacing + page layout tokens are present',
      tokenValues.textMd === '1rem' &&
        tokenValues.leadingNormal === '1.6' &&
        tokenValues.space4 === '1rem' &&
        tokenValues.pageMax === '1200px',
      `text-md=${tokenValues.textMd} leading=${tokenValues.leadingNormal} space-4=${tokenValues.space4} max=${tokenValues.pageMax}`,
    );

    /* ------------------------------------------------------- container queries */
    const wideFrame = await page.locator('#wide-frame').boundingBox();
    const narrowFrame = await page.locator('#narrow-frame').boundingBox();
    check(
      'viewport stays wide while containers differ',
      Boolean(
        wideFrame &&
          narrowFrame &&
          wideFrame.width > 600 &&
          narrowFrame.width > 320 &&
          narrowFrame.width < 380,
      ),
      `wide=${Math.round(wideFrame?.width ?? 0)}px narrow=${Math.round(narrowFrame?.width ?? 0)}px viewport=1280px`,
    );

    const burger = await computed(page.locator('[data-testid="demo-nav"] .burger'), ['display']);
    const desktopLinks = await computed(page.locator('[data-testid="demo-nav"] .desktop'), ['display']);
    check(
      'desktop nav (1280px) shows links, hides hamburger',
      burger.display === 'none' && desktopLinks.display !== 'none',
      `burger=${burger.display} links=${desktopLinks.display}`,
    );

    const wideThead = await computed(page.locator('[data-testid="table-wide"] thead'), ['position', 'display']);
    const narrowThead = await computed(page.locator('[data-testid="table-narrow"] thead'), ['position', 'display']);
    const wideRow = await computed(page.locator('[data-testid="table-wide"] tbody tr'), ['display']);
    const narrowRow = await computed(page.locator('[data-testid="table-narrow"] tbody tr'), ['display']);
    check(
      'wide table keeps table layout',
      wideThead.position === 'static' && wideRow.display === 'table-row',
      `thead position=${wideThead.position}, row display=${wideRow.display}`,
    );
    check(
      'narrow table switches to cards (container query)',
      narrowThead.position === 'absolute' && narrowRow.display === 'block',
      `thead position=${narrowThead.position}, row display=${narrowRow.display}`,
    );

    await page.locator('[data-testid="select-wide"] .trigger').click();
    await page.locator('[data-testid="select-wide"] .popup').waitFor({ state: 'visible' });
    const widePopup = await computed(page.locator('[data-testid="select-wide"] .popup'), ['position']);
    const widePopupMotion = await computed(page.locator('[data-testid="select-wide"] .popup'), [
      'animation-name',
      'animation-duration',
    ]);
    check(
      'wide select opens as a spring dropdown',
      widePopup.position === 'absolute' &&
        widePopupMotion['animation-name'] === 'ui-select-pop' &&
        widePopupMotion['animation-duration'] === '0.2s',
      `position=${widePopup.position}, animation=${widePopupMotion['animation-name']} ${widePopupMotion['animation-duration']}`,
    );
    await page.keyboard.press('Escape');
    await page.locator('[data-testid="select-wide"] .popup').waitFor({ state: 'detached' });

    const tabMetrics = await page.locator('[data-testid="tabs-narrow"] .tablist').evaluate((element) => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
      overflowX: getComputedStyle(element).overflowX,
    }));
    check(
      'narrow tabs scroll horizontally',
      tabMetrics.scrollWidth > tabMetrics.clientWidth + 4 && tabMetrics.overflowX === 'auto',
      `scrollWidth=${tabMetrics.scrollWidth} clientWidth=${tabMetrics.clientWidth} overflow-x=${tabMetrics.overflowX}`,
    );
    const wideTabMetrics = await page.locator('[data-testid="tabs-wide"] .tablist').evaluate((element) => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }));
    check(
      'wide tabs fit without scrolling',
      wideTabMetrics.scrollWidth <= wideTabMetrics.clientWidth + 1,
      `scrollWidth=${wideTabMetrics.scrollWidth} clientWidth=${wideTabMetrics.clientWidth}`,
    );

    const narrowPages = await computed(page.locator('[data-testid="pagination-narrow"] .pages'), ['display']);
    const narrowSummary = await computed(page.locator('[data-testid="pagination-narrow"] .summary'), ['display']);
    const widePages = await computed(page.locator('[data-testid="pagination-wide"] .pages'), ['display']);
    const wideSummary = await computed(page.locator('[data-testid="pagination-wide"] .summary'), ['display']);
    check(
      'narrow pagination compacts to a page summary',
      narrowPages.display === 'none' && narrowSummary.display !== 'none',
      `pages=${narrowPages.display}, summary=${narrowSummary.display}`,
    );
    check(
      'wide pagination shows numbered pages',
      widePages.display !== 'none' && wideSummary.display === 'none',
      `pages=${widePages.display}, summary=${wideSummary.display}`,
    );

    const narrowCard = await page.locator('[data-testid="card-narrow"]').boundingBox();
    const narrowActions = await page.locator('[data-testid="card-narrow"] .header-actions').boundingBox();
    const wideCard = await page.locator('[data-testid="card-wide"]').boundingBox();
    const wideActions = await page.locator('[data-testid="card-wide"] .header-actions').boundingBox();
    const narrowRatio = (narrowActions?.width ?? 0) / (narrowCard?.width ?? 1);
    const wideRatio = (wideActions?.width ?? 0) / (wideCard?.width ?? 1);
    check(
      'narrow card wraps header actions (container query)',
      narrowRatio > 0.6 && wideRatio < 0.6,
      `narrow actions=${narrowRatio.toFixed(2)} of card, wide actions=${wideRatio.toFixed(2)} of card`,
    );

    /* --------------------------------------------------------------- i18n */
    const zhHero = await page.locator('[data-testid="hero-title"]').textContent();
    const zhInputHint = await shadowText(page.locator('[data-testid="input-error"]'), '.hint');
    const zhPagerSummary = await shadowText(page.locator('[data-testid="pagination-gallery"]'), '.summary');
    const zhSwitchLabel = await shadowText(page.locator('[data-testid="switch-demo"]'), '.label');
    const zhPlaceholder = await shadowText(page.locator('#select-provider-zh'), '.value');
    const zhEmpty = await shadowText(page.locator('[data-testid="table-empty-zh"]'), '.empty');
    const enEmptyUnderZh = await shadowText(page.locator('[data-testid="table-empty-en"]'), '.empty');
    const zhNavLabel = await shadowAttr(page.locator('[data-testid="demo-nav"]'), '.desktop nav', 'aria-label');
    check(
      'zh-CN is the default locale for page chrome + components',
      zhHero.includes('为多语言产品打造') &&
        zhInputHint.includes('请输入有效的邮箱地址') &&
        zhPagerSummary === '第 7 页 / 共 24 页' &&
        zhSwitchLabel === '邮件通知' &&
        zhPlaceholder === '请选择' &&
        zhNavLabel === '主导航',
      `hero="${zhHero?.trim().slice(0, 12)}…" hint="${zhInputHint}" pager="${zhPagerSummary}" switch="${zhSwitchLabel}" nav="${zhNavLabel}"`,
    );
    check(
      'ui-config-provider scopes locale independently of the page',
      zhEmpty === '暂无数据' && enEmptyUnderZh === 'No data',
      `zh provider="${zhEmpty}" en provider="${enEmptyUnderZh}" under zh page`,
    );

    await page.evaluate(() => {
      window.__localeEvents = [];
      document.addEventListener('ui-locale-change', (event) => {
        window.__localeEvents.push(event.detail?.locale ?? null);
      });
    });
    await page.selectOption('#locale-select', 'en-US');
    await page.waitForTimeout(120);
    const enHero = await page.locator('[data-testid="hero-title"]').textContent();
    const enHtmlLang = await page.evaluate(() => document.documentElement.lang);
    const enInputHint = await shadowText(page.locator('[data-testid="input-error"]'), '.hint');
    const enPagerSummary = await shadowText(page.locator('[data-testid="pagination-gallery"]'), '.summary');
    const enSwitchLabel = await shadowText(page.locator('[data-testid="switch-demo"]'), '.label');
    const enPlaceholder = await shadowText(page.locator('#select-provider-en'), '.value');
    const enEvents = await page.evaluate(() => window.__localeEvents);
    check(
      'runtime locale switch localizes chrome, ARIA copy and formatted strings',
      enHero.includes('A responsive component kit') &&
        enHtmlLang === 'en-US' &&
        enInputHint.includes('Enter a valid email address') &&
        enPagerSummary === 'Page 7 of 24' &&
        enSwitchLabel === 'Email notifications' &&
        enPlaceholder === 'Select an option' &&
        enEvents.includes('en-US'),
      `lang=${enHtmlLang} hint="${enInputHint}" pager="${enPagerSummary}" switch="${enSwitchLabel}" events=${enEvents.join(',')}`,
    );
    const zhEmptyUnderEn = await shadowText(page.locator('[data-testid="table-empty-zh"]'), '.empty');
    const enEmptyUnderEn = await shadowText(page.locator('[data-testid="table-empty-en"]'), '.empty');
    check(
      'scoped providers stay stable when the page locale changes',
      zhEmptyUnderEn === '暂无数据' && enEmptyUnderEn === 'No data',
      `zh provider="${zhEmptyUnderEn}" en provider="${enEmptyUnderEn}" under en page`,
    );

    const unsupported = await page.evaluate(() => window.uiKitDemo?.setLocale('fr-FR'));
    check(
      'unsupported runtime locale keeps the current locale',
      unsupported === 'en-US',
      `setLocale(fr-FR) → ${unsupported} (dev-only warning is compiled out of the production demo)`,
    );
    await page.selectOption('#locale-select', 'zh-CN');
    await page.waitForTimeout(100);

    /* -------------------------------------------------------- micro-interactions */
    const motionButton = page.locator('[data-testid="motion-button"]');
    const motionButtonInner = page.locator('[data-testid="motion-button"] button');
    await motionButton.scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
    const buttonBox = await motionButton.boundingBox();
    check('button press target is measurable', Boolean(buttonBox));
    if (buttonBox) {
      await page.mouse.move(buttonBox.x + buttonBox.width / 2, buttonBox.y + buttonBox.height / 2);
      await page.mouse.down();
      await page.waitForTimeout(260);
      const pressed = await shadowComputed(motionButton, 'button', ['transform', 'box-shadow', 'transition-duration']);
      await page.mouse.up();
      await page.waitForTimeout(320);
      const released = await shadowComputed(motionButton, 'button', ['transform']);
      check(
        '01 button presses to scale(.97) with a spring release',
        pressed.transform.startsWith('matrix(0.97') &&
          pressed['transition-duration'].includes('0.2s') &&
          (released.transform === 'none' || released.transform === 'matrix(1, 0, 0, 1, 0, 0)'),
        `pressed=${pressed.transform} released=${released.transform}`,
      );
    }

    await motionButtonInner.focus();
    await page.keyboard.press('Space');
    await page.waitForTimeout(40);
    const rippleCount = await motionButton.evaluate(
      (host) => host.shadowRoot?.querySelectorAll('.ripple-host .ripple').length ?? 0,
    );
    check(
      'keyboard activation adds a center ripple',
      rippleCount === 1,
      `ripple elements=${rippleCount}`,
    );

    const switchHost = page.locator('[data-testid="switch-demo"]');
    const switchButton = page.locator('[data-testid="switch-demo"] .switch');
    const beforeSwitch = await switchButton.getAttribute('aria-checked');
    await switchButton.focus();
    await page.keyboard.press('Space');
    await page.waitForTimeout(60);
    const afterSwitch = await switchButton.getAttribute('aria-checked');
    const switchThumb = await shadowComputed(switchHost, '.thumb', ['transition-duration', 'transition-timing-function']);
    check(
      '02 switch toggles with Space and springs the thumb',
      beforeSwitch !== afterSwitch &&
        switchThumb['transition-duration'] === '0.2s' &&
        switchThumb['transition-timing-function'].includes('0.34'),
      `aria-checked ${beforeSwitch} → ${afterSwitch}, thumb=${switchThumb['transition-duration']} ${switchThumb['transition-timing-function']}`,
    );

    await page.evaluate(() => {
      const host = document.querySelector('[data-testid="switch-demo"]');
      host.checked = false;
    });
    await switchHost.scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
    const trackBox = await page.locator('[data-testid="switch-demo"] .track').boundingBox();
    if (trackBox) {
      await page.mouse.move(trackBox.x + 10, trackBox.y + trackBox.height / 2);
      await page.mouse.down();
      await page.mouse.move(trackBox.x + 34, trackBox.y + trackBox.height / 2, { steps: 5 });
      await page.mouse.up();
      await page.waitForTimeout(80);
    }
    const draggedChecked = await switchButton.getAttribute('aria-checked');
    check('switch supports pointer drag past the halfway threshold', draggedChecked === 'true', `aria-checked=${draggedChecked}`);

    const checkboxHost = page.locator('[data-testid="checkbox-demo"]');
    const checkboxControl = page.locator('[data-testid="checkbox-demo"] .control');
    const markBefore = await shadowComputed(checkboxHost, '.mark', ['stroke-dashoffset']);
    await checkboxControl.focus();
    await page.keyboard.press('Space');
    await page.waitForTimeout(260);
    const markAfter = await shadowComputed(checkboxHost, '.mark', ['stroke-dashoffset']);
    const checkboxChecked = await checkboxHost.getAttribute('checked');
    check(
      '03 checkbox Space toggles and draws the check stroke',
      markBefore?.['stroke-dashoffset'] === '0px' &&
        markAfter?.['stroke-dashoffset'] === '24px' &&
        checkboxChecked === null,
      `dashoffset 0 → ${markAfter?.['stroke-dashoffset']}, checked=${checkboxChecked !== null}`,
    );
    const indeterminateDash = await shadowComputed(
      page.locator('[data-testid="checkbox-indeterminate"]'),
      '.dash',
      ['stroke-dashoffset'],
    );
    check(
      'indeterminate checkbox draws the horizontal dash',
      indeterminateDash?.['stroke-dashoffset'] === '0px',
      `dashoffset=${indeterminateDash?.['stroke-dashoffset']}`,
    );

    const radioInputs = page.locator('[data-testid="radio-demo"] .control');
    await radioInputs.nth(1).focus();
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(260);
    const radioValue = await page.locator('[data-testid="radio-demo"]').getAttribute('value');
    const radioRing = await shadowComputed(
      page.locator('[data-testid="radio-demo"]'),
      '.control:checked + .dot .ring',
      ['stroke-dashoffset'],
    );
    check(
      '04 radio arrows move selection and draw the ring',
      radioValue === 'scale' && radioRing?.['stroke-dashoffset'] === '0px',
      `value=${radioValue}, ring dashoffset=${radioRing?.['stroke-dashoffset']}`,
    );

    const emailInput = page.locator('#input-email input');
    await emailInput.focus();
    await page.waitForTimeout(260);
    const focusRing = await shadowComputed(page.locator('#input-email'), '.field', ['box-shadow']);
    check(
      '05 input focus expands a 4px ring',
      focusRing?.['box-shadow']?.includes('4px'),
      `box-shadow=${focusRing?.['box-shadow']}`,
    );

    await page.evaluate(() => {
      const input = document.querySelector('[data-testid="input-error"]');
      input.error = '';
    });
    await page.waitForTimeout(30);
    await page.evaluate(() => {
      const input = document.querySelector('[data-testid="input-error"]');
      input.error = '请输入有效的邮箱地址。';
    });
    await page.waitForTimeout(40);
    const shakeState = await shadowComputed(page.locator('[data-testid="input-error"]'), '.field', [
      'animation-name',
      'animation-duration',
    ]);
    check(
      '06 invalid input fires a single tokenized shake',
      shakeState?.['animation-name'] === 'ui-input-shake' && shakeState?.['animation-duration'] === '0.32s',
      `animation=${shakeState?.['animation-name']} ${shakeState?.['animation-duration']}`,
    );
    await page.waitForTimeout(380);

    const tableRow = page.locator('[data-testid="table-wide"] tbody tr').first();
    await tableRow.hover();
    await page.waitForTimeout(260);
    const rowTransform = await tableRow.evaluate((element) => getComputedStyle(element).transform);
    check(
      '07 table rows lift on hover',
      rowTransform.includes('-1'),
      `transform=${rowTransform}`,
    );
    await page.mouse.move(5, 5);

    const tooltipButton = page.locator('ui-tooltip ui-button').first();
    await tooltipButton.hover();
    await page.locator('ui-tooltip .bubble[role="tooltip"]').first().waitFor({ state: 'visible' });
    const tooltip = page.locator('ui-tooltip').first();
    const tooltipMotion = await shadowComputed(tooltip, '.bubble', [
      'animation-name',
      'animation-duration',
      'transform',
    ]);
    check(
      '08 tooltip fades and rises with a 120ms token',
      tooltipMotion?.['animation-name']?.startsWith('ui-tooltip-in') &&
        tooltipMotion?.['animation-duration'] === '0.12s' &&
        tooltipMotion?.['transform'] !== 'none',
      `animation=${tooltipMotion?.['animation-name']} ${tooltipMotion?.['animation-duration']} transform=${tooltipMotion?.['transform']}`,
    );
    await page.mouse.move(5, 5);

    await page.locator('#show-toast').click();
    const toastHost = page.locator('ui-toaster ui-toast').first();
    await toastHost.waitFor({ state: 'visible' });
    const toastRole = await page.locator('ui-toaster ui-toast .toast').first().getAttribute('role');
    const toastMotion = await shadowComputed(toastHost, '.toast', ['animation-name', 'animation-duration']);
    const progressBefore = await shadowComputed(toastHost, '.progress', ['animation-play-state']);
    await page.locator('ui-toaster ui-toast .toast').first().hover();
    await page.waitForTimeout(120);
    const progressHover = await shadowComputed(toastHost, '.progress', ['animation-play-state']);
    check(
      '09 toast springs from the side and pauses its progress on hover',
      (toastRole === 'status' || toastRole === 'alert') &&
        toastMotion?.['animation-name'] === 'ui-toast-in' &&
        toastMotion?.['animation-duration'] === '0.32s' &&
        progressBefore?.['animation-play-state'] === 'running' &&
        progressHover?.['animation-play-state'] === 'paused',
      `role=${toastRole} animation=${toastMotion?.['animation-name']} progress ${progressBefore?.['animation-play-state']} → ${progressHover?.['animation-play-state']}`,
    );
    await page.locator('ui-toaster ui-toast .close').first().click();
    await toastHost.waitFor({ state: 'detached' });

    const tabsWide = page.locator('[data-testid="tabs-wide"]');
    const tabButtons = page.locator('[data-testid="tabs-wide"] .tab');
    const indicatorBefore = await shadowComputed(tabsWide, '.indicator', ['transform', 'transition-duration']);
    await tabButtons.nth(1).click();
    await page.waitForTimeout(80);
    const indicatorAfter = await shadowComputed(tabsWide, '.indicator', ['transform', 'transition-duration']);
    check(
      '10 tabs slide their spring indicator instead of teleporting',
      indicatorBefore?.transform !== indicatorAfter?.transform &&
        indicatorAfter?.['transition-duration'].includes('0.2s'),
      `transform ${indicatorBefore?.transform} → ${indicatorAfter?.transform}`,
    );

    const pagination = page.locator('[data-testid="pagination-wide"]');
    const pageIndicatorBefore = await shadowComputed(pagination, '.indicator', ['transform']);
    await page.locator('[data-testid="pagination-wide"] [part="page-button"][data-page="1"]').click();
    await page.waitForTimeout(120);
    const pageIndicatorAfter = await shadowComputed(pagination, '.indicator', ['transform', 'transition-duration']);
    const pageState = await pagination.evaluate((host) => {
      const root = host.shadowRoot;
      const active = root?.querySelector('.btn[aria-current="page"]');
      const indicator = root?.querySelector('.indicator');
      return {
        current: active?.getAttribute('data-page'),
        offset: active?.offsetLeft,
        x: indicator?.style.getPropertyValue('--page-x'),
      };
    });
    check(
      '11 pagination slides the current-page indicator to the active page',
      pageIndicatorBefore?.transform !== pageIndicatorAfter?.transform &&
        pageIndicatorAfter?.['transition-duration'].includes('0.2s') &&
        pageState.current === '1' &&
        pageState.x === `${pageState.offset}px`,
      `current=${pageState.current}, ${pageIndicatorBefore?.transform} → ${pageIndicatorAfter?.transform}, x=${pageState.x} offset=${pageState.offset}`,
    );

    await page.locator('#open-dialog').click();
    await page.waitForFunction(
      () => document.querySelector('[data-testid="demo-dialog"]')?.hasAttribute('open') ?? false,
      undefined,
      { timeout: 5000 },
    );
    const desktopDialog = page.locator('[data-testid="demo-dialog"] dialog');
    await desktopDialog.waitFor({ state: 'visible' });
    const dialogBox = await desktopDialog.boundingBox();
    const dialogMotion = await shadowComputed(page.locator('[data-testid="demo-dialog"]'), '.panel', [
      'animation-name',
      'animation-duration',
      'border-radius',
    ]);
    const backdrop = await page.locator('[data-testid="demo-dialog"]').evaluate((host) => {
      const dialog = host.shadowRoot?.querySelector('dialog');
      if (!dialog) return null;
      const style = getComputedStyle(dialog, '::backdrop');
      return { backdropFilter: style.backdropFilter, animationName: style.animationName };
    });
    check(
      '12 dialog fades + scales with a spring backdrop blur',
      Boolean(dialogBox) &&
        dialogBox.width > 300 &&
        dialogBox.width < 700 &&
        dialogBox.x > 200 &&
        dialogMotion?.['animation-name'] === 'ui-dialog-in' &&
        dialogMotion?.['animation-duration'] === '0.32s' &&
        dialogMotion?.['border-radius'] === '24px' &&
        backdrop?.backdropFilter?.includes('blur(6px)'),
      `box=${Math.round(dialogBox?.width ?? 0)}×${Math.round(dialogBox?.height ?? 0)} animation=${dialogMotion?.['animation-name']} backdrop=${backdrop?.backdropFilter}`,
    );
    await page.keyboard.press('Escape');
    await page.waitForFunction(
      () => !(document.querySelector('[data-testid="demo-dialog"]')?.hasAttribute('open') ?? false),
      undefined,
      { timeout: 5000 },
    );

    /* ------------------------------------------------------------- screenshots */
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(350);
    await page.screenshot({ path: resolve(SHOT_DIR, 'desktop-light.png'), fullPage: false });

    const lightState = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      return {
        bg: getComputedStyle(document.body).backgroundColor,
        shadow: root.getPropertyValue('--ui-shadow-2').trim(),
        surface: root.getPropertyValue('--ui-color-surface').trim(),
        raised: root.getPropertyValue('--ui-color-surface-raised').trim(),
      };
    });
    await page.selectOption('#theme-select', 'dark');
    await page.waitForTimeout(350);
    const darkState = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      return {
        attr: document.documentElement.getAttribute('data-theme'),
        bg: getComputedStyle(document.body).backgroundColor,
        shadow: root.getPropertyValue('--ui-shadow-2').trim(),
        surface: root.getPropertyValue('--ui-color-surface').trim(),
        raised: root.getPropertyValue('--ui-color-surface-raised').trim(),
      };
    });
    check(
      'theme switch uses dark brightness layering with softer elevation',
      darkState.attr === 'dark' &&
        darkState.bg !== lightState.bg &&
        darkState.surface !== darkState.raised &&
        darkState.surface !== lightState.surface &&
        darkState.shadow !== lightState.shadow,
      `body ${lightState.bg} → ${darkState.bg}, surface ${darkState.surface} / raised ${darkState.raised}`,
    );
    await page.screenshot({ path: resolve(SHOT_DIR, 'desktop-dark.png'), fullPage: false });
    await page.selectOption('#theme-select', 'light');
    await page.selectOption('#brand-select', 'blue');
    await page.waitForTimeout(300);

    const selectionCard = page.locator('[data-testid="switch-demo"]').locator('xpath=ancestor::article[1]');
    await selectionCard.scrollIntoViewIfNeeded();
    await page.evaluate(() => {
      const switchEl = document.querySelector('[data-testid="switch-demo"]');
      const checkbox = document.querySelector('[data-testid="checkbox-demo"]');
      switchEl.checked = false;
      checkbox.checked = false;
    });
    await page.waitForTimeout(300);
    await selectionCard.screenshot({ path: resolve(SHOT_DIR, 'selection-states.png') });
    await page.evaluate(() => {
      const switchEl = document.querySelector('[data-testid="switch-demo"]');
      const checkbox = document.querySelector('[data-testid="checkbox-demo"]');
      switchEl.checked = true;
      checkbox.checked = true;
    });

    const localePanel = page.locator('#locale');
    await localePanel.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await localePanel.screenshot({ path: resolve(SHOT_DIR, 'locale-compare.png') });

    /* ------------------------------------------------------- reduced motion */
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForTimeout(80);
    const reducedButton = await shadowComputed(motionButton, 'button', ['transition-duration']);
    const reducedSwitch = await shadowComputed(switchHost, '.thumb', ['transition-duration']);
    const reducedCheck = await shadowComputed(checkboxHost, '.mark', ['transition-duration']);
    const reducedTabs = await shadowComputed(tabsWide, '.indicator', ['transition-duration']);
    check(
      'prefers-reduced-motion collapses component transitions to 0.01ms',
      [reducedButton, reducedSwitch, reducedCheck, reducedTabs].every((item) =>
        motionCollapsed(item?.['transition-duration']),
      ),
      `button=${reducedButton?.['transition-duration']} switch=${reducedSwitch?.['transition-duration']} checkbox=${reducedCheck?.['transition-duration']} tabs=${reducedTabs?.['transition-duration']}`,
    );

    await page.locator('[data-testid="select-wide"] .trigger').click();
    await page.locator('[data-testid="select-wide"] .popup').waitFor({ state: 'visible' });
    const reducedSelect = await computed(page.locator('[data-testid="select-wide"] .popup'), [
      'animation-duration',
      'animation-name',
    ]);
    await page.keyboard.press('Escape');
    await page.locator('[data-testid="select-wide"] .popup').waitFor({ state: 'detached' });

    await page.locator('#open-dialog').click();
    await page.waitForFunction(
      () => document.querySelector('[data-testid="demo-dialog"]')?.hasAttribute('open') ?? false,
      undefined,
      { timeout: 5000 },
    );
    const reducedDialog = await shadowComputed(page.locator('[data-testid="demo-dialog"]'), '.panel', [
      'animation-duration',
    ]);
    await page.keyboard.press('Escape');
    await page.waitForFunction(
      () => !(document.querySelector('[data-testid="demo-dialog"]')?.hasAttribute('open') ?? false),
      undefined,
      { timeout: 5000 },
    );
    check(
      'reduced motion removes select/dialog positional animation',
      motionCollapsed(reducedSelect['animation-duration']) &&
        motionCollapsed(reducedDialog?.['animation-duration']),
      `select=${reducedSelect['animation-duration']} (${reducedSelect['animation-name']}) dialog=${reducedDialog?.['animation-duration']}`,
    );
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.waitForTimeout(80);

    /* ------------------------------------------------------------ mobile UI */
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(250);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

    const mobileBurger = await computed(page.locator('[data-testid="demo-nav"] .burger'), ['display']);
    const mobileDesktop = await computed(page.locator('[data-testid="demo-nav"] .desktop'), ['display']);
    check(
      'mobile nav (390px) hides links, shows hamburger',
      mobileBurger.display !== 'none' && mobileDesktop.display === 'none',
      `burger=${mobileBurger.display}, links=${mobileDesktop.display}`,
    );

    await page.locator('[data-testid="demo-nav"] .burger').click();
    await page.waitForFunction(
      () =>
        document
          .querySelector('[data-testid="demo-nav"]')
          ?.shadowRoot?.querySelector('.drawer-layer')
          ?.getAttribute('data-open') === 'true',
      undefined,
      { timeout: 5000 },
    );
    const drawer = await page.locator('[data-testid="demo-nav"] .drawer').boundingBox();
    const drawerMotion = await computed(page.locator('[data-testid="demo-nav"] .drawer'), [
      'transition-duration',
      'transition-timing-function',
    ]);
    const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
    const focusTrapped = await page.evaluate(() => {
      const nav = document.querySelector('[data-testid="demo-nav"]');
      return Boolean(nav?.shadowRoot?.activeElement ?? (document.activeElement === nav ? nav : null));
    });
    check(
      'nav drawer springs in, traps focus and locks scroll',
      Boolean(drawer) &&
        drawer.width > 260 &&
        bodyOverflow === 'hidden' &&
        drawerMotion['transition-duration'].includes('0.32s') &&
        drawerMotion['transition-timing-function'].includes('0.34') &&
        focusTrapped,
      `drawer=${Math.round(drawer?.width ?? 0)}px overflow=${bodyOverflow} motion=${drawerMotion['transition-duration']} focusTrapped=${focusTrapped}`,
    );
    await page.waitForTimeout(380);
    await page.screenshot({ path: resolve(SHOT_DIR, 'mobile-nav-drawer.png'), fullPage: false });
    await page.keyboard.press('Escape');
    await page.waitForFunction(
      () =>
        document
          .querySelector('[data-testid="demo-nav"]')
          ?.shadowRoot?.querySelector('.drawer-layer')
          ?.getAttribute('data-open') === 'false',
      undefined,
      { timeout: 5000 },
    );
    const restoredOverflow = await page.evaluate(() => document.body.style.overflow);
    check('Escape closes the drawer and restores scroll', restoredOverflow === '', `body overflow="${restoredOverflow}"`);

    await page.locator('[data-testid="select-wide"] .trigger').click();
    await page.locator('[data-testid="select-wide"] .popup').waitFor({ state: 'visible' });
    await page.waitForTimeout(520);
    const mobilePopup = await computed(page.locator('[data-testid="select-wide"] .popup'), ['position']);
    const mobileBackdrop = await computed(page.locator('[data-testid="select-wide"] .backdrop'), ['display']);
    const mobilePopupBox = await page.locator('[data-testid="select-wide"] .popup').boundingBox();
    check(
      'mobile select opens as a spring bottom sheet',
      mobilePopup.position === 'fixed' &&
        mobileBackdrop.display === 'block' &&
        Boolean(mobilePopupBox) &&
        mobilePopupBox.width >= 388 &&
        Math.abs(mobilePopupBox.y + mobilePopupBox.height - 844) < 2,
      `position=${mobilePopup.position}, backdrop=${mobileBackdrop.display}, box=${Math.round(mobilePopupBox?.width ?? 0)}×${Math.round(mobilePopupBox?.height ?? 0)} bottom=${Math.round((mobilePopupBox?.y ?? 0) + (mobilePopupBox?.height ?? 0))}`,
    );
    await page.screenshot({ path: resolve(SHOT_DIR, 'mobile-select-sheet.png'), fullPage: false });
    await dragDown(page, page.locator('[data-testid="select-wide"] .sheet-header'), 120);
    await page.locator('[data-testid="select-wide"] .popup').waitFor({ state: 'detached', timeout: 3000 });
    check('dragging the select sheet down closes it', true, 'pointer drag 120px > 88px threshold');

    await page.locator('#open-dialog').click();
    await page.waitForFunction(
      () => document.querySelector('[data-testid="demo-dialog"]')?.hasAttribute('open') ?? false,
      undefined,
      { timeout: 5000 },
    );
    await page.waitForTimeout(380);
    const mobileDialog = await page.locator('[data-testid="demo-dialog"] dialog').boundingBox();
    const mobilePanel = await shadowComputed(page.locator('[data-testid="demo-dialog"]'), '.panel', [
      'border-radius',
      'animation-name',
    ]);
    check(
      'mobile dialog becomes a bottom sheet with rounded top corners',
      Boolean(mobileDialog) &&
        mobileDialog.width >= 388 &&
        mobileDialog.height > 620 &&
        Math.abs(mobileDialog.y + mobileDialog.height - 844) < 2 &&
        mobilePanel?.['border-radius'] === '24px 24px 0px 0px' &&
        mobilePanel?.['animation-name'] === 'ui-dialog-sheet-in',
      `box=${Math.round(mobileDialog?.width ?? 0)}×${Math.round(mobileDialog?.height ?? 0)} top=${Math.round(mobileDialog?.y ?? 0)} radius=${mobilePanel?.['border-radius']}`,
    );
    await page.screenshot({ path: resolve(SHOT_DIR, 'mobile-dialog.png'), fullPage: false });
    await dragDown(page, page.locator('[data-testid="demo-dialog"] .drag-handle'), 140);
    await page.waitForFunction(
      () => !(document.querySelector('[data-testid="demo-dialog"]')?.hasAttribute('open') ?? false),
      undefined,
      { timeout: 3000 },
    );
    check('dragging the dialog sheet down closes it', true, 'pointer drag 140px > 96px threshold');

    await page.waitForTimeout(250);
    await page.screenshot({ path: resolve(SHOT_DIR, 'mobile-light.png'), fullPage: true });

    check('no console errors or uncaught page errors', consoleErrors.length === 0, consoleErrors.join(' | '));

    /* ---------------------------------------------------------------- video */
    try {
      await recordTour(browser, url);
      console.log('Recorded optional motion tour: demo-screenshots/demo-motion.webm');
    } catch (error) {
      console.warn('Video recording skipped (optional):', error.message);
    }
  } catch (error) {
    failures += 1;
    console.error('VERIFY ERROR', error);
  } finally {
    await browser.close();
    await new Promise((resolvePromise) => server.close(resolvePromise));
  }

  console.log(`\n${results.filter((item) => item.ok).length}/${results.length} checks passed.`);
  console.log(`Screenshots: ${SHOT_DIR}`);
  if (failures > 0) process.exitCode = 1;
}

await main();
