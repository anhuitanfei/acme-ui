import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, activeElementDeep, lockScroll, restoreFocus, sharedStyles, unlockScroll } from '../internal/base.js';

export interface ActionSheetItem {
  id: string;
  label: string;
  danger?: boolean;
}

@customElement('m-action-sheet')
export class MActionSheet extends MobileElement {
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
        align-items: flex-end;
        padding: 0 8px calc(8px + env(safe-area-inset-bottom, 0px));
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .wrap {
        width: 100%;
        animation: sheet-up var(--ui-duration-slow) var(--ui-ease-emphasized);
      }
      @keyframes sheet-up {
        from {
          transform: translateY(100%);
        }
      }
      .card {
        overflow: hidden;
        border-radius: 14px;
        background: color-mix(in srgb, var(--ui-color-surface-raised) 94%, transparent);
        backdrop-filter: blur(30px) saturate(180%);
        -webkit-backdrop-filter: blur(30px) saturate(180%);
      }
      @media (prefers-reduced-transparency: reduce) {
        .card {
          background: var(--ui-color-surface-raised);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
      .head {
        padding: 14px 16px 12px;
        text-align: center;
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .title {
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label);
      }
      .message {
        margin-top: 2px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
      .item {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        min-height: 57px;
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-primary);
        border-bottom: 1px solid var(--ui-color-separator);
      }
      .item:last-child {
        border-bottom: 0;
      }
      .item:active {
        background: color-mix(in srgb, var(--ui-color-label) 6%, transparent);
      }
      .item.danger {
        color: var(--ui-color-system-red);
      }
      .cancel {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        min-height: 57px;
        margin-top: 8px;
        border-radius: 14px;
        background: var(--ui-color-surface-raised);
        font-size: var(--ui-text-body);
        line-height: var(--ui-leading-body);
        font-weight: 600;
        color: var(--ui-color-primary);
      }
      .cancel:active {
        background: var(--ui-color-surface-muted);
      }
      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .wrap {
          animation: fade-in var(--ui-duration-fast) linear;
        }
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property() title = '';
  @property() message = '';
  @property({ attribute: false }) items: ActionSheetItem[] = [];
  @property({ attribute: 'cancel-label' }) cancelLabel = 'Cancel';

  #returnFocus: HTMLElement | null = null;
  #scrollLocked = false;

  private close = () => {
    this.open = false;
    this.emit('m-close', {});
  };

  private choose(item: ActionSheetItem) {
    this.emit('m-action', { id: item.id });
    this.close();
  }

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  };

  private trapFocus = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    const wrap = this.renderRoot.querySelector<HTMLElement>('.wrap');
    if (!wrap) return;
    const focusables = [
      ...wrap.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
    ];
    if (!focusables.length) return;
    const active = (this.renderRoot as ShadowRoot).activeElement as HTMLElement | null;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (active === first || !wrap.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !wrap.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  };

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.#returnFocus = activeElementDeep();
        lockScroll();
        this.#scrollLocked = true;
        document.addEventListener('keydown', this.onKey);
        requestAnimationFrame(() => {
          this.renderRoot.querySelector<HTMLElement>('.cancel')?.focus();
        });
      } else {
        document.removeEventListener('keydown', this.onKey);
        if (this.#scrollLocked) {
          unlockScroll();
          this.#scrollLocked = false;
        }
        restoreFocus(this.#returnFocus);
        this.#returnFocus = null;
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this.onKey);
    if (this.#scrollLocked) {
      unlockScroll();
      this.#scrollLocked = false;
    }
  }

  override render() {
    const items = [...this.items].sort((a, b) => Number(Boolean(b.danger)) - Number(Boolean(a.danger))).slice(0, 6);
    return html`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${(event: PointerEvent) => {
          if (event.target === event.currentTarget) this.close();
        }}
      >
        <div class="wrap" @keydown=${this.trapFocus}>
          <div class="card" role="dialog" aria-modal="true" aria-label=${this.title || 'Actions'}>
            ${this.title || this.message
              ? html`<div class="head">
                  ${this.title ? html`<div class="title">${this.title}</div>` : nothing}
                  ${this.message ? html`<div class="message">${this.message}</div>` : nothing}
                </div>`
              : nothing}
            ${items.map(
              (item) => html`<button
                class=${`item ${item.danger ? 'danger' : ''}`}
                type="button"
                @click=${() => this.choose(item)}
              >
                ${item.label}
              </button>`,
            )}
          </div>
          <button class="cancel" type="button" @click=${this.close}>${this.cancelLabel}</button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-action-sheet': MActionSheet;
  }
}
