import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-spin')
export class DSpin extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-block;
        position: relative;
      }
      .spin {
        display: inline-flex;
        align-items: center;
        gap: 9px;
      }
      .ring {
        position: relative;
        width: var(--size, 20px);
        height: var(--size, 20px);
        flex: none;
        border-radius: var(--ui-radius-full);
        border: 2px solid color-mix(in srgb, var(--ui-color-text) 10%, transparent);
        border-top-color: var(--ui-color-primary);
        animation: rotate 0.72s linear infinite;
      }
      :host([tone='neutral']) .ring {
        border-top-color: var(--ui-color-text-muted);
      }
      :host([tone='inverse']) .ring {
        border-color: color-mix(in srgb, var(--ui-color-primary-on) 24%, transparent);
        border-top-color: var(--ui-color-primary-on);
      }
      @keyframes rotate {
        to {
          transform: rotate(360deg);
        }
      }
      .label {
        font-size: 12px;
        color: var(--ui-color-text-muted);
      }
      .overlay {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: inherit;
        background: color-mix(in srgb, var(--ui-color-surface) 72%, transparent);
        backdrop-filter: blur(1.5px);
        z-index: 2;
      }
      .overlay .ring {
        --size: 22px;
      }
      @media (prefers-reduced-motion: reduce) {
        .ring {
          animation-duration: 2.4s;
        }
      }
    `,
  ];

  @property({ type: Number }) size = 20;
  @property() label = '';
  @property() tip = '';
  @property({ reflect: true }) tone: 'accent' | 'neutral' | 'inverse' = 'accent';
  @property({ type: Boolean, reflect: true }) spinning = false;

  override render() {
    if (this.spinning) {
      return html`
        <slot></slot>
        <span class="overlay" role="status" aria-live="polite">
          <span class="ring" style=${`--size:${this.size}px`}></span>
          ${this.tip ? html`<span class="label">${this.tip}</span>` : nothing}
        </span>
      `;
    }
    return html`
      <span class="spin" role="status" aria-live="polite" style=${`--size:${this.size}px`}>
        <span class="ring"></span>
        ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-spin': DSpin;
  }
}
