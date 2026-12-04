import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

type FlexGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | number;

@customElement('d-flex')
export class DFlex extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .flex {
        display: flex;
        min-width: 0;
      }
      .flex.inline {
        display: inline-flex;
      }
      .flex.row {
        flex-direction: row;
      }
      .flex.column {
        flex-direction: column;
      }
      .flex.wrap {
        flex-wrap: wrap;
      }
      .flex.align-start {
        align-items: flex-start;
      }
      .flex.align-center {
        align-items: center;
      }
      .flex.align-end {
        align-items: flex-end;
      }
      .flex.align-stretch {
        align-items: stretch;
      }
      .flex.align-baseline {
        align-items: baseline;
      }
      .flex.justify-start {
        justify-content: flex-start;
      }
      .flex.justify-center {
        justify-content: center;
      }
      .flex.justify-end {
        justify-content: flex-end;
      }
      .flex.justify-between {
        justify-content: space-between;
      }
      .flex.justify-around {
        justify-content: space-around;
      }
    `,
  ];

  @property({ type: String, reflect: true }) direction: 'row' | 'column' = 'row';
  @property({ type: String }) align: 'start' | 'center' | 'end' | 'stretch' | 'baseline' = 'center';
  @property({ type: String }) justify: 'start' | 'center' | 'end' | 'between' | 'around' = 'start';
  @property({ type: Boolean, reflect: true }) wrap = false;
  @property({ type: Boolean, reflect: true }) inline = false;
  @property({ attribute: false }) gap: FlexGap = 'md';

  private gapValue(): string {
    if (typeof this.gap === 'number') return `${this.gap}px`;
    const map: Record<Exclude<FlexGap, number>, string> = {
      none: '0px',
      xs: 'var(--ui-space-1)',
      sm: 'var(--ui-space-2)',
      md: 'var(--ui-space-3)',
      lg: 'var(--ui-space-4)',
    };
    return map[this.gap] ?? map.md;
  }

  override render() {
    return html`
      <div
        class="flex ${this.direction} align-${this.align} justify-${this.justify} ${this.wrap ? 'wrap' : ''} ${this
          .inline
          ? 'inline'
          : ''}"
        style="gap:${this.gapValue()}"
      >
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-flex': DFlex;
  }
}
