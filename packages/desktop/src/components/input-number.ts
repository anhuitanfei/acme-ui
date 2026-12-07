import { css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-input-number')
export class DInputNumber extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        min-width: 0;
      }
      .label {
        display: flex;
        justify-content: space-between;
        gap: var(--ui-space-2);
        margin-bottom: 6px;
        font-size: var(--ui-text-caption);
        line-height: var(--ui-leading-caption);
        font-weight: 500;
        color: var(--ui-color-text-muted);
      }
      .field {
        display: inline-flex;
        align-items: center;
        height: var(--ui-layout-desktop-control);
        border: 1px solid var(--ui-color-border);
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface);
        overflow: hidden;
        transition:
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      .field:hover {
        border-color: var(--ui-color-border-strong);
      }
      .field:focus-within {
        border-color: var(--ui-color-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-primary) 14%, transparent);
      }
      :host([invalid]) .field {
        border-color: var(--ui-color-danger);
      }
      :host([invalid]) .field:focus-within {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--ui-color-danger) 14%, transparent);
      }
      :host([disabled]) .field {
        background: var(--ui-color-surface-muted);
        opacity: 0.6;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 100%;
        flex: none;
        color: var(--ui-color-text-muted);
        transition: background-color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 5%, transparent);
        color: var(--ui-color-text);
      }
      button:active:not(:disabled) {
        background: color-mix(in srgb, var(--ui-color-text) 9%, transparent);
      }
      button:disabled {
        color: var(--ui-color-text-subtle);
        opacity: 0.45;
      }
      input {
        width: 58px;
        height: 100%;
        border: 0;
        border-left: 1px solid var(--ui-color-border-subtle);
        border-right: 1px solid var(--ui-color-border-subtle);
        padding: 0 6px;
        background: transparent;
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        text-align: center;
        outline: none;
      }
      input:focus-visible {
        outline: none;
        box-shadow: none;
      }
      input::-webkit-outer-spin-button,
      input::-webkit-inner-spin-button {
        appearance: none;
        margin: 0;
      }
      .unit {
        padding: 0 8px 0 6px;
        font-size: 12px;
        color: var(--ui-color-text-subtle);
      }
      .hint {
        margin-top: 6px;
        font-size: var(--ui-text-caption);
        color: var(--ui-color-text-subtle);
      }
      :host([invalid]) .hint {
        color: var(--ui-color-danger);
      }
    `,
  ];

  @property() label = '';
  @property({ type: Number }) value = 0;
  @property({ type: Number }) min = -Infinity;
  @property({ type: Number }) max = Infinity;
  @property({ type: Number }) step = 1;
  @property({ type: Number }) precision = 0;
  @property() unit = '';
  @property() hint = '';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) invalid = false;

  @state() private draft = '';

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('value')) this.draft = this.format(this.value);
  }

  private format(value: number): string {
    return Number.isFinite(value) ? value.toFixed(Math.max(0, this.precision)) : '';
  }

  private clamp(value: number): number {
    const bounded = Math.min(this.max, Math.max(this.min, value));
    const factor = 10 ** Math.max(0, this.precision);
    return Math.round(bounded * factor) / factor;
  }

  private commit(next: number, silent = false) {
    const value = this.clamp(next);
    this.value = value;
    this.draft = this.format(value);
    if (!silent) this.emit('d-change', { value });
  }

  private stepBy(delta: number) {
    if (this.disabled) return;
    this.commit((Number(this.draft) || 0) + delta * this.step);
  }

  private onInput = (event: Event) => {
    this.draft = (event.target as HTMLInputElement).value;
    this.emit('d-input', { value: Number(this.draft) });
  };

  private onBlur = () => {
    if (this.draft.trim() === '') {
      this.commit(0);
      return;
    }
    const parsed = Number(this.draft);
    this.commit(Number.isFinite(parsed) ? parsed : this.value);
  };

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.stepBy(1);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.stepBy(-1);
    } else if (event.key === 'PageUp') {
      event.preventDefault();
      this.stepBy(10);
    } else if (event.key === 'PageDown') {
      event.preventDefault();
      this.stepBy(-10);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.commit(this.min === -Infinity ? 0 : this.min);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.commit(this.max === Infinity ? 0 : this.max);
    } else if (event.key === 'Enter') {
      this.onBlur();
    }
  };

  override render() {
    const atMin = this.value <= this.min;
    const atMax = this.value >= this.max;
    return html`
      ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      <div class="field" part="field">
        <button type="button" aria-label="Decrease" ?disabled=${this.disabled || atMin} @click=${() => this.stepBy(-1)}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"></path></svg>
        </button>
        <input
          part="input"
          type="text"
          inputmode="decimal"
          role="spinbutton"
          aria-label=${this.label || 'Number'}
          aria-valuemin=${this.min === -Infinity ? nothing : this.min}
          aria-valuemax=${this.max === Infinity ? nothing : this.max}
          aria-valuenow=${this.value}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          .value=${this.draft}
          ?disabled=${this.disabled}
          @input=${this.onInput}
          @blur=${this.onBlur}
          @keydown=${this.onKey}
        />
        <button type="button" aria-label="Increase" ?disabled=${this.disabled || atMax} @click=${() => this.stepBy(1)}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
        </button>
        ${this.unit ? html`<span class="unit">${this.unit}</span>` : nothing}
      </div>
      ${this.hint ? html`<div class="hint">${this.hint}</div>` : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-input-number': DInputNumber;
  }
}
