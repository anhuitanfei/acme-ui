import { LitElement } from 'lit';
import {
  resolveLocale,
  subscribeLocale,
  translate,
  type Locale,
  type MessageKey,
  type MessageVars,
} from '../i18n/index.js';

/**
 * Base class for every `ui-*` element. Re-renders on locale changes and resolves
 * the effective locale from the nearest `<ui-config-provider locale="…">`.
 */
export class UiElement extends LitElement {
  #unsubscribe?: () => void;
  readonly #onLocaleEvent = () => this.requestUpdate();

  override connectedCallback(): void {
    super.connectedCallback();
    this.#unsubscribe ??= subscribeLocale(() => this.requestUpdate());
    if (typeof document !== 'undefined') {
      document.addEventListener('ui-locale-change', this.#onLocaleEvent);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#unsubscribe?.();
    this.#unsubscribe = undefined;
    if (typeof document !== 'undefined') {
      document.removeEventListener('ui-locale-change', this.#onLocaleEvent);
    }
  }

  /** Effective locale for this element. */
  get locale(): Locale {
    return resolveLocale(this);
  }

  protected t(key: MessageKey, vars?: MessageVars): string {
    return translate(this.locale, key, vars);
  }
}
