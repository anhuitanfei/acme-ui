import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

const ICONS: Record<string, string> = {
  plus: '<path d="M12 5v14M5 12h14"></path>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3v-3.2A2.5 2.5 0 0 1 4 14.5z"></path>',
  help: '<circle cx="12" cy="12" r="9"></circle><path d="M9.7 9.2a2.4 2.4 0 0 1 4.7.6c0 1.6-2.4 1.8-2.4 3.4"></path><path d="M12 17.2h.01"></path>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"></path>',
  spark: '<path d="M12 3.5 13.9 9l5.6 2-5.6 2-1.9 5.5L10.1 13 4.5 11l5.6-2z"></path>',
};

@customElement('d-float-button')
export class DFloatButton extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: relative;
        display: inline-flex;
      }
      :host([fixed]) {
        position: fixed;
        right: var(--right, 24px);
        bottom: var(--bottom, 24px);
        z-index: var(--ui-z-popover);
      }
      button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 42px;
        height: 42px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-surface);
        color: var(--ui-color-text-muted);
        border: 1px solid var(--ui-color-border);
        box-shadow: var(--ui-shadow-2);
        transition:
          transform var(--ui-duration-base) var(--ui-ease-spring),
          color var(--ui-duration-fast) var(--ui-ease-standard),
          border-color var(--ui-duration-fast) var(--ui-ease-standard),
          box-shadow var(--ui-duration-fast) var(--ui-ease-standard);
      }
      :host([shape='square']) button {
        border-radius: var(--ui-radius-lg);
      }
      :host([tone='primary']) button {
        border-color: transparent;
        background: var(--ui-color-gradient-brand);
        color: var(--ui-color-primary-on);
        box-shadow: var(--ui-shadow-3);
      }
      button:hover {
        color: var(--ui-color-primary);
        border-color: color-mix(in srgb, var(--ui-color-primary) 34%, var(--ui-color-border));
        transform: translateY(-1px);
      }
      :host([tone='primary']) button:hover {
        color: var(--ui-color-primary-on);
        transform: translateY(-2px);
        box-shadow: var(--ui-shadow-4);
      }
      button:active {
        transform: scale(0.94);
      }
      .badge {
        position: absolute;
        top: -2px;
        right: -2px;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        border-radius: var(--ui-radius-full);
        background: var(--ui-color-danger);
        color: var(--ui-color-danger-on);
        font-size: 9px;
        font-weight: 600;
        line-height: 16px;
        text-align: center;
        border: 2px solid var(--ui-color-surface);
      }
      .tip {
        position: absolute;
        right: calc(100% + 8px);
        top: 50%;
        transform: translateY(-50%) translateX(4px);
        max-width: 200px;
        width: max-content;
        padding: 5px 9px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--ui-color-text) 92%, transparent);
        color: var(--ui-color-bg);
        font-size: 11px;
        line-height: 15px;
        box-shadow: var(--ui-shadow-2);
        opacity: 0;
        pointer-events: none;
        transition:
          opacity var(--ui-duration-fast) var(--ui-ease-standard),
          transform var(--ui-duration-base) var(--ui-ease-standard);
      }
      button:hover + .tip,
      button:focus-visible + .tip {
        opacity: 1;
        transform: translateY(-50%) translateX(0);
      }
      @media (prefers-reduced-motion: reduce) {
        button {
          transition: color var(--ui-duration-fast) linear, border-color var(--ui-duration-fast) linear;
        }
      }
    `,
  ];

  @property() icon = 'plus';
  @property() label = '';
  @property() description = '';
  @property({ reflect: true }) shape: 'circle' | 'square' = 'circle';
  @property({ reflect: true }) tone: 'default' | 'primary' = 'default';
  @property({ type: Number }) badge = 0;
  @property({ type: Boolean, reflect: true }) fixed = false;
  @property({ type: Number }) right = 24;
  @property({ type: Number }) bottom = 24;

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('right') || changed.has('bottom')) {
      this.style.setProperty('--right', `${this.right}px`);
      this.style.setProperty('--bottom', `${this.bottom}px`);
    }
  }

  override render() {
    const path = ICONS[this.icon] ?? ICONS.plus;
    const badge = this.badge > 99 ? '99+' : String(this.badge);
    const label = this.label || this.description || 'Quick action';
    return html`
      <button type="button" part="button" aria-label=${this.badge ? `${label}, ${badge}` : label} @click=${() => this.emit('d-click', {})}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" .innerHTML=${path}></svg>
        ${this.badge ? html`<span class="badge">${badge}</span>` : nothing}
      </button>
      ${this.description ? html`<span class="tip" role="tooltip">${this.description}</span>` : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-float-button': DFloatButton;
  }
}
