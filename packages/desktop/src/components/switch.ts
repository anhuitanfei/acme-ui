import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-switch')
export class DSwitch extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        vertical-align: middle;
      }
      button {
        display: inline-flex;
        align-items: center;
        gap: var(--ui-space-2);
        padding: 0;
      }
      .track {
        position: relative;
        width: 38px;
        height: 22px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-border-strong);
        transition: background-color var(--ui-duration-base) var(--ui-ease-standard);
      }
      .knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 3px rgb(0 0 0 / 0.18);
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      button[aria-checked='true'] .track {
        background: var(--ui-color-primary);
      }
      button[aria-checked='true'] .knob {
        transform: translateX(16px);
      }
      button:active .knob {
        transform: scale(0.94);
      }
      button[aria-checked='true']:active .knob {
        transform: translateX(16px) scale(0.94);
      }
      button:disabled {
        opacity: 0.4;
      }
      .label {
        font-size: var(--ui-text-body-dense);
        color: var(--ui-color-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .knob {
          transition: none;
        }
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() label = '';

  private toggle = () => {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.emit('d-change', { checked: this.checked });
  };

  override render() {
    return html`
      <button
        part="switch"
        type="button"
        role="switch"
        aria-checked=${this.checked ? 'true' : 'false'}
        ?disabled=${this.disabled}
        @click=${this.toggle}
        style=${this.label ? '' : 'gap:0'}
      >
        <span class="track" aria-hidden="true"><span class="knob"></span></span>
        ${this.label ? html`<span class="label">${this.label}</span>` : ''}
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-switch': DSwitch;
  }
}
