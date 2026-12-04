import { useSyncExternalStore } from 'react';
import { getLocale, setLocale, type Locale } from '@ui-kit/core';

function subscribe(onChange: () => void): () => void {
  if (typeof document === 'undefined') return () => {};
  document.addEventListener('ui-locale-change', onChange);
  return () => document.removeEventListener('ui-locale-change', onChange);
}

/** Subscribe to the global locale used by `ui-*` components. */
export function useLocale(): [Locale, (locale: string) => Locale] {
  const locale = useSyncExternalStore(subscribe, getLocale, getLocale);
  return [locale, setLocale];
}
