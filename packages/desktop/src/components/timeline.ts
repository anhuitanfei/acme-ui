import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  time?: string;
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
}

@customElement('d-timeline')
export class DTimeline extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      ul {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      li {
        position: relative;
        display: flex;
        gap: var(--ui-space-4);
        padding-bottom: var(--ui-space-5);
      }
      li::before {
        content: '';
        position: absolute;
        left: 5px;
        top: 14px;
        bottom: 0;
        width: 1px;
        background: var(--ui-color-border);
      }
      li:last-child {
        padding-bottom: 0;
      }
      li:last-child::before {
        display: none;
      }
      .dot {
        position: relative;
        z-index: 1;
        width: 11px;
        height: 11px;
        margin-top: 4px;
        flex: none;
        border-radius: 50%;
        border: 2px solid var(--ui-color-surface);
        box-shadow: 0 0 0 1px var(--ui-color-border-strong);
        background: var(--ui-color-text-subtle);
      }
      li[data-tone='success'] .dot {
        background: var(--ui-color-success);
      }
      li[data-tone='warning'] .dot {
        background: var(--ui-color-warning);
      }
      li[data-tone='danger'] .dot {
        background: var(--ui-color-danger);
      }
      li:first-child .dot {
        background: var(--ui-color-primary);
        box-shadow: 0 0 0 1px var(--ui-color-primary), 0 0 0 4px var(--ui-color-focus-ring);
      }
      .body {
        min-width: 0;
        flex: 1;
      }
      .row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3);
      }
      .title {
        font-size: 13px;
        line-height: 19px;
        font-weight: 500;
        color: var(--ui-color-text);
      }
      .time {
        flex: none;
        font-size: 11px;
        line-height: 16px;
        color: var(--ui-color-text-subtle);
        font-variant-numeric: tabular-nums;
      }
      .description {
        margin: 3px 0 0;
        font-size: 12px;
        line-height: 18px;
        color: var(--ui-color-text-muted);
      }
      :host([dense]) li {
        padding-bottom: var(--ui-space-3);
      }
    `,
  ];

  @property({ attribute: false }) items: TimelineItem[] = [];
  @property({ type: Boolean, reflect: true }) dense = false;

  override render() {
    return html`
      <ul part="timeline">
        ${this.items.map(
          (item) => html`<li data-tone=${item.tone ?? 'neutral'}>
            <span class="dot" aria-hidden="true"></span>
            <div class="body">
              <div class="row">
                <span class="title">${item.title}</span>
                ${item.time ? html`<span class="time">${item.time}</span>` : nothing}
              </div>
              ${item.description ? html`<p class="description">${item.description}</p>` : nothing}
            </div>
          </li>`,
        )}
      </ul>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-timeline': DTimeline;
  }
}
