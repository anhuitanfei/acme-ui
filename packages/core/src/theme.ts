export type ThemeMode = 'light' | 'dark';

export interface ThemeOptions {
  mode?: ThemeMode;
  brand?: string;
}

export interface ResolvedTheme {
  mode: ThemeMode;
  brand: string;
}

function resolveTarget(target?: HTMLElement): HTMLElement | null {
  if (target) return target;
  if (typeof document === 'undefined') return null;
  return document.documentElement;
}

/** Applies theme attributes consumed by `@ui-kit/tokens/tokens.css`. */
export function setTheme(options: ThemeOptions, target?: HTMLElement): void {
  const element = resolveTarget(target);
  if (!element) return;
  if (options.mode) element.setAttribute('data-theme', options.mode);
  if (options.brand) element.setAttribute('data-brand', options.brand);
}

/** Reads the current theme attributes with sensible defaults. */
export function getTheme(target?: HTMLElement): ResolvedTheme {
  const element = resolveTarget(target);
  return {
    mode: element?.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
    brand: element?.getAttribute('data-brand') ?? 'blue',
  };
}

/** Flips light/dark on the target (document root by default). */
export function toggleTheme(target?: HTMLElement): ResolvedTheme {
  const element = resolveTarget(target);
  if (!element) return { mode: 'light', brand: 'blue' };
  const current = getTheme(element);
  const mode: ThemeMode = current.mode === 'dark' ? 'light' : 'dark';
  element.setAttribute('data-theme', mode);
  return { ...current, mode };
}
