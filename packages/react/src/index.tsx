export * from './components.js';
export * from './create-component.js';
export { useLocale } from './locale.js';
export {
  getLocale,
  setLocale,
  translate,
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  type Locale,
  type MessageKey,
} from '@ui-kit/core';
export { showToast, setTheme, getTheme, toggleTheme } from '@ui-kit/core';
export type { ThemeMode, ThemeOptions } from '@ui-kit/core';
