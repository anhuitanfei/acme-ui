import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-checkbox')
export class MCheckbox extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        position: relative;
      }
      button {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 0 16px;
        text-align: left;
      }
      :host(:not(:last-child)) button::after {
        content: '';
        position: absolute;
        left: 16px;
        right: 0;
        bottom: 0;
        height: 1px;
        background: var(--ui-color-separator);
      }
      .box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 6px;
        border: 1.5px solid var(--ui-color-label-3);
        background: var(--ui-color-grouped-surface);
        color: var(--ui-color-primary-on);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-press) var(--ui-ease-standard);
      }
      .box svg {
        width: 15px;
        height: 15px;
        stroke-dasharray: 26;
        stroke-dashoffset: 26;
        transition: stroke-dashoffset var(--ui-duration-base) var(--ui-ease-standard);
      }
      button[aria-checked='true'] .box {
        background: var(--ui-color-primary);
        border-color: var(--ui-color-primary);
      }
      button[aria-checked='true'] .box svg {
        stroke-dashoffset: 0;
      }
      button:active .box {
        transform: scale(0.92);
      }
      button:disabled {
        opacity: 0.4;
      }
      .label {
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() label = '';

  private toggle = () => {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.emit('m-change', { checked: this.checked });
  };

  override render() {
    return html`<button
      part="checkbox"
      type="button"
      role="checkbox"
      aria-checked=${this.checked ? 'true' : 'false'}
      ?disabled=${this.disabled}
      @click=${this.toggle}
    >
      <span class="box" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="m5 12.5 4.5 4.5L19 7"></path>
        </svg>
      </span>
      <span class="label">${this.label}</span>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-checkbox': MCheckbox;
  }
}
