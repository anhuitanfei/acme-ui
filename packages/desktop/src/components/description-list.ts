import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface DescriptionItem {
  label: string;
  value: string;
  span?: number;
}

@customElement('d-description-list')
export class DDescriptionList extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      dl {
        display: grid;
        grid-template-columns: repeat(var(--d-dl-columns, 2), minmax(0, 1fr));
        gap: 18px 32px;
        margin: 0;
        padding: 0;
      }
      .item {
        min-width: 0;
      }
      .item[data-span='2'] {
        grid-column: span 2;
      }
      .item[data-span='3'] {
        grid-column: span 3;
      }
      dt {
        font-size: 11px;
        line-height: 16px;
        letter-spacing: var(--ui-tracking-wide);
        text-transform: uppercase;
        color: var(--ui-color-text-subtle);
        font-weight: 500;
      }
      dd {
        margin: 5px 0 0;
        font-size: 13px;
        line-height: 20px;
        color: var(--ui-color-text);
        overflow-wrap: anywhere;
      }
      :host([bordered]) dl {
        gap: 0;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        overflow: hidden;
      }
      :host([bordered]) .item {
        display: grid;
        grid-template-columns: 132px minmax(0, 1fr);
        gap: 12px;
        padding: 10px 14px;
        border-bottom: 1px solid var(--ui-color-border-subtle);
      }
      :host([bordered]) .item:last-child {
        border-bottom: 0;
      }
      :host([bordered]) dt {
        padding-top: 2px;
      }
      :host([bordered]) dd {
        margin: 0;
      }
      @media (max-width: 640px) {
        dl {
          grid-template-columns: minmax(0, 1fr);
        }
        .item[data-span] {
          grid-column: auto;
        }
        :host([bordered]) .item {
          grid-template-columns: minmax(0, 1fr);
          gap: 3px;
        }
      }
    `,
  ];

  @property({ attribute: false }) items: DescriptionItem[] = [];
  @property({ type: Number }) columns = 2;
  @property({ type: Boolean, reflect: true }) bordered = false;

  override render() {
    return html`
      <dl part="list" style=${`--d-dl-columns:${this.columns}`}>
        ${this.items.map(
          (item) => html`<div class="item" data-span=${item.span ?? 1}>
            <dt>${item.label}</dt>
            <dd>${item.value}</dd>
          </div>`,
        )}
      </dl>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-description-list': DDescriptionList;
  }
}
