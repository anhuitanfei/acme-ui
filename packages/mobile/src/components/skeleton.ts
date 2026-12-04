import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-skeleton')
export class MSkeleton extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .base {
        position: relative;
        overflow: hidden;
        background: color-mix(in srgb, var(--ui-color-label) 7%, transparent);
      }
      .base.animated::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
          90deg,
          transparent 0%,
          color-mix(in srgb, var(--ui-color-label) 8%, transparent) 46%,
          color-mix(in srgb, var(--ui-color-label) 11%, transparent) 50%,
          color-mix(in srgb, var(--ui-color-label) 8%, transparent) 54%,
          transparent 100%
        );
        transform: translateX(-100%);
        animation: shimmer 1.4s var(--ui-ease-standard) infinite;
      }
      @keyframes shimmer {
        to {
          transform: translateX(100%);
        }
      }
      .text {
        border-radius: 6px;
      }
      .rect {
        border-radius: var(--ui-radius-lg);
      }
      .circle {
        border-radius: 50%;
      }
      .lines {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      @media (prefers-reduced-motion: reduce) {
        .base.animated::after {
          animation: none;
          opacity: 0;
        }
      }
    `,
  ];

  @property({ reflect: true }) variant: 'text' | 'rect' | 'circle' = 'text';
  @property() width = '100%';
  @property() height = '';
  @property({ type: Number }) lines = 1;
  @property({ type: Number }) size = 44;
  @property({ type: Boolean, reflect: true }) animated = true;

  override render() {
    if (this.variant === 'text' && this.lines > 1) {
      return html`<div class="lines" aria-hidden="true">
        ${Array.from({ length: this.lines }).map(
          (_, index) => html`<span
            class=${`base text ${this.animated ? 'animated' : ''}`}
            style=${`width:${index === this.lines - 1 ? '58%' : '100%'};height:${this.height || '13px'}`}
          ></span>`,
        )}
      </div>`;
    }
    const height = this.height || (this.variant === 'text' ? '13px' : '96px');
    const dims =
      this.variant === 'circle' ? `width:${this.size}px;height:${this.size}px` : `width:${this.width};height:${height}`;
    return html`<span class=${`base ${this.variant} ${this.animated ? 'animated' : ''}`} style=${dims} aria-hidden="true"></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-skeleton': MSkeleton;
  }
}
