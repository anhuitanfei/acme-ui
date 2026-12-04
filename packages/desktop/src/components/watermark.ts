import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-watermark')
export class DWatermark extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: block;
        overflow: hidden;
      }
      .content {
        position: relative;
        z-index: 0;
      }
      .mark {
        position: absolute;
        z-index: 1;
        inset: -20%;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        align-content: space-around;
        justify-items: center;
        pointer-events: none;
        transform: rotate(var(--rotate, -20deg));
        opacity: var(--opacity, 0.08);
        color: var(--ui-color-text);
        overflow: hidden;
        user-select: none;
      }
      span {
        font-size: var(--font-size, 13px);
        line-height: 1;
        font-weight: 600;
        letter-spacing: 0.02em;
        white-space: nowrap;
      }
    `,
  ];

  @property() text = '';
  @property() gap = 36;
  @property({ type: Number }) rotate = -20;
  @property({ type: Number }) opacity = 0.08;
  @property({ type: Number, attribute: 'font-size' }) fontSize = 13;
  @property({ type: Number }) rows = 0;

  @state() private rowCount = 6;

  #resize?: ResizeObserver;

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof ResizeObserver !== 'undefined') {
      this.#resize = new ResizeObserver((entries) => {
        const height = entries[0]?.contentRect.height ?? 0;
        const next = Math.max(2, Math.ceil(height / Math.max(24, this.fontSize * 3.4)));
        if (next !== this.rowCount) this.rowCount = next;
      });
      this.#resize.observe(this);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resize?.disconnect();
  }

  override render() {
    const rows = this.rows || this.rowCount;
    const count = rows * 4;
    return html`
      <div class="content" part="content"><slot></slot></div>
      ${this.text
        ? html`<div
            class="mark"
            aria-hidden="true"
            style=${`--rotate:${this.rotate}deg;--opacity:${this.opacity};--font-size:${this.fontSize}px;gap:${this.gap}px`}
          >
            ${Array.from({ length: count }).map(() => html`<span>${this.text}</span>`)}
          </div>`
        : ''}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-watermark': DWatermark;
  }
}
