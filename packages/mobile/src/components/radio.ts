import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

@customElement('m-radio-group')
export class MRadioGroup extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .group {
        border-radius: 10px;
        background: var(--ui-color-grouped-surface);
        overflow: hidden;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 0 16px;
        text-align: left;
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .row:last-child {
        border-bottom: 0;
      }
      .row:has(.description) {
        padding-top: 7px;
        padding-bottom: 7px;
      }
      .row:active {
        background: color-mix(in srgb, var(--ui-color-label) 6%, var(--ui-color-grouped-surface));
      }
      .text {
        flex: 1;
      }
      .label {
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
      .description {
        display: block;
        margin-top: 1px;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: var(--ui-color-label-2);
      }
      .mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 50%;
        border: 1.5px solid var(--ui-color-label-3);
        transition: border-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--ui-color-primary);
        transform: scale(0);
        transition: transform var(--ui-duration-base) var(--ui-ease-spring);
      }
      .row[aria-checked='true'] .mark {
        border-color: var(--ui-color-primary);
      }
      .row[aria-checked='true'] .dot {
        transform: scale(1);
      }
    `,
  ];

  @property({ attribute: false }) options: RadioOption[] = [];
  @property() value = '';
  @property() label = '';

  private choose(value: string) {
    this.value = value;
    this.emit('m-change', { value });
  }

  override render() {
    return html`<div class="group" role="radiogroup" aria-label=${this.label || nothing}>
      ${this.options.map(
        (option) => html`<button
          class="row"
          type="button"
          role="radio"
          aria-checked=${option.value === this.value ? 'true' : 'false'}
          @click=${() => this.choose(option.value)}
        >
          <span class="text">
            <span class="label">${option.label}</span>
            ${option.description ? html`<span class="description">${option.description}</span>` : nothing}
          </span>
          <span class="mark" aria-hidden="true"><span class="dot"></span></span>
        </button>`,
      )}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-radio-group': MRadioGroup;
  }
}
