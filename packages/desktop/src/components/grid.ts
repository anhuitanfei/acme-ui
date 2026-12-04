import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-grid')
export class DGrid extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .grid {
        display: grid;
        min-width: 0;
      }
      .grid.dense {
        grid-auto-flow: dense;
      }
    `,
  ];

  @property({ type: Number }) columns = 0;
  @property({ type: String, attribute: 'min-column' }) minColumn = '200px';
  @property({ attribute: false }) gap: number | string = 'var(--ui-space-4)';
  @property({ type: Boolean, reflect: true }) dense = false;
  @property({ type: Boolean, attribute: 'fill' }) fill = false;

  private template(): string {
    if (this.columns > 0) return `repeat(${Math.min(12, this.columns)}, minmax(0, 1fr))`;
    const track = `minmax(min(${this.minColumn}, 100%), 1fr)`;
    return `repeat(${this.fill ? 'auto-fill' : 'auto-fit'}, ${track})`;
  }

  override render() {
    const gap = typeof this.gap === 'number' ? `${this.gap}px` : this.gap;
    return html`
      <div
        class="grid ${this.dense ? 'dense' : ''}"
        style="grid-template-columns:${this.template()};gap:${gap}"
      >
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-grid': DGrid;
  }
}
