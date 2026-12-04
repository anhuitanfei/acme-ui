import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-slider')
export class MSlider extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        --m-slider-pct: 0%;
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: 4px;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-label);
      }
      .value {
        color: var(--ui-color-label-2);
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        font-variant-numeric: tabular-nums;
      }
      .wrap {
        display: flex;
        align-items: center;
        min-height: 44px;
      }
      input {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 44px;
        margin: 0;
        background: transparent;
      }
      input:disabled {
        opacity: 0.45;
      }
      input::-webkit-slider-runnable-track {
        height: 6px;
        border-radius: var(--ui-radius-full);
        background: linear-gradient(
          to right,
          var(--ui-color-primary) 0%,
          var(--ui-color-primary) var(--m-slider-pct),
          color-mix(in srgb, var(--ui-color-label) 10%, transparent) var(--m-slider-pct),
          color-mix(in srgb, var(--ui-color-label) 10%, transparent) 100%
        );
      }
      input::-moz-range-track {
        height: 6px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-label) 10%, transparent);
      }
      input::-moz-range-progress {
        height: 6px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-primary);
      }
      input::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 26px;
        height: 26px;
        margin-top: -10px;
        border-radius: 50%;
        background: var(--ui-color-surface);
        border: 0.5px solid var(--ui-color-border-strong);
        box-shadow: 0 1px 4px rgb(0 0 0 / 0.16);
        transition: transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      input::-moz-range-thumb {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: var(--ui-color-surface);
        border: 0.5px solid var(--ui-color-border-strong);
        box-shadow: 0 1px 4px rgb(0 0 0 / 0.16);
      }
      input:active::-webkit-slider-thumb {
        transform: scale(0.94);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input:focus-visible::-webkit-slider-thumb {
        box-shadow:
          0 0 0 2px var(--ui-color-primary),
          0 0 0 6px var(--ui-color-focus-ring);
      }
    `,
  ];

  @property({ type: Number }) value = 50;
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() label = '';
  @property({ type: Boolean, reflect: true, attribute: 'show-value' }) showValue = false;
  @property() unit = '%';

  private percent(): number {
    return this.max === this.min ? 0 : ((this.value - this.min) / (this.max - this.min)) * 100;
  }

  override render() {
    return html`
      <div style=${`--m-slider-pct:${this.percent()}%`} part="slider">
        ${this.label || this.showValue
          ? html`<div class="head">
              <span>${this.label}</span>
              ${this.showValue ? html`<span class="value">${this.value}${this.unit}</span>` : ''}
            </div>`
          : ''}
        <div class="wrap">
          <input
            type="range"
            min=${this.min}
            max=${this.max}
            step=${this.step}
            .value=${String(this.value)}
            ?disabled=${this.disabled}
            aria-label=${this.label || 'Slider'}
            @input=${(event: Event) => {
              this.value = Number((event.target as HTMLInputElement).value);
              this.emit('m-input', { value: this.value });
              this.emit('m-change', { value: this.value });
            }}
          />
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-slider': MSlider;
  }
}
