import { css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

let sectionInstances = 0;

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
      .header.toggle {
        display: flex;
        align-items: center;
        gap: 3px;
        width: 100%;
        margin: 0;
        background: none;
        font-family: inherit;
        text-align: left;
        cursor: pointer;
      }
      .header.toggle:focus-visible {
        outline: 2px solid var(--ui-color-primary);
        outline-offset: 2px;
        border-radius: 4px;
      }
      .header .chevron {
        display: inline-flex;
        flex: none;
        transition: transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      .header[aria-expanded='false'] .chevron {
        transform: rotate(-90deg);
      }
      .region {
        display: grid;
        grid-template-rows: 1fr;
        transition: grid-template-rows var(--ui-duration-slow) var(--ui-ease-standard);
      }
      .region.closed {
        grid-template-rows: 0fr;
      }
      .region-inner {
        overflow: hidden;
      }
      @media (prefers-reduced-motion: reduce) {
        .region,
        .header .chevron {
          transition: none;
        }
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
  @property({ type: Boolean, reflect: true }) collapsible = false;
  @property({ attribute: 'open', type: Boolean }) open?: boolean;

  @state() private internalOpen = true;
  private readonly regionId = `m-list-section-${++sectionInstances}`;

  private isOpen(): boolean {
    return this.open ?? this.internalOpen;
  }

  private toggle(): void {
    if (!this.collapsible) return;
    const next = !this.isOpen();
    if (this.open === undefined) this.internalOpen = next;
    this.emit('m-toggle', { open: next });
  }

  override render() {
    const isOpen = this.isOpen();
    return html`
      ${this.collapsible
        ? html`<button
            type="button"
            class="header toggle"
            part="header"
            ?hidden=${!this.header}
            aria-expanded=${isOpen ? 'true' : 'false'}
            aria-controls=${this.regionId}
            @click=${() => this.toggle()}
          >
            <span class="chevron" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>
            </span>
            <span>${this.header}</span>
          </button>`
        : html`<div class="header" part="header" ?hidden=${!this.header}>${this.header}</div>`}
      <div class=${`region ${isOpen ? '' : 'closed'}`} id=${this.regionId} ?inert=${!isOpen}>
        <div class="region-inner">
          <div class="card" part="card"><slot></slot></div>
        </div>
      </div>
      <div class="footer" part="footer" ?hidden=${!this.footer}>${this.footer}</div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-list-section': MListSection;
  }
}
