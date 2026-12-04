import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  messages,
  normalizeLocale,
  type Locale,
  type MessageKey,
  type MessageVars,
} from './messages.js';

export { DEFAULT_LOCALE, SUPPORTED_LOCALES, normalizeLocale };
export type { Locale, MessageKey, MessageVars };

let currentLocale: Locale = DEFAULT_LOCALE;
const listeners = new Set<() => void>();
const warnedKeys = new Set<string>();

const isDev = (): boolean => {
  const meta = import.meta as ImportMeta & { env?: { DEV?: boolean } };
  return meta.env?.DEV !== false;
};

export function getLocale(): Locale {
  return currentLocale;
}

export function setLocale(locale: string): Locale {
  const normalized = normalizeLocale(locale);
  if (!normalized) {
    if (isDev()) console.warn(`[ui-kit] Unsupported locale "${locale}". Falling back to ${DEFAULT_LOCALE}.`);
    return currentLocale;
  }
  if (normalized === currentLocale) return currentLocale;
  currentLocale = normalized;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized;
  }
  listeners.forEach((listener) => listener());
  if (typeof document !== 'undefined') {
    document.dispatchEvent(new CustomEvent('ui-locale-change', { detail: { locale: normalized } }));
  }
  return currentLocale;
}

export function subscribeLocale(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function resolveLocale(element: Element | null | undefined): Locale {
  const provider = element?.closest?.('ui-config-provider[locale]') as HTMLElement | null;
  const normalized = normalizeLocale(provider?.getAttribute('locale'));
  return normalized ?? currentLocale;
}

export function translate(locale: Locale, key: MessageKey, vars?: MessageVars): string {
  const catalog = messages[locale] ?? messages[DEFAULT_LOCALE];
  let template: string | undefined = catalog[key];
  if (template === undefined) {
    template = messages[DEFAULT_LOCALE][key];
    if (isDev() && !warnedKeys.has(key)) {
      warnedKeys.add(key);
      console.warn(`[ui-kit] Missing "${locale}" translation for "${key}"; using ${DEFAULT_LOCALE}.`);
    }
  }
  if (template === undefined) return key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

export function t(key: MessageKey, vars?: MessageVars, element?: Element | null): string {
  return translate(resolveLocale(element), key, vars);
}
