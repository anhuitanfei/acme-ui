export * from './components.js';
export { createVueComponent, type VueComponentConfig, type VuePropKind } from './create-component.js';
export { useLocale } from './locale.js';
export {
  getLocale,
  setLocale,
  translate,
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  type Locale,
  type MessageKey,
  showToast,
  setTheme,
  getTheme,
  toggleTheme,
  type ToastOptions,
  type ThemeMode,
  type ThemeOptions,
  type ResolvedTheme,
} from '@ui-kit/core';
