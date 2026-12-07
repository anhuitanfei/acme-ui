import { componentName } from './labels';
import { registry, byId, type RegistryEntry } from './registry';

export interface NavItem {
  path: string;
  label: string;
  zh: string;
  en: string;
  group: string;
}

export interface NavGroup {
  id: string;
  zh: string;
  en: string;
  items: NavItem[];
}

export const categoryOrder = [
  'essentials',
  'forms',
  'buttons',
  'frameworks',
  'navigation',
  'containers',
  'data',
  'charts',
  'ai',
] as const;

export type CategoryId = (typeof categoryOrder)[number];

export const categoryMeta: Record<string, { zh: string; en: string; blurbZh: string; blurbEn: string }> = {
  essentials: { zh: '常用', en: 'Essentials', blurbZh: '每天都会用到的选择与状态。', blurbEn: 'Everyday choices and states.' },
  forms: { zh: '表单', en: 'Forms', blurbZh: '收集、校验与提交信息的控件。', blurbEn: 'Collect, validate and submit information.' },
  buttons: { zh: '按钮', en: 'Buttons', blurbZh: '触发动作，并让层级一眼可辨。', blurbEn: 'Trigger actions with obvious hierarchy.' },
  frameworks: { zh: '框架', en: 'Frameworks', blurbZh: '页面外壳、导航栏与工作区结构。', blurbEn: 'Shells, bars and workspace structure.' },
  navigation: { zh: '导航', en: 'Navigation', blurbZh: '在层级、页面与步骤之间移动。', blurbEn: 'Move across hierarchy, pages and steps.' },
  containers: { zh: '容器', en: 'Containers', blurbZh: '承载临时内容与浮层交互。', blurbEn: 'Hold transient content and overlays.' },
  data: { zh: '数据展示', en: 'Data display', blurbZh: '把记录、指标与状态读成信息。', blurbEn: 'Turn records, metrics and states into information.' },
  charts: { zh: '图表', en: 'Charts', blurbZh: '原生 SVG，不引入第三方图表库。', blurbEn: 'Native SVG without a charting dependency.' },
  ai: { zh: 'AI', en: 'AI', blurbZh: '面向命令与智能检索的入口。', blurbEn: 'Entry points for commands and intelligent search.' },
};

const legacyCategory: Record<string, CategoryId> = {
  button: 'buttons',
  input: 'forms',
  select: 'forms',
  switch: 'essentials',
  checkbox: 'forms',
  radio: 'forms',
  segmented: 'buttons',
  table: 'data',
  dialog: 'containers',
  sheet: 'containers',
  toast: 'containers',
  tooltip: 'containers',
  tabs: 'navigation',
  pagination: 'navigation',
  badge: 'essentials',
  avatar: 'essentials',
  'search-field': 'forms',
  'command-palette': 'ai',
  'context-menu': 'buttons',
  sidebar: 'frameworks',
  toolbar: 'frameworks',
  'nav-bar': 'frameworks',
  'tab-bar': 'frameworks',
  'list-cell': 'data',
  'action-sheet': 'containers',
  'search-bar': 'forms',
  alert: 'essentials',
  'swipe-action': 'navigation',
};

export const categoryOf = (id: string): CategoryId => {
  const entry = byId(id);
  const category = entry?.category as CategoryId | undefined;
  return category && categoryOrder.includes(category) ? category : legacyCategory[id] ?? 'essentials';
};

const componentItem = (entry: RegistryEntry, group: string): NavItem => ({
  path: `/components/${entry.id}`,
  label: entry.name,
  zh: componentName(entry.id, entry.name, 'zh'),
  en: entry.name,
  group,
});

const group = (
  id: string,
  zh: string,
  en: string,
  items: Array<NavItem | null>,
): NavGroup => ({
  id,
  zh,
  en,
  items: items.filter((item): item is NavItem => Boolean(item)),
});

const entriesIn = (category: CategoryId): NavItem[] =>
  registry.filter((entry) => categoryOf(entry.id) === category).map((entry) => componentItem(entry, category));

export const navGroups: NavGroup[] = [
  group('start', '开始', 'Start', [
    { path: '/docs', label: 'Getting started', zh: '快速开始', en: 'Getting started', group: 'start' },
    { path: '/design', label: 'Design principles', zh: '设计原则', en: 'Design principles', group: 'start' },
    { path: '/components', label: 'All components', zh: '全部组件', en: 'All components', group: 'start' },
  ]),
  group('scenes', '场景', 'Scenes', [
    { path: '/scenes/forms', label: 'iOS form', zh: 'iOS 表单', en: 'iOS form', group: 'scenes' },
    { path: '/scenes/settings', label: 'Settings', zh: '设置页', en: 'Settings', group: 'scenes' },
    { path: '/scenes/list', label: 'List', zh: '列表', en: 'List', group: 'scenes' },
  ]),
  ...categoryOrder.map((category) => {
    const meta = categoryMeta[category];
    return group(category, meta.zh, meta.en, entriesIn(category));
  }),
];

export const entriesForCategory = (category: string): RegistryEntry[] =>
  registry.filter((entry) => categoryOf(entry.id) === category);
