import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-stepper')
export class MStepper extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        height: 34px;
        border: 1px solid var(--ui-color-border);
        border-radius: 9px;
        background: var(--ui-color-surface);
        transition: border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .stepper:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px var(--ui-color-focus-ring);
      }
      button {
        position: relative;
        display: grid;
        place-items: center;
        width: 44px;
        height: 100%;
        color: var(--ui-color-primary);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard),
          color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button::after {
        content: '';
        position: absolute;
        inset: -5px 0;
      }
      button:first-of-type {
        border-radius: 8px 0 0 8px;
      }
      button:last-of-type {
        border-radius: 0 8px 8px 0;
      }
      button:hover:not(:disabled) {
        background: var(--ui-color-fill-2);
      }
      button:active:not(:disabled) {
        background: var(--ui-color-fill-3);
        transform: scale(0.92);
      }
      button:disabled {
        color: var(--ui-color-label-4);
      }
      button svg {
        width: 14px;
        height: 14px;
      }
      .divider {
        width: 0.5px;
        height: 16px;
        background: var(--ui-color-separator);
      }
      input {
        width: 52px;
        height: 100%;
        border: 0;
        background: transparent;
        text-align: center;
        font-size: var(--ui-text-body);
        font-variant-numeric: tabular-nums;
        color: var(--ui-color-label);
        outline: none;
        -moz-appearance: textfield;
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::-webkit-outer-spin-button,
      input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      input:disabled {
        color: var(--ui-color-label-4);
      }
      :host([size='sm']) .stepper {
        height: 28px;
        border-radius: 7px;
      }
      :host([size='sm']) button {
        width: 36px;
      }
      :host([size='sm']) button::after {
        inset: -8px 0;
      }
      :host([size='sm']) input {
        width: 42px;
        font-size: var(--ui-text-footnote);
      }
      :host([disabled]) .stepper {
        background: var(--ui-color-surface-sunken);
      }
    `,
  ];

  @property({ type: Number }) value = 1;
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 99;
  @property({ type: Number }) step = 1;
  @property({ type: Number }) precision = 0;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: String, reflect: true }) size: 'md' | 'sm' = 'md';
  @property({ type: String, attribute: 'aria-label' }) label = 'Quantity';

  private clamp(next: number): number {
    const finite = Number.isFinite(next) ? next : this.min;
    const bounded = Math.min(this.max, Math.max(this.min, finite));
    return Number(bounded.toFixed(Math.max(0, Math.min(10, this.precision))));
  }

  private commit(next: number): void {
    if (this.disabled) return;
    const value = this.clamp(next);
    if (value === this.value) return;
    this.value = value;
    this.emit('d-change', { value });
  }

  private format(): string {
    return this.value.toFixed(Math.max(0, Math.min(10, this.precision)));
  }

  override render() {
    return html`
      <div class="stepper">
        <button
          type="button"
          aria-label="Decrease"
          ?disabled=${this.disabled || this.value <= this.min}
          @click=${() => this.commit(this.value - this.step)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
        </button>
        <span class="divider" aria-hidden="true"></span>
        <input
          type="text"
          inputmode="decimal"
          role="spinbutton"
          aria-label=${this.label}
          aria-valuemin=${this.min}
          aria-valuemax=${this.max}
          aria-valuenow=${this.value}
          .value=${this.format()}
          ?disabled=${this.disabled}
          @change=${(event: Event) => {
            const input = event.target as HTMLInputElement;
            const parsed = Number(input.value.replace(/[^\d.-]/g, ''));
            this.commit(parsed);
            input.value = this.format();
          }}
          @keydown=${(event: KeyboardEvent) => {
            if (event.key === 'ArrowUp') {
              event.preventDefault();
              this.commit(this.value + this.step);
            } else if (event.key === 'ArrowDown') {
              event.preventDefault();
              this.commit(this.value - this.step);
            }
          }}
        />
        <span class="divider" aria-hidden="true"></span>
        <button
          type="button"
          aria-label="Increase"
          ?disabled=${this.disabled || this.value >= this.max}
          @click=${() => this.commit(this.value + this.step)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
        </button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-stepper': MStepper;
  }
}
