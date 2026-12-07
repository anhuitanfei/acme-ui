import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

export interface MobileSegment {
  value: string;
  label: string;
}

@customElement('m-segmented')
export class MSegmented extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        min-height: 44px;
      }
      .track {
        position: relative;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        height: 36px;
        padding: 2px;
        margin: 4px 0;
        border-radius: 9px;
        background: var(--ui-color-fill-3);
        --count: 1;
        --index: 0;
      }
      .thumb {
        position: absolute;
        top: 2px;
        bottom: 2px;
        left: 2px;
        width: calc((100% - 4px) / var(--count));
        border-radius: 7px;
        background: var(--ui-color-segmented-thumb);
        box-shadow: var(--ui-shadow-2);
        transform: translateX(calc(var(--index) * 100%));
        transition: transform var(--ui-duration-segment) var(--ui-ease-standard);
      }
      button {
        position: relative;
        z-index: 1;
        min-height: 32px;
        border-radius: 7px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 500;
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
        transition: color var(--ui-duration-fast) var(--ui-ease-standard);
      }
      button[aria-selected='true'] {
        color: var(--ui-color-label);
      }
      button:focus-visible {
        outline-offset: -2px;
      }
      button::after {
        content: '';
        position: absolute;
        inset: -6px 0;
      }
      @media (prefers-reduced-motion: reduce) {
        .thumb {
          transition: none;
        }
      }
    `,
  ];

  @property({ attribute: false }) options: MobileSegment[] = [];
  @property() value = '';

  private choose(value: string) {
    if (value === this.value) return;
    this.value = value;
    this.emit('m-change', { value });
  }

  override render() {
    const options = this.options.slice(0, 5);
    const index = Math.max(0, options.findIndex((option) => option.value === this.value));
    return html`<div
      class="track"
      role="tablist"
      style=${`--count:${Math.max(1, options.length)};--index:${index}`}
    >
      <span class="thumb" aria-hidden="true"></span>
      ${options.map(
        (option) => html`<button
          type="button"
          role="tab"
          aria-selected=${option.value === this.value ? 'true' : 'false'}
          @click=${() => this.choose(option.value)}
        >
          ${option.label}
        </button>`,
      )}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-segmented': MSegmented;
  }
}
