import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-skeleton')
export class DSkeleton extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .base {
        position: relative;
        overflow: hidden;
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
      }
      .base.animated::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
          90deg,
          transparent 0%,
          color-mix(in srgb, var(--ui-color-text) 7%, transparent) 45%,
          color-mix(in srgb, var(--ui-color-text) 10%, transparent) 50%,
          color-mix(in srgb, var(--ui-color-text) 7%, transparent) 55%,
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
        border-radius: 5px;
      }
      .rect {
        border-radius: var(--ui-radius-md);
      }
      .circle {
        border-radius: 50%;
      }
      .lines {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .card {
        display: grid;
        grid-template-columns: 44px minmax(0, 1fr);
        gap: 12px;
        padding: 14px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-card);
        background: var(--ui-color-surface);
      }
      .card .stack {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-top: 4px;
      }
      .form {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      @media (prefers-reduced-motion: reduce) {
        .base.animated::after {
          animation: none;
          opacity: 0;
        }
      }
    `,
  ];

  @property({ reflect: true }) variant: 'text' | 'rect' | 'circle' | 'card' | 'form' = 'text';
  @property() width = '100%';
  @property() height = '';
  @property({ type: Number }) lines = 1;
  @property({ type: Number }) size = 40;
  @property({ type: Boolean, reflect: true }) animated = true;

  private dims(): string {
    if (this.variant === 'circle') return `width:${this.size}px;height:${this.size}px`;
    const height = this.height || (this.variant === 'text' ? '12px' : '88px');
    return `width:${this.width};height:${height}`;
  }

  override render() {
    if (this.variant === 'card') {
      return html`
        <div class="card" aria-hidden="true">
          <span class="base circle ${this.animated ? 'animated' : ''}" style="width:44px;height:44px"></span>
          <span class="stack">
            <span class="base text ${this.animated ? 'animated' : ''}" style="width:44%;height:11px"></span>
            <span class="base text ${this.animated ? 'animated' : ''}" style="width:100%;height:10px"></span>
            <span class="base text ${this.animated ? 'animated' : ''}" style="width:72%;height:10px"></span>
          </span>
          <span class="base rect ${this.animated ? 'animated' : ''}" style="grid-column:1/-1;width:100%;height:96px"></span>
        </div>
      `;
    }
    if (this.variant === 'form') {
      return html`
        <div class="form" aria-hidden="true">
          ${Array.from({ length: Math.max(1, this.lines) }).map(
            () => html`
              <div class="field">
                <span class="base text ${this.animated ? 'animated' : ''}" style="width:78px;height:10px"></span>
                <span class="base rect ${this.animated ? 'animated' : ''}" style="width:100%;height:34px"></span>
              </div>
            `,
          )}
        </div>
      `;
    }
    if (this.variant === 'text' && this.lines > 1) {
      return html`
        <div class="lines" aria-hidden="true">
          ${Array.from({ length: this.lines }).map(
            (_, index) => html`<span
              class=${`base text ${this.animated ? 'animated' : ''}`}
              style=${`width:${index === this.lines - 1 ? '62%' : '100%'};height:${this.height || '12px'}`}
            ></span>`,
          )}
        </div>
      `;
    }
    return html`<span
      class=${`base ${this.variant} ${this.animated ? 'animated' : ''}`}
      style=${this.dims()}
      aria-hidden="true"
    ></span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-skeleton': DSkeleton;
  }
}
