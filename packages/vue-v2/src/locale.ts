import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue';
import { getLocale, setLocale, type Locale } from '@ui-kit/core';

/** Reactive wrapper around the global `ui-*` locale. */
export function useLocale(): { locale: Ref<Locale>; setLocale: (locale: string) => Locale } {
  const locale = ref<Locale>(getLocale());
  const sync = () => {
    locale.value = getLocale();
  };
  onMounted(() => {
    document.addEventListener('ui-locale-change', sync);
    sync();
  });
  onBeforeUnmount(() => {
    document.removeEventListener('ui-locale-change', sync);
  });
  return { locale, setLocale };
}
