import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

@customElement('d-tooltip')
export class DTooltip extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
      }
      .bubble {
        position: absolute;
        z-index: var(--ui-z-tooltip);
        max-width: var(--tooltip-max, 240px);
        width: max-content;
        padding: 5px 8px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--ui-color-text) 92%, transparent);
        color: var(--ui-color-bg);
        font-size: 11px;
        line-height: 15px;
        font-weight: 400;
        text-align: center;
        box-shadow: var(--ui-shadow-2);
        pointer-events: none;
        opacity: 0;
        transition:
          opacity var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .bubble.top {
        left: 50%;
        bottom: calc(100% + 8px);
        transform: translate(-50%, 4px);
      }
      .bubble.bottom {
        left: 50%;
        top: calc(100% + 8px);
        transform: translate(-50%, -4px);
      }
      .bubble.left {
        right: calc(100% + 8px);
        top: 50%;
        transform: translate(4px, -50%);
      }
      .bubble.right {
        left: calc(100% + 8px);
        top: 50%;
        transform: translate(-4px, -50%);
      }
      :host(:hover) .bubble,
      :host(:focus-within) .bubble {
        opacity: 1;
        transition-delay: 120ms;
      }
      :host(:hover) .bubble.top,
      :host(:focus-within) .bubble.top {
        transform: translate(-50%, 0);
      }
      :host(:hover) .bubble.bottom,
      :host(:focus-within) .bubble.bottom {
        transform: translate(-50%, 0);
      }
      :host(:hover) .bubble.left,
      :host(:focus-within) .bubble.left {
        transform: translate(0, -50%);
      }
      :host(:hover) .bubble.right,
      :host(:focus-within) .bubble.right {
        transform: translate(0, -50%);
      }
      :host([arrow]) .bubble::after {
        content: '';
        position: absolute;
        width: 6px;
        height: 6px;
        background: color-mix(in srgb, var(--ui-color-text) 92%, transparent);
        transform: rotate(45deg);
      }
      :host([arrow]) .bubble.top::after {
        left: 50%;
        bottom: -3px;
        margin-left: -3px;
      }
      :host([arrow]) .bubble.bottom::after {
        left: 50%;
        top: -3px;
        margin-left: -3px;
      }
      :host([arrow]) .bubble.left::after {
        top: 50%;
        right: -3px;
        margin-top: -3px;
      }
      :host([arrow]) .bubble.right::after {
        top: 50%;
        left: -3px;
        margin-top: -3px;
      }
      @media (prefers-reduced-motion: reduce) {
        .bubble {
          transition-duration: 0.01ms;
        }
      }
    `,
  ];

  @property() content = '';
  @property({ type: String, reflect: true }) placement: TooltipPlacement = 'top';
  @property({ type: Number, attribute: 'max-width' }) maxWidth = 240;
  @property({ type: Boolean, reflect: true }) arrow = false;
  @property({ type: Boolean, reflect: true }) disabled = false;

  override render() {
    return html`
      <slot></slot>
      ${this.content && !this.disabled
        ? html`<span
            class=${`bubble ${this.placement}`}
            role="tooltip"
            style=${`--tooltip-max:${this.maxWidth}px`}
          >${this.content}</span>`
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-tooltip': DTooltip;
  }
}
