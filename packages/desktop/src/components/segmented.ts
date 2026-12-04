import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface SegmentOption {
  value: string;
  label: string;
}

@customElement('d-segmented')
export class DSegmented extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
      }
      .track {
        position: relative;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        padding: 2px;
        border-radius: var(--ui-radius-control);
        background: var(--ui-color-surface-muted);
        --count: 1;
        --index: 0;
      }
      .thumb {
        position: absolute;
        top: 2px;
        bottom: 2px;
        left: 2px;
        width: calc((100% - 4px) / var(--count));
        border-radius: 8px;
        background: var(--ui-color-surface);
        box-shadow:
          var(--ui-shadow-1),
          inset 0 0 0 1px color-mix(in srgb, var(--ui-color-primary) 12%, transparent);
        transform: translateX(calc(var(--index) * 100%));
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      button {
        position: relative;
        z-index: 1;
        height: 28px;
        padding: 0 14px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 500;
        color: var(--ui-color-text-muted);
        white-space: nowrap;
        transition: color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button[aria-selected='true'] {
        color: var(--ui-color-primary);
      }
      button:disabled {
        opacity: 0.4;
      }
      @media (prefers-reduced-motion: reduce) {
        .thumb {
          transition: none;
        }
      }
    `,
  ];

  @property({ attribute: false }) options: SegmentOption[] = [];
  @property() value = '';
  @property({ type: Boolean, reflect: true }) disabled = false;

  private choose(option: SegmentOption) {
    if (this.disabled) return;
    this.value = option.value;
    this.emit('d-change', { value: option.value });
  }

  override render() {
    const index = Math.max(0, this.options.findIndex((option) => option.value === this.value));
    return html`
      <div
        class="track"
        role="tablist"
        style=${`--count:${Math.max(1, this.options.length)};--index:${index}`}
      >
        <span class="thumb" aria-hidden="true"></span>
        ${this.options.map(
          (option) => html`<button
            type="button"
            role="tab"
            aria-selected=${option.value === this.value ? 'true' : 'false'}
            ?disabled=${this.disabled}
            @click=${() => this.choose(option)}
          >
            ${option.label}
          </button>`,
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-segmented': DSegmented;
  }
}
