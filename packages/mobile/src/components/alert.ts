import { css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { MobileElement, activeElementDeep, lockScroll, restoreFocus, sharedStyles, unlockScroll } from '../internal/base.js';

export interface AlertAction {
  id: string;
  label: string;
  danger?: boolean;
}

@customElement('m-alert')
export class MAlert extends MobileElement {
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
        padding: 24px;
        background: var(--ui-color-scrim);
        animation: fade-in var(--ui-duration-fast) var(--ui-ease-standard);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      .panel {
        width: 270px;
        overflow: hidden;
        border-radius: 14px;
        background: color-mix(in srgb, var(--ui-color-surface-raised) 94%, transparent);
        backdrop-filter: blur(30px) saturate(180%);
        -webkit-backdrop-filter: blur(30px) saturate(180%);
        animation: alert-in var(--ui-duration-base) var(--ui-ease-emphasized);
        text-align: center;
      }
      @media (prefers-reduced-transparency: reduce) {
        .panel {
          background: var(--ui-color-surface-raised);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
        }
      }
      @keyframes alert-in {
        from {
          opacity: 0;
          transform: scale(0.94);
        }
      }
      .content {
        padding: 19px 16px 16px;
      }
      .title {
        font-size: var(--ui-text-headline);
        line-height: var(--ui-leading-headline);
        font-weight: 600;
        letter-spacing: var(--ui-tracking-headline);
        color: var(--ui-color-label);
      }
      .message {
        margin-top: 4px;
        font-size: var(--ui-text-footnote);
        line-height: var(--ui-leading-footnote);
        letter-spacing: var(--ui-tracking-footnote);
        color: var(--ui-color-label-2);
      }
      .actions {
        display: flex;
        border-top: 1px solid var(--ui-color-separator);
      }
      .action {
        flex: 1;
        height: 44px;
        font-size: var(--ui-text-body);
        letter-spacing: var(--ui-tracking-body);
        color: var(--ui-color-primary);
        border-right: 1px solid var(--ui-color-separator);
      }
      .action:last-child {
        border-right: 0;
      }
      .action:active {
        background: color-mix(in srgb, var(--ui-color-label) 6%, transparent);
      }
      .action.danger {
        color: var(--ui-color-system-red);
      }
      .action:focus-visible {
        outline-offset: -2px;
      }
      @media (prefers-reduced-motion: reduce) {
        .scrim,
        .panel {
          animation: fade-in var(--ui-duration-fast) linear;
        }
      }
      .action.strong {
        font-weight: 600;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true }) open = false;
  @property() title = '';
  @property() message = '';
  @property({ attribute: false }) actions: AlertAction[] = [];

  #returnFocus: HTMLElement | null = null;
  #scrollLocked = false;

  private close = () => {
    this.open = false;
    this.emit('m-close', {});
  };

  private act(action: AlertAction) {
    this.emit('m-action', { id: action.id });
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
    const panel = this.renderRoot.querySelector<HTMLElement>('.panel');
    if (!panel) return;
    const focusables = [...panel.querySelectorAll<HTMLElement>('button:not([disabled])')];
    if (!focusables.length) return;
    const active = (this.renderRoot as ShadowRoot).activeElement as HTMLElement | null;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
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
          this.renderRoot.querySelector<HTMLElement>('.action')?.focus();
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
    const actions = this.actions.length ? this.actions : [{ id: 'ok', label: 'OK' }];
    return html`
      <div
        class="scrim"
        part="scrim"
        @pointerdown=${(event: PointerEvent) => {
          if (event.target === event.currentTarget) this.close();
        }}
      >
        <div class="panel" role="alertdialog" aria-modal="true" aria-label=${this.title} @keydown=${this.trapFocus}>
          <div class="content">
            <div class="title">${this.title}</div>
            ${this.message ? html`<div class="message">${this.message}</div>` : nothing}
          </div>
          <div class="actions">
            ${actions.map(
              (action, index) => html`<button
                class=${`action ${action.danger ? 'danger' : ''} ${index === actions.length - 1 ? 'strong' : ''}`}
                type="button"
                @click=${() => this.act(action)}
              >
                ${action.label}
              </button>`,
            )}
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'm-alert': MAlert;
  }
}
