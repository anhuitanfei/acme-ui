import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

const STAR = 'M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.2-4.1 5.8-.8z';

@customElement('d-rating')
export class DRating extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
      }
      .group {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        padding: 0;
        border-radius: var(--ui-radius-sm);
        color: color-mix(in srgb, var(--ui-color-text) 18%, transparent);
        transition:
          color var(--ui-duration-hover) var(--ui-ease-standard),
          transform var(--ui-duration-hover) var(--ui-ease-standard);
      }
      button:hover:not(:disabled) {
        transform: scale(1.12);
      }
      button.on {
        color: var(--ui-color-chart-6);
      }
      button:disabled {
        cursor: default;
      }
      :host([readonly]) button {
        cursor: default;
      }
      .label {
        margin-left: 8px;
        font-size: 12px;
        color: var(--ui-color-text-muted);
        font-variant-numeric: tabular-nums;
      }
      svg {
        width: var(--d-rating-size, 18px);
        height: var(--d-rating-size, 18px);
        overflow: visible;
      }
      path {
        fill: currentColor;
        stroke: currentColor;
        stroke-width: 1.2;
        stroke-linejoin: round;
      }
      button:not(.on) path {
        fill: transparent;
      }
    `,
  ];

  @property({ type: Number }) value = 0;
  @property({ type: Number }) max = 5;
  @property({ type: Boolean, reflect: true }) readonly = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Number }) size = 18;
  @property() label = '';
  @property({ type: Boolean, reflect: true, attribute: 'show-value' }) showValue = false;

  @state() private hover = 0;

  private set(next: number) {
    if (this.readonly || this.disabled) return;
    const value = Math.max(0, Math.min(this.max, next));
    if (value === this.value) return;
    this.value = value;
    this.emit('d-change', { value });
  }

  private onKey(event: KeyboardEvent) {
    if (this.readonly || this.disabled) return;
    let next = this.value;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next += 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next -= 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = this.max;
    else return;
    event.preventDefault();
    this.set(next);
    const index = Math.max(0, Math.min(this.max - 1, (next || 1) - 1));
    this.updateComplete.then(() => this.renderRoot.querySelectorAll<HTMLElement>('button')[index]?.focus());
  }

  override render() {
    const shown = this.hover || this.value;
    const active = Math.max(0, Math.min(this.max - 1, Math.min(this.value, this.max) - 1));
    return html`
      <div
        class="group"
        role="radiogroup"
        aria-label=${this.label || 'Rating'}
        style=${`--d-rating-size:${this.size}px`}
        @keydown=${this.onKey}
        @mouseleave=${() => (this.hover = 0)}
      >
        ${Array.from({ length: this.max }).map(
          (_, index) => html`<button
            type="button"
            role="radio"
            aria-checked=${this.value > index ? 'true' : 'false'}
            aria-label="${index + 1} ${index === 0 ? 'star' : 'stars'}"
            tabindex=${this.disabled || this.readonly ? -1 : index === active ? 0 : -1}
            class=${shown > index ? 'on' : ''}
            ?disabled=${this.disabled || this.readonly}
            @mouseenter=${() => {
              if (!this.readonly && !this.disabled) this.hover = index + 1;
            }}
            @click=${() => this.set(index + 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${STAR}></path></svg>
          </button>`,
        )}
        ${this.showValue ? html`<span class="label">${this.value.toFixed(1)}</span>` : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-rating': DRating;
  }
}
