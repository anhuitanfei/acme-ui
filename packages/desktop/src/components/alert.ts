import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

const icons: Record<string, string> = {
  info: '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 11v5M12 8h.01"></path>',
  success: '<circle cx="12" cy="12" r="8.5"></circle><path d="m8.5 12 2.3 2.3 4.7-4.8"></path>',
  warning: '<path d="M12 4.2 21 19.5H3z"></path><path d="M12 9.5v4.2M12 16.8h.01"></path>',
  danger: '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 8v4.7M12 16h.01"></path>',
};

@customElement('d-alert')
export class DAlert extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      :host(:not([open])) {
        display: none;
      }
      .alert {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 11px 12px;
        border: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-lg);
        background: color-mix(in srgb, var(--ui-color-text) 2%, var(--ui-color-surface));
        animation: alert-in var(--ui-duration-popover) var(--ui-ease-standard);
      }
      @keyframes alert-in {
        from {
          opacity: 0;
          transform: translateY(-3px);
        }
      }
      .info {
        background: color-mix(in srgb, var(--ui-color-info) 6%, var(--ui-color-surface));
        border-color: color-mix(in srgb, var(--ui-color-info) 22%, transparent);
      }
      .success {
        background: color-mix(in srgb, var(--ui-color-success) 6%, var(--ui-color-surface));
        border-color: color-mix(in srgb, var(--ui-color-success) 22%, transparent);
      }
      .warning {
        background: color-mix(in srgb, var(--ui-color-warning) 7%, var(--ui-color-surface));
        border-color: color-mix(in srgb, var(--ui-color-warning) 26%, transparent);
      }
      .danger {
        background: color-mix(in srgb, var(--ui-color-danger) 6%, var(--ui-color-surface));
        border-color: color-mix(in srgb, var(--ui-color-danger) 22%, transparent);
      }
      .icon {
        flex: none;
        margin-top: 1px;
        color: var(--ui-color-text-muted);
      }
      .info .icon {
        color: var(--ui-color-info);
      }
      .success .icon {
        color: var(--ui-color-success);
      }
      .warning .icon {
        color: var(--ui-color-warning);
      }
      .danger .icon {
        color: var(--ui-color-danger);
      }
      .body {
        flex: 1;
        min-width: 0;
      }
      .title {
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
        color: var(--ui-color-text);
      }
      .description {
        margin: 2px 0 0;
        font-size: 12px;
        line-height: 18px;
        color: var(--ui-color-text-muted);
      }
      .content:not(:empty) {
        margin-top: 8px;
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        flex: none;
        margin: -2px -3px 0 0;
        border-radius: var(--ui-radius-sm);
        color: var(--ui-color-text-subtle);
        transition: background-color var(--ui-duration-hover) var(--ui-ease-standard);
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
        color: var(--ui-color-text);
      }
    `,
  ];

  @property({ reflect: true }) tone: 'info' | 'success' | 'warning' | 'danger' = 'info';
  @property() title = '';
  @property() description = '';
  @property({ type: Boolean, reflect: true }) closable = false;
  @property({ type: Boolean, reflect: true }) open = true;

  private close = () => {
    this.open = false;
    this.emit('d-close', {});
  };

  override render() {
    return html`
      <div
        class=${`alert ${this.tone}`}
        part="alert"
        role=${this.tone === 'danger' || this.tone === 'warning' ? 'alert' : 'status'}
      >
        <span class="icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            ${unsafeSVG(icons[this.tone] ?? icons.info)}
          </svg>
        </span>
        <div class="body">
          ${this.title ? html`<div class="title">${this.title}</div>` : nothing}
          ${this.description ? html`<p class="description">${this.description}</p>` : nothing}
          <div class="content"><slot></slot></div>
        </div>
        ${this.closable
          ? html`<button class="close" type="button" aria-label="Dismiss" @click=${this.close}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg>
            </button>`
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-alert': DAlert;
  }
}
