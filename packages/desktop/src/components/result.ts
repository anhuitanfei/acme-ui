import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export type ResultStatus = 'success' | 'error' | 'warning' | 'info';

const ICONS: Record<ResultStatus, string> = {
  success: '<path d="m7 12.5 3.4 3.4L17.5 8.5"></path>',
  error: '<path d="M8.5 8.5l7 7M15.5 8.5l-7 7"></path>',
  warning: '<path d="M12 7.5v5M12 16h.01"></path>',
  info: '<path d="M12 11v5.5M12 7.8h.01"></path>',
};

@customElement('d-result')
export class DResult extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 36px 24px;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 54px;
        height: 54px;
        border-radius: var(--ui-radius-full);
        margin-bottom: 14px;
      }
      .badge svg {
        width: 26px;
        height: 26px;
      }
      .success .badge {
        color: var(--ui-color-success);
        background: color-mix(in srgb, var(--ui-color-success) 12%, var(--ui-color-surface));
      }
      .error .badge {
        color: var(--ui-color-danger);
        background: color-mix(in srgb, var(--ui-color-danger) 11%, var(--ui-color-surface));
      }
      .warning .badge {
        color: var(--ui-color-warning);
        background: color-mix(in srgb, var(--ui-color-warning) 13%, var(--ui-color-surface));
      }
      .info .badge {
        color: var(--ui-color-info);
        background: color-mix(in srgb, var(--ui-color-info) 11%, var(--ui-color-surface));
      }
      .title {
        margin: 0;
        font-size: 17px;
        line-height: 23px;
        font-weight: 600;
        letter-spacing: -0.015em;
        color: var(--ui-color-text);
      }
      .desc {
        max-width: 380px;
        margin: 6px 0 0;
        font-size: 13px;
        line-height: 19px;
        color: var(--ui-color-text-muted);
      }
      .extra {
        display: flex;
        gap: 8px;
        margin-top: 18px;
      }
      .extra:empty {
        display: none;
      }
    `,
  ];

  @property({ reflect: true }) status: ResultStatus = 'info';
  @property() title = '';
  @property() description = '';

  override render() {
    return html`
      <div class=${`wrap ${this.status}`} part="result" role="status">
        <span class="badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" .innerHTML=${ICONS[this.status]}></svg>
        </span>
        <h2 class="title">${this.title}</h2>
        ${this.description ? html`<p class="desc">${this.description}</p>` : ''}
        <div class="extra"><slot></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-result': DResult;
  }
}
