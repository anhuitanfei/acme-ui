import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-switch')
export class MSwitch extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      :host([disabled]) {
        opacity: 0.4;
        pointer-events: none;
      }
      .control {
        position: relative;
        display: inline-flex;
        align-items: center;
        width: 51px;
        height: 44px;
        padding: 0;
        flex: none;
      }
      .track {
        position: relative;
        width: 51px;
        height: 31px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-switch-off);
        transition: background-color var(--ui-duration-base) var(--ui-ease-standard);
      }
      .control[aria-checked='true'] .track {
        background: linear-gradient(135deg, var(--ui-color-primary-hover), var(--ui-color-primary));
        box-shadow: 0 2px 8px var(--ui-color-focus-ring);
      }
      .knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 27px;
        height: 27px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 3px 8px rgb(0 0 0 / 0.18), 0 0 0 0.5px rgb(0 0 0 / 0.04);
        transition:
          transform var(--ui-duration-base) var(--ui-ease-standard),
          width var(--ui-duration-base) var(--ui-ease-standard);
      }
      .control[aria-checked='true'] .knob {
        transform: translateX(20px);
      }
      .control:active .knob {
        width: 29px;
      }
      .control[aria-checked='true']:active .knob {
        transform: translateX(18px);
      }
      button:disabled {
        opacity: 0.4;
      }
      @media (prefers-reduced-motion: reduce) {
        .track,
        .knob {
          transition: none;
        }
        .control:active .knob {
          width: 27px;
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
    this.emit('m-change', { checked: this.checked });
  };

  override render() {
    return html`<button
      class="control"
      part="switch"
      type="button"
      role="switch"
      aria-checked=${this.checked ? 'true' : 'false'}
      aria-label=${this.label || 'Switch'}
      ?disabled=${this.disabled}
      @click=${this.toggle}
    >
      <span class="track" part="track">
        <span class="knob" aria-hidden="true"></span>
      </span>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-switch': MSwitch;
  }
}
