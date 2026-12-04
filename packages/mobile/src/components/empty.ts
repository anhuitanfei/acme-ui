import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

const icons: Record<string, string> = {
  inbox: '<path d="M4 13.5 6.2 5.8A2 2 0 0 1 8.1 4.5h7.8a2 2 0 0 1 1.9 1.3L20 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"></path><path d="M4 13.5h4l1.4 2h5.2l1.4-2h4"></path>',
  search: '<circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path><path d="M8.5 11h5"></path>',
  chart: '<path d="M4 19.5h16"></path><path d="M7 16V10M12 16V5.5M17 16v-4"></path>',
};

@customElement('m-empty')
export class MEmpty extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--ui-space-12) var(--ui-space-6);
        text-align: center;
      }
      .inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        max-width: 300px;
      }
      .art {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 72px;
        height: 72px;
        margin-bottom: var(--ui-space-4);
        border-radius: 22px;
        border: 1px solid var(--ui-color-separator);
        background: color-mix(in srgb, var(--ui-color-label) 2.5%, var(--ui-color-surface));
        color: var(--ui-color-label-2);
      }
      .title {
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        font-weight: 600;
      }
      .description {
        margin: 6px 0 0;
        font-size: var(--ui-text-subhead);
        line-height: var(--ui-leading-subhead);
        letter-spacing: var(--ui-tracking-subhead);
        color: var(--ui-color-label-2);
      }
      .actions {
        margin-top: var(--ui-space-4);
        width: 100%;
      }
    `,
  ];

  @property() title = 'Nothing here yet';
  @property() description = '';
  @property() icon = 'inbox';

  override render() {
    return html`
      <div class="inner" part="empty" role="status">
        <span class="art" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
            ${unsafeSVG(icons[this.icon] ?? icons.inbox)}
          </svg>
        </span>
        <div class="title">${this.title}</div>
        ${this.description ? html`<p class="description">${this.description}</p>` : ''}
        <div class="actions"><slot></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-empty': MEmpty;
  }
}
