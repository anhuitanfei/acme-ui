import { css, html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, checkMark, sharedStyles } from '../internal/base.js';

@customElement('d-checkbox')
export class DCheckbox extends DesktopElement {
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
        gap: 10px;
        padding: 2px 0;
        text-align: left;
      }
      .box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        flex: none;
        border-radius: 5px;
        border: 1.5px solid var(--ui-color-border-strong);
        background: var(--ui-color-surface);
        color: var(--ui-color-primary-on);
        transition:
          background-color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-press) var(--ui-ease-standard);
      }
      .box svg {
        width: 13px;
        height: 13px;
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
        transform: scale(0.94);
      }
      button:disabled {
        opacity: 0.42;
      }
      .label {
        font-size: var(--ui-text-body-dense);
        color: var(--ui-color-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .box svg {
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
        part="checkbox"
        type="button"
        role="checkbox"
        aria-checked=${this.checked ? 'true' : 'false'}
        ?disabled=${this.disabled}
        @click=${this.toggle}
      >
        <span class="box" aria-hidden="true">${unsafeSVG(checkMark)}</span>
        ${this.label ? html`<span class="label">${this.label}</span>` : ''}
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-checkbox': DCheckbox;
  }
}
