import '@ui-kit/tokens/tokens.css';
import '@ui-kit/core';
import {
  DEFAULT_LOCALE,
  getLocale,
  getTheme,
  normalizeLocale,
  setLocale,
  setTheme,
  showToast,
  type Locale,
  type NavItem,
  type SelectOption,
  type TableColumn,
  type TableRow,
  type TabItem,
} from '@ui-kit/core';
import './demo.css';

type Copy = Record<string, string>;
type RadioItem = { value: string; label: string };

const copy: Record<Locale, Copy> = {
  'zh-CN': {
    'brand.tagline': 'Lit 3 · Web Components · 设计令牌 v2',
    'controls.language': '语言',
    'controls.theme': '主题',
    'controls.light': '浅色',
    'controls.dark': '深色',
    'controls.brand': '品牌',
    'hero.eyebrow': 'v2 · 柔和圆润 · 弹簧动效',
    'hero.title': '为多语言产品打造的响应式组件库',
    'hero.lede':
      '15 个可访问的 Web Components，跨 React、Vue 与原生 HTML 使用。暖调中性色、柔和多层阴影、令牌化动效，以及内置的 zh-CN / en-US 文案。',
    'hero.cta1': '浏览组件',
    'hero.cta2': '查看动效',
    'hero.stat1': '个组件',
    'hero.stat2': '种语言',
    'hero.stat3': '圆角与 4pt 节奏',
    'hero.stat4': '硬编码动画时长',
    'cq.kicker': '布局',
    'cq.title': '容器查询，而非设备查询',
    'cq.hint': '同一视口 · 宽列与固定 360px 窄列',
    'cq.wideLabel': '宽容器 · 表格 / 菜单 / 完整分页',
    'cq.narrowLabel': '窄容器 · 360px · 表格转卡片 + 紧凑分页',
    'cq.tabsWide': '宽容器 · 标签页',
    'cq.tabsNarrow': '窄容器 · 标签页横向滚动',
    'cq.panelOverview': '宽容器中的概览内容。',
    'cq.panelOverviewNarrow': '窄容器中的概览内容。',
    'cq.cardWide': '宽容器 · 卡片头部保持行内',
    'cq.cardNarrow': '窄容器 · 头部操作换行',
    'cq.cardTitle': '项目设置',
    'cq.cardBody': '卡片内容会根据容器宽度自适应。',
    'actions.share': '分享',
    'actions.save': '保存',
    'actions.cancel': '取消',
    'actions.send': '发送邀请',
    'components.kicker': '组件',
    'components.title': '组件画廊',
    'components.hint': '键盘可访问 · ARIA 完整 · 令牌主题',
    'gallery.button': '按钮',
    'gallery.input': '徽章与输入',
    'gallery.selection': '选择控件',
    'gallery.feedback': '提示与浮层',
    'gallery.dialog': '对话框',
    'gallery.pagination': '分页',
    'button.primary': '主要',
    'button.secondary': '次要',
    'button.ghost': '幽灵',
    'button.danger': '危险',
    'button.small': '小',
    'button.medium': '中',
    'button.large': '大',
    'button.loading': '加载',
    'button.disabled': '禁用',
    'button.newProject': '新建项目',
    'button.hover': '悬停或聚焦',
    'button.toast': '显示 Toast',
    'button.dialog': '打开对话框',
    'badge.primary': '主要',
    'badge.success': '成功',
    'badge.warning': '警告',
    'badge.danger': '危险',
    'badge.neutral': '中性',
    'badge.online': '在线',
    'input.email': '邮箱地址',
    'input.emailPlaceholder': 'you@example.com',
    'input.workEmail': '工作邮箱',
    'input.emailError': '请输入有效的邮箱地址。',
    'switch.notifications': '邮件通知',
    'switch.disabled': '已禁用',
    'checkbox.remember': '记住此设备',
    'checkbox.partial': '部分已选',
    'radio.plan': '套餐',
    'motion.kicker': '动效',
    'motion.title': '12 个微交互，全部使用令牌',
    'motion.hint': '快速 120 · 基础 200 · 慢速 320 · 更慢 480',
    'motion.press': '按压缩放',
    'motion.pressBody': '缩放至 0.97，松开回弹；键盘触发中心涟漪。',
    'motion.switch': '弹性开关',
    'motion.switchBody': '拖动跟踪，拇指使用 spring 曲线，轨道带渐变。',
    'motion.check': '勾选绘制',
    'motion.checkBody': '复选框与单选的描边通过 stroke-dashoffset 绘制。',
    'motion.indicator': '滑动指示器',
    'motion.indicatorBody': '标签页与分页共享同一个指示器，不瞬移。',
    'motion.replay': '重播动效',
    'motion.live': '点击重播：按钮弹跳 · 开关回弹 · 勾选绘制 · 中心涟漪',
    'locale.kicker': '多语言',
    'locale.title': '作用域语言与运行时切换',
    'locale.hint': '缺失条目回退 zh-CN，并在开发环境 console.warn',
    'viewport.kicker': '断点',
    'viewport.title': '视口级模式',
    'viewport.hint': 'Nav < 768px → 抽屉 · Dialog / Select ≤ 640px → 底部面板',
    'viewport.body':
      '将浏览器缩到 768px 以下，顶部导航变为汉堡抽屉；640px 以下对话框与选择器变为可下拉关闭的底部面板。这两类模式属于页面级布局，因此有意使用媒体查询而不是容器查询。',
    'dialog.title': '邀请成员',
    'dialog.body': '邀请成员加入工作区。对方会收到一封包含加入链接的邮件。',
    'dialog.email': '邮箱地址',
    'dialog.emailPlaceholder': 'teammate@example.com',
    'toast.heading': '已保存',
    'toast.message': '工作区设置已更新。',
    'tooltip.content': '悬停或键盘聚焦时显示提示。',
    'table.caption': '工作区成员',
    'table.name': '姓名',
    'table.role': '角色',
    'table.status': '状态',
    'table.lastActive': '最近活跃',
    'table.empty': '暂无数据',
    'table.team': '团队',
    'table.plan': '套餐',
    'provider.zh': '中文（zh-CN）',
    'provider.en': 'English（en-US）',
  },
  'en-US': {
    'brand.tagline': 'Lit 3 · Web Components · design tokens v2',
    'controls.language': 'Language',
    'controls.theme': 'Theme',
    'controls.light': 'Light',
    'controls.dark': 'Dark',
    'controls.brand': 'Brand',
    'hero.eyebrow': 'v2 · soft & rounded · spring motion',
    'hero.title': 'A responsive component kit built for multilingual products',
    'hero.lede':
      'Fifteen accessible Web Components for React, Vue and plain HTML. Warm neutrals, layered soft elevation, tokenized motion and built-in zh-CN / en-US copy.',
    'hero.cta1': 'Browse components',
    'hero.cta2': 'See motion',
    'hero.stat1': 'components',
    'hero.stat2': 'locales',
    'hero.stat3': 'radius + 4pt rhythm',
    'hero.stat4': 'hardcoded motion',
    'cq.kicker': 'Layout',
    'cq.title': 'Container queries, not device queries',
    'cq.hint': 'One viewport · wide column vs. fixed 360px column',
    'cq.wideLabel': 'Wide container · table / menu / full pager',
    'cq.narrowLabel': 'Narrow container · 360px · table cards + compact pager',
    'cq.tabsWide': 'Wide container · tabs',
    'cq.tabsNarrow': 'Narrow container · tabs scroll horizontally',
    'cq.panelOverview': 'Overview content inside the wide frame.',
    'cq.panelOverviewNarrow': 'Overview content inside the narrow frame.',
    'cq.cardWide': 'Wide container · header stays inline',
    'cq.cardNarrow': 'Narrow container · header actions wrap',
    'cq.cardTitle': 'Project settings',
    'cq.cardBody': 'Card content adapts to its container width.',
    'actions.share': 'Share',
    'actions.save': 'Save',
    'actions.cancel': 'Cancel',
    'actions.send': 'Send invite',
    'components.kicker': 'Components',
    'components.title': 'Component gallery',
    'components.hint': 'Keyboard accessible · ARIA wired · token themed',
    'gallery.button': 'Button',
    'gallery.input': 'Badge & input',
    'gallery.selection': 'Selection controls',
    'gallery.feedback': 'Tooltip & overlays',
    'gallery.dialog': 'Dialog',
    'gallery.pagination': 'Pagination',
    'button.primary': 'Primary',
    'button.secondary': 'Secondary',
    'button.ghost': 'Ghost',
    'button.danger': 'Danger',
    'button.small': 'Small',
    'button.medium': 'Medium',
    'button.large': 'Large',
    'button.loading': 'Loading',
    'button.disabled': 'Disabled',
    'button.newProject': 'New project',
    'button.hover': 'Hover or focus',
    'button.toast': 'Show toast',
    'button.dialog': 'Open dialog',
    'badge.primary': 'Primary',
    'badge.success': 'Success',
    'badge.warning': 'Warning',
    'badge.danger': 'Danger',
    'badge.neutral': 'Neutral',
    'badge.online': 'Online',
    'input.email': 'Email address',
    'input.emailPlaceholder': 'you@example.com',
    'input.workEmail': 'Work email',
    'input.emailError': 'Enter a valid email address.',
    'switch.notifications': 'Email notifications',
    'switch.disabled': 'Disabled',
    'checkbox.remember': 'Remember this device',
    'checkbox.partial': 'Some items selected',
    'radio.plan': 'Plan',
    'motion.kicker': 'Motion',
    'motion.title': 'Twelve micro-interactions, all tokenized',
    'motion.hint': 'fast 120 · base 200 · slow 320 · slower 480',
    'motion.press': 'Press scale',
    'motion.pressBody': 'Scale to 0.97 and spring back; keyboard presses ripple from the center.',
    'motion.switch': 'Elastic switch',
    'motion.switchBody': 'Drag tracking, a spring thumb and a gradient track.',
    'motion.check': 'Drawn check',
    'motion.checkBody': 'Checkbox and radio strokes draw with stroke-dashoffset.',
    'motion.indicator': 'Sliding indicator',
    'motion.indicatorBody': 'Tabs and pagination share one indicator that never teleports.',
    'motion.replay': 'Replay motion',
    'motion.live': 'Replay: button bounce · switch spring · check draw · center ripple',
    'locale.kicker': 'i18n',
    'locale.title': 'Scoped locales and runtime switching',
    'locale.hint': 'Missing keys fall back to zh-CN with a dev-only console.warn',
    'viewport.kicker': 'Breakpoints',
    'viewport.title': 'Viewport-level patterns',
    'viewport.hint': 'Nav < 768px → drawer · Dialog / Select ≤ 640px → bottom sheet',
    'viewport.body':
      'Below 768px the top navigation becomes a hamburger drawer; below 640px dialogs and selects become drag-to-close bottom sheets. These are page-level patterns, so they intentionally use media queries.',
    'dialog.title': 'Invite teammate',
    'dialog.body': 'Invite a teammate to the workspace. They receive an email with a join link.',
    'dialog.email': 'Email address',
    'dialog.emailPlaceholder': 'teammate@example.com',
    'toast.heading': 'Changes saved',
    'toast.message': 'Your workspace settings are up to date.',
    'tooltip.content': 'Tooltips appear on hover and keyboard focus.',
    'table.caption': 'Workspace members',
    'table.name': 'Name',
    'table.role': 'Role',
    'table.status': 'Status',
    'table.lastActive': 'Last active',
    'table.empty': 'No data',
    'table.team': 'Team',
    'table.plan': 'Plan',
    'provider.zh': '中文（zh-CN）',
    'provider.en': 'English (en-US)',
  },
};

const memberRows: Record<Locale, TableRow[]> = {
  'zh-CN': [
    { name: 'Ada Lovelace', role: '工程', status: '活跃', lastActive: '2 分钟前' },
    { name: 'Grace Hopper', role: '工程', status: '活跃', lastActive: '1 小时前' },
    { name: 'Alan Turing', role: '研究', status: '已邀请', lastActive: '昨天' },
    { name: 'Katherine Johnson', role: '数据', status: '离开', lastActive: '3 天前' },
  ],
  'en-US': [
    { name: 'Ada Lovelace', role: 'Engineering', status: 'Active', lastActive: '2 min ago' },
    { name: 'Grace Hopper', role: 'Engineering', status: 'Active', lastActive: '1 hour ago' },
    { name: 'Alan Turing', role: 'Research', status: 'Invited', lastActive: 'Yesterday' },
    { name: 'Katherine Johnson', role: 'Data', status: 'Away', lastActive: '3 days ago' },
  ],
};

const teamOptions: Record<Locale, SelectOption[]> = {
  'zh-CN': [
    { label: '工程', value: 'engineering' },
    { label: '设计', value: 'design' },
    { label: '产品', value: 'product' },
    { label: '市场', value: 'marketing' },
    { label: '销售（不可用）', value: 'sales', disabled: true },
  ],
  'en-US': [
    { label: 'Engineering', value: 'engineering' },
    { label: 'Design', value: 'design' },
    { label: 'Product', value: 'product' },
    { label: 'Marketing', value: 'marketing' },
    { label: 'Sales (unavailable)', value: 'sales', disabled: true },
  ],
};

const tabItems: Record<Locale, TabItem[]> = {
  'zh-CN': [
    { id: 'overview', label: '概览' },
    { id: 'activity', label: '活动', badge: 12 },
    { id: 'settings', label: '设置' },
    { id: 'members', label: '成员' },
    { id: 'billing', label: '账单' },
    { id: 'integrations', label: '集成' },
    { id: 'audit', label: '审计日志' },
  ],
  'en-US': [
    { id: 'overview', label: 'Overview' },
    { id: 'activity', label: 'Activity', badge: 12 },
    { id: 'settings', label: 'Settings' },
    { id: 'members', label: 'Members' },
    { id: 'billing', label: 'Billing' },
    { id: 'integrations', label: 'Integrations' },
    { id: 'audit', label: 'Audit log' },
  ],
};

const navItems: Record<Locale, NavItem[]> = {
  'zh-CN': [
    { id: 'dashboard', label: '仪表盘' },
    { id: 'components', label: '组件' },
    { id: 'tokens', label: '设计令牌' },
    { id: 'releases', label: '发布', badge: 3 },
    { id: 'settings', label: '设置', disabled: true },
  ],
  'en-US': [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'components', label: 'Components' },
    { id: 'tokens', label: 'Tokens' },
    { id: 'releases', label: 'Releases', badge: 3 },
    { id: 'settings', label: 'Settings', disabled: true },
  ],
};

const radioItems: Record<Locale, RadioItem[]> = {
  'zh-CN': [
    { value: 'starter', label: '入门' },
    { value: 'growth', label: '成长' },
    { value: 'scale', label: '规模' },
  ],
  'en-US': [
    { value: 'starter', label: 'Starter' },
    { value: 'growth', label: 'Growth' },
    { value: 'scale', label: 'Scale' },
  ],
};

const columnsFor = (locale: Locale): TableColumn[] => [
  { key: 'name', label: copy[locale]['table.name'] ?? 'Name' },
  { key: 'role', label: copy[locale]['table.role'] ?? 'Role' },
  { key: 'status', label: copy[locale]['table.status'] ?? 'Status' },
  { key: 'lastActive', label: copy[locale]['table.lastActive'] ?? 'Last active' },
];

const q = <T extends Element>(selector: string): T | null => document.querySelector<T>(selector);
const qa = <T extends Element>(selector: string): T[] => Array.from(document.querySelectorAll<T>(selector));

const assign = (element: Element | null, values: Record<string, unknown>): void => {
  if (element) Object.assign(element, values);
};

const currentLocale = (): Locale => normalizeLocale(document.documentElement.lang) ?? DEFAULT_LOCALE;

const applyText = (locale: Locale): void => {
  const dict = copy[locale];
  qa<HTMLElement>('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (key && dict[key] !== undefined) element.textContent = dict[key];
  });
  qa<HTMLElement>('[data-i18n-label]').forEach((element) => {
    const key = element.dataset.i18nLabel;
    if (!key || dict[key] === undefined) return;
    element.setAttribute('label', dict[key]);
    (element as HTMLElement & { label?: string }).label = dict[key];
  });
  qa<HTMLElement>('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (!key || dict[key] === undefined) return;
    element.setAttribute('placeholder', dict[key]);
    (element as HTMLElement & { placeholder?: string }).placeholder = dict[key];
  });
  qa<HTMLElement>('[data-i18n-error]').forEach((element) => {
    const key = element.dataset.i18nError;
    if (!key || dict[key] === undefined) return;
    (element as HTMLElement & { error?: string }).error = dict[key];
  });
  qa<HTMLElement>('[data-i18n-aria-label]').forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (!key || dict[key] === undefined) return;
    (element as HTMLElement & { ariaLabel?: string }).ariaLabel = dict[key];
  });
  qa<HTMLElement>('[data-i18n-heading]').forEach((element) => {
    const key = element.dataset.i18nHeading;
    if (!key || dict[key] === undefined) return;
    element.setAttribute('heading', dict[key]);
    (element as HTMLElement & { heading?: string }).heading = dict[key];
  });
  document.title = locale === 'zh-CN' ? 'Acme UI Kit · 高级感 · 响应式 · 多语言' : 'Acme UI Kit · premium · responsive · i18n';
};

const applyContent = (locale: Locale): void => {
  const dict = copy[locale];
  const columns = columnsFor(locale);
  const rows = memberRows[locale];

  qa<Element>('#wide-frame ui-table, #narrow-frame ui-table').forEach((table) => {
    assign(table, { columns, rows, caption: dict['table.caption'] });
  });
  qa<Element>('#wide-frame ui-select, #narrow-frame ui-select').forEach((select) => {
    assign(select, { label: dict['table.team'], options: teamOptions[locale] });
  });
  qa<Element>('ui-tabs').forEach((tabs) => {
    assign(tabs, { items: tabItems[locale] });
  });
  assign(q('ui-nav'), { items: navItems[locale] });
  assign(q('#radio-demo'), { items: radioItems[locale] });

  assign(q('#table-empty-zh'), {
    columns: [
      { key: 'name', label: copy['zh-CN']['table.name'] },
      { key: 'status', label: copy['zh-CN']['table.status'] },
    ],
    rows: [],
    caption: copy['zh-CN']['table.caption'],
  });
  assign(q('#table-empty-en'), {
    columns: [
      { key: 'name', label: copy['en-US']['table.name'] },
      { key: 'status', label: copy['en-US']['table.status'] },
    ],
    rows: [],
    caption: copy['en-US']['table.caption'],
  });
  assign(q('#select-provider-zh'), {
    label: copy['zh-CN']['table.team'],
    options: teamOptions['zh-CN'],
  });
  assign(q('#select-provider-en'), {
    label: copy['en-US']['table.team'],
    options: teamOptions['en-US'],
  });
  assign(q('#demo-tooltip'), { content: dict['tooltip.content'] });
};

const applyLanguage = (input: string): Locale => {
  const locale = setLocale(input);
  document.documentElement.lang = locale;
  document.documentElement.dataset.locale = locale;
  const select = q<HTMLSelectElement>('#locale-select');
  if (select) select.value = locale;
  applyText(locale);
  applyContent(locale);
  return locale;
};

let activeLocale = currentLocale();

for (const pagination of qa<Element>('ui-pagination')) {
  assign(pagination, { page: pagination.id?.includes('provider') ? 3 : 7, pageSize: 10, total: 240 });
  pagination.addEventListener('ui-change', (event) => {
    const detail = (event as CustomEvent<{ page: number }>).detail;
    (pagination as HTMLElement & { page: number }).page = detail.page;
  });
}

const nav = q('ui-nav');
if (nav) {
  nav.addEventListener('ui-navigate', (event) => {
    const detail = (event as CustomEvent<{ id: string }>).detail;
    (nav as HTMLElement & { value: string }).value = detail.id;
  });
  (nav as HTMLElement & { value: string }).value = 'dashboard';
}

applyLanguage(activeLocale);

declare global {
  interface Window {
    uiKitDemo?: { setLocale: (locale: string) => Locale; getLocale: () => Locale };
  }
}

window.uiKitDemo = { setLocale, getLocale };

const themeSelect = q<HTMLSelectElement>('#theme-select');
const brandSelect = q<HTMLSelectElement>('#brand-select');

const syncThemeControls = () => {
  const theme = getTheme();
  if (themeSelect) themeSelect.value = theme.mode;
  if (brandSelect) brandSelect.value = theme.brand;
};

themeSelect?.addEventListener('change', () => {
  setTheme({ mode: themeSelect.value === 'dark' ? 'dark' : 'light' });
});

brandSelect?.addEventListener('change', () => {
  setTheme({ brand: brandSelect.value });
});

const localeSelect = q<HTMLSelectElement>('#locale-select');
localeSelect?.addEventListener('change', () => {
  activeLocale = applyLanguage(localeSelect.value);
});

syncThemeControls();

const dialog = q<HTMLElement & { open: boolean }>('#demo-dialog');

q('#open-dialog')?.addEventListener('click', () => {
  if (dialog) dialog.open = true;
});

q('#dialog-cancel')?.addEventListener('click', () => {
  if (dialog) dialog.open = false;
});

q('#show-toast')?.addEventListener('click', () => {
  const dict = copy[activeLocale];
  showToast({
    variant: 'success',
    heading: dict['toast.heading'],
    message: dict['toast.message'],
    duration: 6000,
    closable: true,
  });
});

const replayMotion = (): void => {
  const button = q<HTMLElement>('#motion-button');
  const toggle = q<HTMLElement & { checked: boolean }>('#switch-demo');
  const check = q<HTMLElement & { checked: boolean }>('#checkbox-demo');
  if (button) {
    button.classList.remove('motion-bounce');
    void button.offsetWidth;
    button.classList.add('motion-bounce');
    button.addEventListener('animationend', () => button.classList.remove('motion-bounce'), { once: true });
  }
  if (toggle) toggle.checked = false;
  if (check) check.checked = false;
  window.setTimeout(() => {
    if (toggle) toggle.checked = true;
    if (check) check.checked = true;
    button?.click();
  }, 150);
};

q('#motion-replay')?.addEventListener('click', replayMotion);

window.addEventListener('ui-locale-change', () => {
  const locale = currentLocale();
  if (locale !== activeLocale) {
    activeLocale = locale;
    applyText(locale);
    applyContent(locale);
  }
});
