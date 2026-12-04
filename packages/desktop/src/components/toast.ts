import { css, html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { customElement, state } from 'lit/decorators.js';
import { DesktopElement, sharedStyles } from '../internal/base.js';

export interface ToastOptions {
  tone?: 'neutral' | 'success' | 'danger';
  duration?: number;
}

interface ToastItem {
  id: number;
  message: string;
  tone: 'neutral' | 'success' | 'danger';
  duration: number;
}

const toneIcon: Record<string, string> = {
  success: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.3 2.3 4.7-4.8"/></svg>`,
  danger: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 8v4.5M12 16h.01"/></svg>`,
  neutral: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/></svg>`,
};

@customElement('d-toast-stack')
export class DToastStack extends DesktopElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: var(--ui-z-toast);
        display: flex;
        flex-direction: column;
        gap: var(--ui-space-2);
        width: 320px;
        pointer-events: none;
      }
      .toast {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 11px 12px 12px;
        border-radius: var(--ui-radius-lg);
        border: 1px solid var(--ui-color-border-subtle);
        background: var(--ui-color-surface-raised);
        box-shadow: var(--ui-shadow-3);
        color: var(--ui-color-text);
        font-size: 13px;
        line-height: 18px;
        pointer-events: auto;
        overflow: hidden;
        animation: toast-in var(--ui-duration-base) var(--ui-ease-emphasized);
      }
      @keyframes toast-in {
        from {
          opacity: 0;
          transform: translateX(12px) scale(0.98);
        }
      }
      .toast.leaving {
        animation: toast-out var(--ui-duration-fast) var(--ui-ease-standard) forwards;
      }
      @keyframes toast-out {
        to {
          opacity: 0;
          transform: translateX(12px);
        }
      }
      .icon {
        display: inline-flex;
        flex: none;
        margin-top: 0;
      }
      .success .icon {
        color: var(--ui-color-success);
      }
      .danger .icon {
        color: var(--ui-color-danger);
      }
      .neutral .icon {
        color: var(--ui-color-text-muted);
      }
      .message {
        flex: 1;
        min-width: 0;
      }
      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        color: var(--ui-color-text-subtle);
        flex: none;
      }
      .close:hover {
        background: color-mix(in srgb, var(--ui-color-text) 7%, transparent);
      }
      .progress {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: 100%;
        transform-origin: left;
        background: color-mix(in srgb, var(--ui-color-primary) 55%, transparent);
        animation: progress linear forwards;
      }
      .success .progress {
        background: color-mix(in srgb, var(--ui-color-success) 55%, transparent);
      }
      .danger .progress {
        background: color-mix(in srgb, var(--ui-color-danger) 55%, transparent);
      }
      .toast:hover .progress {
        animation-play-state: paused;
      }
      @keyframes progress {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }
    `,
  ];

  @state() private items: ToastItem[] = [];
  #next = 1;
  #timers = new Map<number, number>();

  push(message: string, options: ToastOptions = {}): number {
    const id = this.#next++;
    const duration = options.duration ?? 4000;
    const next = [...this.items, { id, message, tone: options.tone ?? 'neutral', duration }];
    if (next.length > 3) {
      const overflow = next.splice(0, next.length - 3);
      overflow.forEach((item) => {
        const timer = this.#timers.get(item.id);
        if (timer) window.clearTimeout(timer);
        this.#timers.delete(item.id);
      });
    }
    this.items = next;
    this.#timers.set(id, window.setTimeout(() => this.dismiss(id), duration));
    return id;
  }

  dismiss(id: number): void {
    const timer = this.#timers.get(id);
    if (timer) window.clearTimeout(timer);
    this.#timers.delete(id);
    const node = this.renderRoot.querySelector<HTMLElement>(`[data-id="${id}"]`);
    node?.classList.add('leaving');
    window.setTimeout(() => {
      this.items = this.items.filter((item) => item.id !== id);
    }, 180);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#timers.forEach((timer) => window.clearTimeout(timer));
    this.#timers.clear();
  }

  override render() {
    return html`
      ${this.items.map(
        (item) => html`<div
          class=${`toast ${item.tone}`}
          data-id=${item.id}
          role="status"
          aria-live="polite"
        >
          <span class="icon">${unsafeSVG(toneIcon[item.tone])}</span>
          <span class="message">${item.message}</span>
          <button class="close" type="button" aria-label="Dismiss" @click=${() => this.dismiss(item.id)}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M6 6l12 12M18 6 6 18"></path>
            </svg>
          </button>
          <span class="progress" style=${`animation-duration:${item.duration}ms`} aria-hidden="true"></span>
        </div>`,
      )}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'd-toast-stack': DToastStack;
  }
}
