import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { normalizeLocale } from '../i18n/index.js';

/**
 * `<ui-config-provider>` — scopes configuration for descendant components.
 *
 * Set `locale` to switch all user-visible strings without a page reload.
 * The element is layout-transparent (`display: contents`).
 *
 * @slot - Content that should inherit the configuration
 */
@customElement('ui-config-provider')
export class UiConfigProvider extends LitElement {
  static override styles = css`
    :host {
      display: contents;
    }
  `;

  /** BCP-47 locale tag. Supported: `zh-CN`, `en-US`. */
  @property({ reflect: true }) locale = '';

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('locale')) {
      const normalized = normalizeLocale(this.locale);
      if (normalized) {
        this.setAttribute('lang', normalized);
      } else {
        this.removeAttribute('lang');
      }
      this.dispatchEvent(
        new CustomEvent('ui-locale-change', {
          bubbles: true,
          composed: true,
          detail: { locale: normalized },
        }),
      );
    }
  }

  override render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ui-config-provider': UiConfigProvider;
  }
}
