import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

type SpaceSize = 'sm' | 'md' | 'lg' | number;

@customElement('d-space')
export class DSpace extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: inline-flex;
        max-width: 100%;
      }
      .space {
        display: inline-flex;
        max-width: 100%;
      }
      .space.vertical {
        flex-direction: column;
      }
      .space.wrap {
        flex-wrap: wrap;
      }
      .space.align-start {
        align-items: flex-start;
      }
      .space.align-center {
        align-items: center;
      }
      .space.align-end {
        align-items: flex-end;
      }
      .space.align-baseline {
        align-items: baseline;
      }
    `,
  ];

  @property({ type: String, reflect: true }) direction: 'horizontal' | 'vertical' = 'horizontal';
  @property({ type: String, attribute: 'align' }) align: 'start' | 'center' | 'end' | 'baseline' = 'center';
  @property({ type: Boolean, reflect: true }) wrap = false;
  @property({ attribute: false }) size: SpaceSize = 'md';

  private gapValue(): string {
    if (typeof this.size === 'number') return `${this.size}px`;
    const map: Record<'sm' | 'md' | 'lg', string> = {
      sm: 'var(--ui-space-2)',
      md: 'var(--ui-space-3)',
      lg: 'var(--ui-space-4)',
    };
    return map[this.size] ?? map.md;
  }

  override render() {
    return html`
      <div
        class="space align-${this.align} ${this.direction === 'vertical' ? 'vertical' : ''} ${this.wrap ? 'wrap' : ''}"
        style="gap:${this.gapValue()}"
      >
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-space': DSpace;
  }
}
