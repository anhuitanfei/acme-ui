import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

@customElement('d-toolbar')
export class DToolbar extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .bar {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        height: var(--ui-layout-desktop-toolbar);
        padding: 0 var(--ui-space-4);
        border-bottom: 1px solid var(--ui-color-border-subtle);
        background: color-mix(in srgb, var(--ui-color-surface) 80%, transparent);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
      }
      .start {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        flex: none;
      }
      .start:empty {
        display: none;
      }
      .titles {
        min-width: 0;
        margin-right: auto;
      }
      .title {
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: var(--ui-color-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .subtitle {
        font-size: 11px;
        line-height: 15px;
        color: var(--ui-color-text-subtle);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .search {
        flex: none;
      }
      .search:empty {
        display: none;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: var(--ui-space-2);
        flex: none;
      }
      .divider {
        width: 1px;
        height: 18px;
        background: var(--ui-color-border);
      }
      .avatar {
        display: flex;
        align-items: center;
      }
    `,
  ];

  @property() title = '';
  @property() subtitle = '';

  override render() {
    return html`
      <div class="bar" part="bar">
        <div class="start"><slot name="start"></slot></div>
        <div class="titles">
          <div class="title">${this.title}</div>
          ${this.subtitle ? html`<div class="subtitle">${this.subtitle}</div>` : ''}
        </div>
        <div class="search"><slot name="search"></slot></div>
        <span class="divider" aria-hidden="true"></span>
        <div class="actions"><slot name="actions"></slot></div>
        <div class="avatar"><slot name="avatar"></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-toolbar': DToolbar;
  }
}
