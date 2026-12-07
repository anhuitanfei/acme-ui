import { css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';
import { activeElementDeep, lockScroll, restoreFocus, trapTab, unlockScroll } from '../internal/overlay.js';

@customElement('d-sheet')
export class DSheet extends DesktopElement {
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
        background: var(--ui-color-overlay);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        width: min(var(--d-sheet-width, 420px), 92vw);
        display: flex;
        flex-direction: column;
        background: var(--ui-color-surface-raised);
        border-left: 1px solid var(--ui-color-border-subtle);
        border-radius: var(--ui-radius-overlay) 0 0 var(--ui-radius-overlay);
        box-shadow: var(--ui-shadow-4);
        animation: sheet-in var(--ui-duration-slow) var(--ui-ease-emphasized);
      }
      @keyframes sheet-in {
        from {
          transform: translateX(24px);
          opacity: 0;
        }
      }
      .head {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3);
        height: var(--ui-layout-desktop-toolbar);
        padding: 0 var(--ui-space-5);
        border-bottom: 1px solid var(--ui-color-border-subtle);
        flex: none;
      }
      .title {
        flex: 1;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        color: var(--ui-color-text-subtle);
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 6%, transparent);
        color: var(--ui-color-text);
      }
      .body {
        flex: 1;
        overflow: auto;
        padding: var(--ui-space-5);
        font-size: 13px;
        line-height: 20px;
        color: var(--ui-color-text-muted);
      }
      .footer {
        flex: none;
        display: flex;
        justify-content: flex-end;
        gap: var(--ui-space-2);
        padding: var(--ui-space-4) var(--ui-space-5);
        border-top: 1px solid var(--ui-color-border-subtle);
      }
      .footer:empty {
        display: none;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property() title = '';

  private returnFocus: HTMLElement | null = null;
  private scrollLocked = false;

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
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
          if (event.target === event.currentTarget) this.close();
        }}
      >
        <aside class="panel" part="panel" role="dialog" aria-modal="true" aria-label=${this.title} tabindex="-1">
          <div class="head">
            <div class="title">${this.title}</div>
            <button class="close" type="button" aria-label="Close" @click=${this.close}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
                <path d="M6 6l12 12M18 6 6 18"></path>
              </svg>
            </button>
          </div>
          <div class="body"><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </aside>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-sheet': DSheet;
  }
}
