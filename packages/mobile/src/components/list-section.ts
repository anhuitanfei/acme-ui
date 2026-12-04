import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

@customElement('m-list-section')
export class MListSection extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        margin: 0 16px 32px;
      }
      .header {
        padding: 0 16px 7px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-footnote);
        text-transform: uppercase;
        color: var(--ui-color-label-2);
      }
      .card {
        overflow: hidden;
        border-radius: 10px;
        background: var(--ui-color-grouped-surface);
      }
      .footer {
        padding: 7px 16px 0;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
      .header[hidden],
      .footer[hidden] {
        display: none;
      }
    `,
  ];

  @property() header = '';
  @property() footer = '';

  override render() {
    return html`
      <div class="header" part="header" ?hidden=${!this.header}>${this.header}</div>
      <div class="card" part="card" role="list"><slot></slot></div>
      <div class="footer" part="footer" ?hidden=${!this.footer}>${this.footer}</div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-list-section': MListSection;
  }
}
