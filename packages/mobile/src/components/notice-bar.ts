import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { MobileElement, sharedStyles } from '../internal/base.js';

const icons: Record<string, string> = {
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',
  success:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8"/></svg>',
  warning:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 4.2 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 16.5h.01"/></svg>',
  error:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/></svg>',
};

@customElement('m-notice-bar')
export class MNoticeBar extends MobileElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
        padding: 6px 10px;
        border-radius: 10px;
        background: var(--notice-bg, var(--ui-color-info-soft));
        color: var(--notice-fg, var(--ui-color-info));
        font-size: var(--ui-text-footnote);
        line-height: 1.35;
      }
      :host([tone='success']) .bar {
        --notice-bg: var(--ui-color-success-soft);
        --notice-fg: var(--ui-color-success);
      }
      :host([tone='warning']) .bar {
        --notice-bg: var(--ui-color-warning-soft);
        --notice-fg: color-mix(in srgb, var(--ui-color-warning) 72%, var(--ui-color-label));
      }
      :host([tone='error']) .bar {
        --notice-bg: var(--ui-color-danger-soft);
        --notice-fg: var(--ui-color-danger);
      }
      .icon {
        display: flex;
        flex: none;
        width: 16px;
        height: 16px;
      }
      .icon :is(svg) {
        width: 100%;
        height: 100%;
      }
      .message {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      :host([multiline]) .message {
        white-space: normal;
      }
      .track {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .marquee {
        overflow: hidden;
      }
      .marquee .track {
        animation: marquee var(--marquee-duration, 16s) linear infinite;
        padding-right: 48px;
      }
      :host([multiline]) .marquee {
        overflow: visible;
      }
      :host([multiline]) .marquee .track {
        animation: none;
        padding-right: 0;
      }
      @keyframes marquee {
        to {
          transform: translateX(-50%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .marquee .track {
          animation: none;
        }
      }
      .action {
        position: relative;
        flex: none;
        min-height: 28px;
        padding: 0 4px;
        color: currentColor;
        font-size: var(--ui-text-footnote);
        font-weight: 600;
        text-decoration: none;
      }
      .action::after,
      .close::after {
        content: '';
        position: absolute;
        inset: -8px -4px;
      }
      .action:active {
        opacity: 0.55;
      }
      .close {
        position: relative;
        display: grid;
        place-items: center;
        flex: none;
        width: 28px;
        height: 28px;
        margin-right: -4px;
        border-radius: 50%;
        color: currentColor;
        opacity: 0.65;
      }
      .close:hover {
        opacity: 1;
        background: color-mix(in srgb, currentColor 12%, transparent);
      }
      .close:active {
        transform: scale(0.9);
      }
      .close svg {
        width: 12px;
        height: 12px;
      }
    `,
  ];

  @property({ type: String }) text = '';
  @property({ type: String, reflect: true }) tone: 'info' | 'success' | 'warning' | 'error' = 'info';
  @property({ type: Boolean, reflect: true }) marquee = false;
  @property({ type: Boolean, reflect: true }) multiline = false;
  @property({ type: Boolean, reflect: true }) closable = false;
  @property({ type: String, attribute: 'action-text' }) actionText = '';
  @property({ type: String, attribute: 'marquee-duration' }) marqueeDuration = '16s';

  private close(): void {
    const event = new CustomEvent('m-close', { bubbles: true, composed: true, cancelable: true });
    const accepted = this.dispatchEvent(event);
    this.dispatchEvent(new CustomEvent('d-close', { bubbles: true, composed: true, cancelable: true }));
    if (accepted) this.remove();
  }

  override render() {
    const content = html`<span class="message">${this.text || html`<slot></slot>`}</span>`;
    return html`
      <div class="bar" role="alert">
        <span class="icon" aria-hidden="true">${unsafeSVG(icons[this.tone])}</span>
        ${this.marquee
          ? html`
              <div class="marquee" aria-label=${this.text}>
                <div class="track" style=${`--marquee-duration:${this.marqueeDuration}`}>
                  ${content}${content}
                </div>
              </div>
            `
          : content}
        ${this.actionText
          ? html`<button type="button" class="action" @click=${() => this.emit('d-click', {})}>
              ${this.actionText}
            </button>`
          : nothing}
        ${this.closable
          ? html`
              <button type="button" class="close" aria-label="Dismiss notice" @click=${this.close}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            `
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-notice-bar': MNoticeBar;
  }
}
