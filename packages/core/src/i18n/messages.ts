export type Locale = 'zh-CN' | 'en-US';

export const SUPPORTED_LOCALES: readonly Locale[] = ['zh-CN', 'en-US'];
export const DEFAULT_LOCALE: Locale = 'zh-CN';

const zhCN = {
  'common.close': '关闭',
  'common.clear': '清空',
  'common.loading': '加载中',
  'common.cancel': '取消',
  'common.confirm': '确定',
  'common.more': '更多',
  'common.required': '必填',
  'button.loading': '加载中',
  'input.clear': '清空输入',
  'select.placeholder': '请选择',
  'select.empty': '暂无选项',
  'select.open': '展开选项',
  'select.close': '收起选项',
  'select.clear': '清除选择',
  'dialog.close': '关闭对话框',
  'table.empty': '暂无数据',
  'pagination.label': '分页',
  'pagination.previous': '上一页',
  'pagination.next': '下一页',
  'pagination.page': '第 {page} 页',
  'pagination.summary': '第 {page} 页 / 共 {pages} 页',
  'pagination.perPage': '每页条数',
  'pagination.more': '更多页',
  'toast.close': '关闭通知',
  'toast.region': '通知',
  'tabs.label': '标签页',
  'tabs.previous': '向左滚动',
  'tabs.next': '向右滚动',
  'nav.label': '主导航',
  'nav.openMenu': '打开菜单',
  'nav.closeMenu': '关闭菜单',
  'nav.skip': '跳到主要内容',
  'switch.label': '开关',
  'switch.on': '已开启',
  'switch.off': '已关闭',
  'checkbox.label': '复选框',
  'radio.label': '单选组',
} as const;

type MessageShape = typeof zhCN;
export type MessageKey = keyof MessageShape;
export type MessageVars = Record<string, string | number>;

const enUS: Record<MessageKey, string> = {
  'common.close': 'Close',
  'common.clear': 'Clear',
  'common.loading': 'Loading',
  'common.cancel': 'Cancel',
  'common.confirm': 'Confirm',
  'common.more': 'More',
  'common.required': 'Required',
  'button.loading': 'Loading',
  'input.clear': 'Clear input',
  'select.placeholder': 'Select an option',
  'select.empty': 'No options',
  'select.open': 'Open options',
  'select.close': 'Close options',
  'select.clear': 'Clear selection',
  'dialog.close': 'Close dialog',
  'table.empty': 'No data',
  'pagination.label': 'Pagination',
  'pagination.previous': 'Previous page',
  'pagination.next': 'Next page',
  'pagination.page': 'Page {page}',
  'pagination.summary': 'Page {page} of {pages}',
  'pagination.perPage': 'Items per page',
  'pagination.more': 'More pages',
  'toast.close': 'Close notification',
  'toast.region': 'Notifications',
  'tabs.label': 'Tabs',
  'tabs.previous': 'Scroll tabs left',
  'tabs.next': 'Scroll tabs right',
  'nav.label': 'Main navigation',
  'nav.openMenu': 'Open menu',
  'nav.closeMenu': 'Close menu',
  'nav.skip': 'Skip to main content',
  'switch.label': 'Switch',
  'switch.on': 'On',
  'switch.off': 'Off',
  'checkbox.label': 'Checkbox',
  'radio.label': 'Radio group',
};

export const messages: Record<Locale, Record<MessageKey, string>> = {
  'zh-CN': zhCN,
  'en-US': enUS,
};

export function normalizeLocale(input: string | null | undefined): Locale | null {
  if (!input) return null;
  const value = input.trim().toLowerCase();
  if (!value) return null;
  if (value === 'zh' || value.startsWith('zh-')) return 'zh-CN';
  if (value === 'en' || value.startsWith('en-')) return 'en-US';
  return SUPPORTED_LOCALES.includes(value as Locale) ? (value as Locale) : null;
}
