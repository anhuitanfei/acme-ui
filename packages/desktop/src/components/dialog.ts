import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';
import { activeElementDeep, lockScroll, restoreFocus, trapTab, unlockScroll } from '../internal/overlay.js';

@customElement('d-dialog')
export class DDialog extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        display: contents;
      }
      :host(:not([open])) .scrim {
        display: none;
      }
      .scrim {
        position: fixed;
        inset: 0;
        z-index: var(--ui-z-modal);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--ui-space-6);
        background: var(--ui-color-overlay);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        width: min(var(--d-dialog-width, 460px), 100%);
        max-height: calc(100vh - 96px);
        overflow: auto;
        padding: var(--ui-space-6);
        border-radius: var(--ui-radius-overlay);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-4);
        animation: dialog-in var(--ui-duration-base) var(--ui-ease-emphasized);
      }
      @keyframes dialog-in {
        from {
          opacity: 0;
          transform: translateY(6px) scale(0.97);
        }
      }
      .head {
        display: flex;
        align-items: flex-start;
        gap: var(--ui-space-3);
      }
      .head-text {
        flex: 1;
      }
      .title {
        font-size: 17px;
        line-height: 24px;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .description {
        margin-top: 4px;
        font-size: 13px;
        line-height: 19px;
        color: var(--ui-color-text-muted);
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        color: var(--ui-color-text-subtle);
        flex: none;
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .body {
        margin-top: var(--ui-space-4);
        font-size: 13px;
        line-height: 20px;
        color: var(--ui-color-text-muted);
      }
      .footer {
        display: flex;
        justify-content: flex-end;
        gap: var(--ui-space-2);
        margin-top: var(--ui-space-5);
      }
      .footer:empty {
        display: none;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property() title = '';
  @property() description = '';
  @property({ type: Boolean }) dismissible = true;

  private returnFocus: HTMLElement | null = null;
  private scrollLocked = false;

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.dismissible) {
      event.preventDefault();
      this.close();
      return;
    }
    trapTab(event, this);
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.returnFocus = activeElementDeep();
        lockScroll();
        this.scrollLocked = true;
        document.addEventListener('keydown', this.onKey);
        requestAnimationFrame(() => this.renderRoot.querySelector<HTMLElement>('.panel')?.focus());
      } else {
        document.removeEventListener('keydown', this.onKey);
        if (this.scrollLocked) {
          unlockScroll();
          this.scrollLocked = false;
        }
        restoreFocus(this.returnFocus);
        this.returnFocus = null;
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this.onKey);
    if (this.scrollLocked) {
      unlockScroll();
      this.scrollLocked = false;
    }
  }

  private close = () => {
    this.open = false;
    this.emit('d-close', {});
  };

  override render() {
    return html`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${(event: PointerEvent) => {
          if (event.target === event.currentTarget && this.dismissible) this.close();
        }}
      >
        <div class="panel" part="panel" role="dialog" aria-modal="true" aria-label=${this.title} tabindex="-1">
          <div class="head">
            <div class="head-text">
              <div class="title">${this.title}</div>
              ${this.description ? html`<div class="description">${this.description}</div>` : nothing}
            </div>
            ${this.dismissible
              ? html`<button class="close" type="button" aria-label="Close" @click=${this.close}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                    <path d="M6 6l12 12M18 6 6 18"></path>
                  </svg>
                </button>`
              : nothing}
          </div>
          <div class="body"><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-dialog': DDialog;
  }
}
