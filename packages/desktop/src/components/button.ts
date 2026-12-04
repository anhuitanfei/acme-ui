import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger';
export type ButtonSize = 'sm' | 'md';

@customElement('d-button')
export class DButton extends DesktopElement {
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
        gap: var(--ui-space-2);
        width: 100%;
        height: var(--ui-layout-desktop-control);
        padding: 0 14px;
        border-radius: var(--ui-radius-control);
        border: 1px solid transparent;
        font-size: 13px;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        user-select: none;
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-press) var(--ui-ease-standard);
      }
      :host([size='sm']) button {
        height: 28px;
        padding: 0 11px;
        font-size: 12px;
      }
      button:active:not(:disabled) {
        transform: scale(0.98);
      }
      .primary {
        background: linear-gradient(135deg, var(--ui-color-primary) 0%, var(--ui-color-accent-violet) 100%);
        color: var(--ui-color-primary-on);
        box-shadow: 0 1px 2px rgb(0 0 0 / 0.08), 0 6px 16px -10px var(--ui-color-primary);
      }
      .primary:hover:not(:disabled) {
        background: linear-gradient(135deg, var(--ui-color-primary-hover) 0%, var(--ui-color-accent-violet) 100%);
      }
      .primary:active:not(:disabled) {
        background: linear-gradient(135deg, var(--ui-color-primary-active) 0%, var(--ui-color-accent-violet) 100%);
      }
      .secondary {
        background: var(--ui-color-surface);
        border-color: var(--ui-color-border);
        color: var(--ui-color-text);
        box-shadow: var(--ui-shadow-1);
      }
      .secondary:hover:not(:disabled) {
        background: var(--ui-color-surface-muted);
      }
      .tertiary {
        background: transparent;
        color: var(--ui-color-text);
      }
      .tertiary:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
      }
      .danger {
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
      }
      .danger:hover:not(:disabled) {
        background: var(--ui-color-danger-hover);
      }
      button:disabled {
        opacity: 0.42;
        transition: none;
      }
      button:focus-visible {
        box-shadow: 0 0 0 4px var(--ui-color-focus-ring);
      }
      .spinner {
        width: 14px;
        height: 14px;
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
      ::slotted(svg) {
        width: 15px;
        height: 15px;
      }
    `,
  ];

  @property({ reflect: true }) variant: ButtonVariant = 'secondary';
  @property({ reflect: true }) size: ButtonSize = 'md';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) block = false;
  @property({ type: Boolean, reflect: true }) loading = false;

  override render() {
    return html`
      <button
        part="button"
        class=${this.variant}
        ?disabled=${this.disabled || this.loading}
        type="button"
        aria-busy=${this.loading ? 'true' : 'false'}
      >
        ${this.loading ? html`<span class="spinner" aria-hidden="true"></span>` : html`<slot name="icon"></slot>`}
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-button': DButton;
  }
}
