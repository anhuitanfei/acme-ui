import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

export type MobileButtonVariant = 'primary' | 'tinted' | 'plain' | 'gray' | 'danger';

@customElement('m-button')
export class MButton extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        vertical-align: middle;
      }
      :host([block]) {
        display: block;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        height: 44px;
        padding: 0 20px;
        border-radius: var(--ui-radius-control-lg);
        font-size: var(--ui-text-body);
        font-weight: 500;
        line-height: 1;
        letter-spacing: var(--ui-tracking-body);
        white-space: nowrap;
        transition:
          background-color var(--ui-duration-press) var(--ui-ease-standard),
          opacity var(--ui-duration-press) var(--ui-ease-standard),
          transform var(--ui-duration-press) var(--ui-ease-standard);
      }
      :host([size='lg']) button {
        height: 50px;
      }
      button:active:not(:disabled) {
        transform: scale(0.98);
        opacity: 0.86;
      }
      button:disabled {
        opacity: 0.35;
        transition: none;
      }
      .primary {
        background: linear-gradient(135deg, var(--ui-color-primary-hover), var(--ui-color-primary));
        color: var(--ui-color-primary-on);
        box-shadow: 0 2px 10px var(--ui-color-focus-ring);
      }
      .tinted {
        background: color-mix(in srgb, var(--ui-color-primary) 11%, transparent);
        color: var(--ui-color-primary);
      }
      .plain {
        background: transparent;
        color: var(--ui-color-primary);
      }
      .gray {
        background: var(--ui-color-fill-3);
        color: var(--ui-color-label);
      }
      .danger {
        background: color-mix(in srgb, var(--ui-color-system-red) 10%, transparent);
        color: var(--ui-color-system-red);
      }
      .spinner {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 1.5px solid currentColor;
        border-right-color: transparent;
        animation: spin 0.7s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ];

  @property({ reflect: true }) variant: MobileButtonVariant = 'tinted';
  @property({ reflect: true }) size: 'md' | 'lg' = 'md';
  @property({ type: Boolean, reflect: true }) block = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) loading = false;

  override render() {
    return html`<button
      part="button"
      class=${this.variant}
      type="button"
      ?disabled=${this.disabled || this.loading}
      aria-busy=${this.loading ? 'true' : 'false'}
    >
      ${this.loading ? html`<span class="spinner" aria-hidden="true"></span>` : html`<slot name="icon"></slot>`}
      <slot></slot>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-button': MButton;
  }
}
