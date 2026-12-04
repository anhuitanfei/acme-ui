import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-slider')
export class DSlider extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        --d-slider-pct: 0%;
      }
      .head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
        margin-bottom: 6px;
        font-size: 12px;
        line-height: 17px;
        color: var(--ui-color-text-muted);
      }
      .value {
        color: var(--ui-color-text);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
      .wrap {
        position: relative;
        display: flex;
        align-items: center;
        height: 32px;
      }
      input {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 32px;
        margin: 0;
        background: transparent;
        cursor: pointer;
      }
      input:disabled {
        cursor: default;
        opacity: 0.45;
      }
      input::-webkit-slider-runnable-track {
        height: 4px;
        border-radius: var(--ui-radius-full);
        background: linear-gradient(
          to right,
          var(--ui-color-primary) 0%,
          var(--ui-color-primary) var(--d-slider-pct),
          color-mix(in srgb, var(--ui-color-text) 9%, transparent) var(--d-slider-pct),
          color-mix(in srgb, var(--ui-color-text) 9%, transparent) 100%
        );
      }
      input::-moz-range-track {
        height: 4px;
        border-radius: var(--ui-radius-full);
        background: color-mix(in srgb, var(--ui-color-text) 9%, transparent);
      }
      input::-moz-range-progress {
        height: 4px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-primary);
      }
      input::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 16px;
        height: 16px;
        margin-top: -6px;
        border-radius: 50%;
        background: var(--ui-color-surface);
        border: 1px solid var(--ui-color-border-strong);
        box-shadow: var(--ui-shadow-1);
        transition:
          transform var(--ui-duration-hover) var(--ui-ease-standard),
          box-shadow var(--ui-duration-hover) var(--ui-ease-standard);
      }
      input::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--ui-color-surface);
        border: 1px solid var(--ui-color-border-strong);
        box-shadow: var(--ui-shadow-1);
      }
      input:hover::-webkit-slider-thumb {
        transform: scale(1.08);
      }
      input:active::-webkit-slider-thumb {
        transform: scale(0.96);
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input:focus-visible::-webkit-slider-thumb {
        box-shadow:
          0 0 0 2px var(--ui-color-primary),
          0 0 0 5px var(--ui-color-focus-ring);
      }
      .ticks {
        display: flex;
        justify-content: space-between;
        margin-top: -2px;
        font-size: 10px;
        line-height: 14px;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
    `,
  ];

  @property({ type: Number }) value = 40;
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property() label = '';
  @property({ type: Boolean, reflect: true, attribute: 'show-value' }) showValue = false;
  @property() unit = '';
  @property({ type: Boolean, reflect: true }) ticks = false;

  private percent(): number {
    if (this.max === this.min) return 0;
    return ((this.value - this.min) / (this.max - this.min)) * 100;
  }

  private applyValue(next: string) {
    this.value = Number(next);
    this.emit('d-input', { value: this.value });
    this.emit('d-change', { value: this.value });
  }

  override render() {
    return html`
      <div part="slider" style=${`--d-slider-pct:${this.percent()}%`}>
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
            aria-valuetext=${`${this.value}${this.unit}`}
            @input=${(event: Event) => this.applyValue((event.target as HTMLInputElement).value)}
          />
        </div>
        ${this.ticks
          ? html`<div class="ticks"><span>${this.min}</span><span>${Math.round((this.min + this.max) / 2)}</span><span>${this.max}</span></div>`
          : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-slider': DSlider;
  }
}
